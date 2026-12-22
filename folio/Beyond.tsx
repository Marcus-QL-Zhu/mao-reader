import {Print,Mill,Border,Practice} from './Ports'
import {Interview,War,Observer} from './News'
import {Playhouse} from './Playhouse'
import {Land,Talks,Lights,Paper} from './Last'
import {useInk} from './model'
export function Beyond(){
 const {visit}=useInk()
 switch(visit.id){
  case 'print':return <Print/>
  case 'mill':return <Mill/>
  case 'border':return <Border/>
  case 'practice':return <Practice/>
  case 'interview':return <Interview/>
  case 'war':return <War/>
  case 'stage':return <Playhouse/>
  case 'observer':return <Observer/>
  case 'talks':return <Talks/>
  case 'land':return <Land/>
  case 'lights':return <Lights/>
  case 'paper':return <Paper/>
 }
 throw Error('Missing scene '+visit.id)
}
