"""Local draft translation. Resumable by exact source. No text leaves the machine."""
from corpus import *
from concurrent.futures import ThreadPoolExecutor, as_completed
import time,requests,subprocess,socket,os,sys,shutil,hashlib,threading,collections,argparse
MODEL=CACHE/'Qwen3-4B-Instruct-2507-Q5_K_M.gguf'
HASH='5bde5e9d883622acb02bf77fe7dcbc56a8b9a9ad4be78a72ca23a532658b4ecb'
LOG=CACHE/'draft.jsonl'
TERMS="""共产党=Communist Party, 国民党=Kuomintang, 农会=peasants’ association, 贫农=poor peasants, 中农=middle peasants, 富农=rich peasants, 地主=landlords, 土豪劣绅=local tyrants and evil gentry, 抗日战争=War of Resistance against Japan, 统一战线=united front, 根据地=base area, 解放区=liberated areas, 抗战=resistance to Japan, 八路军=Eighth Route Army, 贝特兰=Bertram, 蒋介石=Chiang Kai-shek, 红军=Red Army, 苏维埃=Soviet, 党八股=stereotyped Party writing, 持久战=protracted war, 认识=knowledge, 矛盾=contradiction, 实践=practice"""
JP="""農民協会, 地主, 貧農, 富農, 中国共産党, 国民党, 解放区, 根拠地, 抗日戦争, 統一戦線, 八路軍, 持久戦, 帝国主義, 日本軍, 実践, 認識, 矛盾, 毛沢東, 蒋介石, ベルトラム, 延安, 重慶, 湖南省"""
SYSTEM={
'en':"You translate historical Chinese documents (Mao Zedong, Selected Works, 1925–1949) into accurate, fluent English. Translate the entire passage as written, including titles, repetitions, quoted opinions, footnotes and numbers. Keep the author's own voice even in polemics. Preserve distinctions between classes, parties and nations. Use pinyin for names. Do not resolve incomplete sentences by inventing context. Keep reference numbers 〔n〕 in place. Return only the translated passage, no preface, commentary, analysis, markdown or extra quotation marks. Terminology where applicable: "+TERMS,
'ja':"中国近現代史の一次資料『毛沢東選集』（1925–1949年）の専門翻訳者として、次の中国語の文章を正確で自然な日本語に全訳してください。原文の語り手・主張・論争的表現・反復も保ち、読みやすい常体（だ・である調）を用いる。固有名詞・年号・数量・注番号〔n〕を省かず、見出しや短い引用だけでも訳す。文脈を補って創作しない。訳文のみを出力し、説明、挨拶、要約、マークダウンや外側の引用符は追加しない。用語の例："+JP+'。'}
def records():
    r={}
    if LOG.exists():
        with LOG.open(encoding='utf-8') as h:
            for line in h:
                try:o=json.loads(line)
                except ValueError:continue
                r[o['id']]=o
    return r
def notes(s):
    return re.sub('[⑴-⒇]',lambda m:f'〔{ord(m[0])-9331}〕',s)
def marker(s):
    return re.findall('〔([0-9]+)〕',notes(s))
def question(s,t,lang,stop=False):
    issues=[]
    if not t.strip() or stop: issues.append('cut')
    if len(s)>12 and (len(t)<len(s)*(.56 if lang=='ja' else 1.1) or len(t)>len(s)*(2.6 if lang=='ja' else 7)):issues.append('ratio')
    if any(k in t.lower() for k in ['i cannot translate','sorry,','translation:','here is the translation','i apologize','翻訳します','申し訳','訳文：','訳文は','<think>','**','__','as an ai']):issues.append('comment')
    if re.search(r'(.{9,65})\1{3,}',t):issues.append('repeated')
    if lang=='en' and re.search('[一-龥]',t) or lang=='ja' and len(s)>12 and not re.search('[ぁ-んァ-ヶ]',t):issues.append('language')
    if marker(s)!=marker(t):issues.append('refs')
    if '�' in t:issues.append('bad')
    return issues
def clean(s,t,lang):
    t=t.strip().replace('\r','').replace('\u200b','')
    t=re.sub(r'^\s*(?:Translation|Translated text|English translation|日本語訳|訳文|翻訳|和訳)\s*[:：]\s*','',t,flags=re.I)
    t=notes(t.replace('**','').replace('## ','').strip())
    for n in marker(s):
        if f'〔{n}〕' not in t:t=t.replace(f'[{n}]',f'〔{n}〕',1).replace(f'【{n}】',f'〔{n}〕',1)
    leading=re.match('〔[0-9]+〕',notes(s))
    if leading and not t.startswith(leading[0]):
        t=leading[0]+' '+re.sub(r'^\s*[\(\[]?[0-9]{1,3}[\)\].、] +','',t).strip()
    return t
def serve(requested,workers,device):
    with socket.socket() as s:
        s.bind(('127.0.0.1',0));port=s.getsockname()[1]
    print('Starting on loopback',port,'slots',workers,flush=True)
    with MODEL.open('rb') as f:assert hashlib.file_digest(f,'sha256').hexdigest()==HASH
    server=shutil.which('llama-server')
    opts=[server,'-m',str(MODEL),'--device',device,'-ngl','all','--host','127.0.0.1','--port',str(port),'-np',str(workers),'-c',str(workers*1536),'-cb','-fa','on','-ctk','q8_0','-ctv','q8_0','-b','1536','-ub','512','--cache-ram','0','--no-webui','--no-warmup','--log-verbosity','2','--no-context-shift','-t','4']
    base=f'http://127.0.0.1:{port}'
    log=(CACHE/'llama.log').open('w',encoding='utf-8')
    proc=subprocess.Popen(opts,stdout=log,stderr=subprocess.STDOUT,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
    thread=threading.local()
    def trans(item):
        k,s,l=item
        if not hasattr(thread,'session'):
            thread.session=requests.Session();thread.session.trust_env=False
        sess=thread.session
        if s.replace(' ','').replace('　','')=='注释':return dict(id=k,src=s,text=('Notes' if l=='en' else '注釈'),tokens=0,issues=[])
        pre=SYSTEM[l]
        st=notes(s)
        best=None
        for attempt in range(3):
            if attempt==1:pre=('Render this exact passage of Mao into English. Preserve quotation marks, all numbers and footnote symbols 〔n〕. Translation only.' if l=='en' else '中国語を自然で忠実な日本語に翻訳せよ。数字・固有名詞・注番号〔n〕は残す。省略や説明は禁止。訳文だけを出力。')
            prompt='<|im_start|>system\n'+pre+'<|im_end|>\n<|im_start|>user\n'+st+'<|im_end|>\n<|im_start|>assistant\n'
            if proc.poll()!=None:raise RuntimeError('llama-server exited')
            args={'prompt':prompt,'n_predict':min(790,max(55,int(len(s)*(2.35 if l=='ja' else 2.1))+48)),'temperature':[0.13,0.18,0.36][attempt],'top_k':20,'top_p':.88,'seed':71+attempt,'cache_prompt':True,'repeat_penalty':1.035,'stop':['<|im_end|>','<|im_start|>','<|endoftext|>']}
            res=sess.post(base+'/completion',json=args,timeout=480)
            if res.status_code!=200: raise RuntimeError(res.text[:220])
            ans=res.json()
            t=clean(s,ans['content'],l)
            issues=question(s,t,l,ans.get('stop_type')=='limit' or ans.get('truncated',False))
            r=dict(id=k,src=s,text=t,tokens=ans.get('tokens_predicted',0),issues=issues)
            def rank(a):return sum(1 if x=='refs' else 10 for x in a['issues'])
            if best is None or rank(r)<rank(best):best=r
            if not issues:break
        return best
    try:
        for i in range(100):
            if proc.poll()!=None:raise RuntimeError((CACHE/'llama.log').read_text(errors='ignore')[-1800:])
            try:
                if requests.get(base+'/health',timeout=1).status_code==200:break
            except requests.RequestException:pass
            time.sleep(.4)
        else:raise RuntimeError('llama-server startup timed out')
        t=time.perf_counter();tokens=bad=size=0
        with LOG.open('a',encoding='utf-8') as h,ThreadPoolExecutor(workers) as pool:
            futures={pool.submit(trans,i):i for i in requested}
            for count,f in enumerate(as_completed(futures),1):
                try:r=f.result()
                except Exception as ex:
                    if proc.poll()!=None: raise
                    print('error',futures[f][0],str(ex)[:200],flush=True);continue
                h.write(json.dumps(r,ensure_ascii=False)+'\n');h.flush();tokens+=r['tokens'];size+=len(r['src']);bad+=int(bool(r['issues']))
                if count%50==0 or count<=4 or count==len(requested):
                    sec=time.perf_counter()-t
                    print(count,'/',len(requested),r['id'],round(tokens/sec,1),'t/s',round(size/sec,1),'chars/s,',bad,'flagged',r['text'][:68] if count<=4 else '',flush=True)
    finally:
        if proc.poll() is None:
            proc.terminate()
            try:proc.wait(20)
            except subprocess.TimeoutExpired:proc.kill()
        log.close()
def run():
    p=argparse.ArgumentParser()
    p.add_argument('--limit',type=int)
    p.add_argument('--slots',type=int,default=24)
    p.add_argument('--device',default='Vulkan1')
    p.add_argument('--retry',action='store_true')
    p.add_argument('--state',action='store_true')
    p.add_argument('--extra',action='store_true')
    args=p.parse_args()
    r=records()
    items=list(todo())
    if args.extra:items=json.loads((CACHE/'extra.json').read_text(encoding='utf8'))
    work=[(k,s,l) for k,s,l in items if r.get(k,{}).get('src')!=s or (args.retry and r[k]['issues'])]
    print('Pending',len(work),'of',len(items),'segments,',sum(len(i[1]) for i in work),'source characters, issues:',collections.Counter(x for v in r.values() for x in v['issues']),flush=True)
    if not args.state and work:serve(work[:args.limit],args.slots,args.device)
if __name__=='__main__':run()
