// The record carries the evidence. A board defines what the reader can change.
export type Line = `${string}|${string}|${string}`
export type Link = [number, Line, string]
export type Setup = {
 title:Line
 prompt:Line
 model?:boolean
 // By default open the same paragraphs as the editorial pair. Further links
 // specify the source block, its caption, and an exact anchor in the Chinese text.
 references?:[Line,string][]
 compare?:[string,number,Line,string]
 externals?:[string,number,Line,string][]
 more?:Link[]
 only?:Link[]
 board:Board
}
type Pair=[Line,Line]
type Row=[Line,Line,Line]
type Docket={
 kind:'docket'
 heading:Line
 done:Line
 action:Pair
 tasks:Row[] // job, after an assignment, if left undone
 cap?:number
 full?:Line
 minimum?:number
 record:Line
}
type Contact={
 kind:'contact'
 heading:Line
 names:Line[]
 business:Line[]
 rows:Pair[][] // one row per person/date, one column per request
 face:'mill'|'meeting'|'pass'|'farm'|'school'|'port'|'wire'
}
type RouteBoard={
 kind:'route'
 blockade?:boolean
 heading:Line
 directions:Pair
 ends:Pair
 roads:Row[] // agent, service on the outward journey, service on the return
 both:Line
}
type Gate={
 kind:'gate'
 aside?:number
 initial?:number
 heading:Line
 levers:Line[]
 lines:[number,Line,Line,Line][] // required permissions, action, open, shut
 record:Line
}
type Voices={
 kind:'minutes'
 omissions?:boolean
 heading:Line
 speakers:Row[] // heading, argument, what taking only this down leaves out
 joined:Line
}
type FileBoard={
 kind:'files'
 xian?:boolean
 objection?:Line
 heading:Line
 columns:Pair
 papers:Row[] // subject, two unequal records
 finding:Line
}
type Letter={
 kind:'letter'
 clipping?:boolean
 support?:number[] // evidence needed to check each proposed conclusion
 jiangxi?:boolean
 heading:Line
 entries:Pair[] // evidence pinned to this letter or period
 claims:Pair[] // proposed conclusion and grounds for keeping/amending it
 reveal:Line
}
type Dates={
 kind:'dateline'
 chronicle?:boolean
 heading:Line
 dates:Pair[] // dateline, information in hand
 cables:[number,Line,Line,Line][] // date of receipt, shorthand, report, limit
 future:Line
}
type Press={
 kind:'press'
 heading:Line
 type:Pair
 // abbreviated trial headlines, never represented as verbatim quotations
 editions:[Pair,Pair,Pair,Pair]
}
type Reel={
 kind:'reel'
 parties?:boolean
 heading:Line
 ends:Pair
 plates:[Line,Line,Line,Line][] // date, main caption, relation in view, other relation
}
type Household={kind:'household'}
type Relay={
 kind:'relay'
 heading:Line
 message:Line
 people:Line[]
 channels:[Line,number,Line,Line][] // channel, who heard, report, follow-up
 follow:Line
}
type Sorting={
 kind:'sorting'
 heading:Line
 bins:Line[]
 clues:Line[]
 notes:[number,Line,Line][] // destination, slip, annotation
 result:Line
}
type Pairing={
 kind:'pairing'
 heading:Line
 sides:Pair
 lenses:[Line,Line,Line,Line][] // criterion, left, right, combined reading
}
type Survey={
 kind:'survey'
 national?:boolean
 conceal?:boolean
 heading:Line
 // Centre longitude, latitude, map width in degrees. Callouts retain the
 // projection of the reader's atlas. Marks give evidence at towns only.
 box:[number,number,number]
 towns:[string,number,number][]
 steps:Line[]
 layers:Line[]
 sheets:[string[],Line,Line][][] // [date][layer] tones, key, note
 map?:[string,string]
}
type Village={kind:'village'}
type Roster={
 kind:'roster'
 heading:Line
 cards:[Line,Line,number][] // name, entry when included, membership flags
 lists:Line[]
 finish:Line
}
type Diary={
 kind:'diary'
 heading:Line
 days:[Line,[Line,Line,number][]][] // dated choices, consequence, retained contact / resource
 marks:Line[]
 verdict:Line[] // how many distinct contacts were made
}
type Restore={
 kind:'restore'
 heading:Line
 keys:Pair
 pages:[Line,Line,Line,Line][] // obscured text, first key, second key, full meaning
 compare:[Line,Line,Line,Line]
}
type Margin={
 kind:'margin'
 heading:Line
 items:[number,Line,Line][] // real source paragraph, marginal tag, reading
 finish:Line
}
type Post={kind:'post'}
type Deeds={
 kind:'deeds'
 heading:Line
 field:Line
 issuers:Line[]
 items:[Line,number,Line,Line][] // subject, 1-based entry or zero for unspecified, evidence, effect
}
type Register={
 kind:'register'
 heading:Line
 desks:Line[]
 lists:[Line,number,Line,Line,Line][] // heading, office (1...n), reported problem, requested act, missing evidence
}
type Edit={
 kind:'edit'
 heading:Line
 at:number
 issues:[Line,Line,Line][] // subject, reader's note, sample revision
 address:Line
}
type Thirds={kind:'thirds'}
type Rent={kind:'rent'}
type Wall={kind:'wall'}
type Balance={
 kind:'balance'
 heading:Line
 unit:Line
 labels:Pair
 supply:[Line,number][]
 claims:[Line,number][]
 notes:Line[][] // consequence of a situation and a particular claim
 legend:Line
}
type Shelf={
 kind:'shelf'
 heading:Line
 books:[Line,Line,Line][] // title, status, record
 links:Pair
}
type Theatres={kind:'theatres'}
type Formations={kind:'formations'}
type Returning={
 kind:'returning'
 heading:Line
 order:Line
 posts:[Line,Line,Line,Line][] // place, local feedback, amended circular, second visit
 finish:Line
}
type Stock={
 kind:'stock'
 heading:Line
 dates:Line[]
 goods:Row[] // article, source, consequence without supply
 note:Line
}
type Attendance={kind:'attendance'}
type Delegates={kind:'delegates'}
type Parable={kind:'parable'}
type Sequence={
 kind:'sequence'
 heading:Line
 keys:Pair
 times:Line[]
 // name, start inferred from headline order, start in text. Coverage
 // is shown only up to the date discussed, not as a known end date.
 rows:[Line,number,number][]
 entries:[Line,Line][] // each date, two plausible readings
}
type Peach={kind:'peach'}
type Handover={kind:'handover'}
type Shifts={kind:'shifts'}
type Mouths={kind:'mouths'}
type Loom={kind:'loom'}
type Underlines={
 kind:'underlines'
 heading:Line
 sides:[number,Line,Line][] // passage, attribution, note
 lines:[number,Line,Line,Line][] // passage, topic, exact fragment, explanation
 context:Line
}
type TownList={kind:'townList'}
type Claims={kind:'claims'}
type County={kind:'county'}
type Fiscal={kind:'fiscal'}
type Saucepan={kind:'saucepan'}
type Summary={kind:'summary'}
type Trades={kind:'trades'}
type Editorial={kind:'editorial'}
type WallTown={kind:'wallTown'}
type Levy={kind:'levy'}
type Seasonal={kind:'seasonal'}
type Motions={kind:'motions'}
type AssemblyRoll={kind:'assemblyRoll'}
type Anniversary={kind:'anniversary'}
type Terms={kind:'terms'}
type CityDuty={kind:'cityDuty'}
type Agenda={kind:'agenda'}
type Signatures={kind:'signatures'}
type RiverLog={kind:'riverLog'}
type Rights={kind:'rights'}
export type Board=RiverLog|Rights|Agenda|Signatures|Terms|CityDuty|Motions|AssemblyRoll|Anniversary|Editorial|WallTown|Levy|Seasonal|Fiscal|Saucepan|Summary|Trades|Underlines|TownList|Claims|County|Shifts|Mouths|Loom|Peach|Handover|Parable|Sequence|Attendance|Delegates|Theatres|Formations|Returning|Stock|Wall|Balance|Shelf|Thirds|Rent|Register|Edit|Margin|Post|Deeds|Roster|Diary|Restore|Survey|Village|Household|Relay|Sorting|Pairing|Docket|Contact|RouteBoard|Gate|Voices|FileBoard|Letter|Dates|Press|Reel|{kind:'scale'}
export type Book=Record<string,Setup>

// All states are finite, including simultaneous selections. The same bounds
// drive the controls, save validation and complete offline render checks.
const mask=(n:number)=>2**n-1
export function ranges(b:Board):number[]{
 switch(b.kind){
  case 'riverLog':return [1,1,1]
  case 'rights':return [1,2,1]
  case 'agenda':return [1,15,1]
  case 'signatures':return [1,1,1]
  case 'terms':return [1,7]
  case 'cityDuty':return [31,1]
  case 'motions':return [1,2,1]
  case 'assemblyRoll':return [7,2]
  case 'anniversary':return [2,1]
  case 'editorial':return [1,1,7]
  case 'wallTown':return [1,1,1]
  case 'levy':return [1,1,7]
  case 'seasonal':return [1,3,1]
  case 'fiscal':return [1,2]
  case 'saucepan':return [1,1,1]
  case 'summary':return [15,1,1]
  case 'trades':return [1,3,1,1]
  case 'underlines':return [b.sides.length-1,b.lines.length-1,1]
  case 'townList':return [2,1,7]
  case 'claims':return [2,7]
  case 'county':return [2,1]
  case 'shifts':return [2,2,1]
  case 'mouths':return [2,2,2]
  case 'loom':return [1,15]
  case 'peach':return [2,1,2]
  case 'handover':return [3,2]
  case 'parable':return [7,2,1]
  case 'sequence':return [1,b.times.length-1]
  case 'attendance':return [7,2,1]
  case 'delegates':return [1,1]
  case 'theatres':return [1,2]
  case 'formations':return [1,1,1]
  case 'returning':return [mask(b.posts.length),b.posts.length,1]
  case 'stock':return [mask(b.goods.length),2]
  case 'wall':return [1,1,2]
  case 'balance':return [b.supply.length-1,b.claims.length-1]
  case 'shelf':return [mask(b.books.length),1]
  case 'thirds':return [2,1]
  case 'rent':return [3,2,2]
  case 'register':return [b.lists.length-1,b.desks.length,1]
  case 'edit':return [b.issues.length-1,1,1]
  case 'margin':return [mask(b.items.length)]
  case 'post':return [3,1]
  case 'deeds':return [b.items.length-1,b.issuers.length,1]
  case 'roster':return [mask(b.cards.length)]
  case 'diary':return b.days.map(d=>d[1].length-1)
  case 'restore':return [3,1]
  case 'survey':return [b.steps.length-1,b.layers.length-1]
  case 'village':return [1,3,1]
  case 'household':return [2,1,1,1]
  case 'relay':return [b.channels.length-1,1]
  case 'sorting':return [b.notes.length-1,mask(b.notes.length),b.bins.length]
  case 'pairing':return [3,b.lenses.length-1]
  case 'docket':return [mask(b.tasks.length)-(b.cap===b.tasks.length-1?1:0),1]
  case 'contact':return [b.names.length-1,b.business.length-1]
  case 'route':return [b.roads.length,b.roads.length,...(b.blockade?[2]:[])]
  case 'gate':return [mask(b.levers.length)]
  case 'minutes':return [mask(b.speakers.length)]
  case 'files':return [b.papers.length-1,1,...(b.xian?[1]:[])]
  case 'letter':return [mask(b.entries.length),b.claims.length-1,1]
  case 'dateline':return [b.dates.length-1,b.cables.length-1]
  case 'press':return [3]
  case 'reel':return [b.plates.length-1,1]
  case 'scale':return [1,1,1]
 }
}
export const field=(id:string,k:number)=>id+'-'+k
export const countBits=(x:number)=>x.toString(2).split('1').length-1
