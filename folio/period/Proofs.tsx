import './Proofs.css'
import {useInk} from '../model'
import {Pick,Notice,useDial} from './Dials'

export function LandPolicy(){
 const {t}=useInk(),[after]=useDial(6)
 return <>
  <div className="study-plate field-contract">
   <header>{t('同一块田 · 按文中政策设想|The same field under two policies|同じ田で方針を比べる')}</header>
   <Pick group={6} label="时期|Period|時期" options={['抗战期间|During the war with Japan|抗日戦期','日本投降以后|After Japan surrendered|日本の降伏後']}/>
   <svg viewBox="0 0 336 76" aria-hidden="true" width="100%">
    <g fill="#918d57" stroke="#64522f" strokeWidth="1.6">
     <path d="M12 63L48 17H268L321 63Z"/>
     {[0,1,2,3,4,5,6].map(i=><path key={i} d={'M'+(51+i*36)+' 21L'+(22+i*48)+' 59'} stroke="#efe1ad" strokeWidth="3"/>)}
    </g>
    <path d="M2 70H330M7 66H328" stroke="#31281f" strokeWidth="1.5"/>
    <g transform={after?'translate(196,2)':'translate(12,2)'}><path fill="#972a1a" d="M2 0H128V33H72L64 42L56 33H2Z"/>
     <text x="65" y="21" fill="#fff2d3" fontSize="13" textAnchor="middle">{t(after?'分得田的农户|New farm owner|分配を受けた農家':'原来的地主|Landlord|もとの地主')}</text>
    </g>
   </svg>
   <dl>
    <div><dt>{t('所有权|Ownership|所有権')}</dt>
     <dd>{t(after?'按报告所述办法，设这块田已经分给原来的佃农，地权也随之转到他手里。|Assume the field has been allotted to its former tenant under the new policy. That household now owns it.|方針どおりに元の小作人がこの田の分配を受けたとする。所有権はその家に移る。':'田仍归地主。|The landlord retains the land.|田は地主のもの。')}</dd></div>
    <div><dt>{t('交租|Rent|小作料')}</dt>
     <dd>{t(after?'这块田不再向原地主交租。|No more rent to the former landlord for this field.|この田については以前の地主に小作料を納めなくなる。':'租额减了，每年仍要交租。|A smaller payment is still due each year.|小作料は下がるが、毎年納めることに変わりはない。')}</dd></div>
   </dl>
  </div>
  <Notice>{t(after?'报告说农民迫切要地，并举一九四六年五月四日的指示说明改变。各户实际分到田的日子，还得查当地的记录。|The report cites peasant demand for land and the directive of 4 May 1946. Only local records could establish when any family actually received land.|報告は農民が土地を切望したことを挙げ、一九四六年五月四日の指示に触れる。実際の分配時期は現地の記録で確かめる必要がある。':'毛泽东回顾，当年为了同国民党以及还愿意抗日的人合作，把没收地主土地改成了减租减息。|Mao recalled switching from confiscation to lower rent and interest to secure cooperation with the Kuomintang and others willing to resist Japan.|国民党や抗日を続ける人々との協力のために、地主の土地の没収から小作料と利子の引き下げに転じたと毛は振り返った。')}</Notice>
 </>
}
