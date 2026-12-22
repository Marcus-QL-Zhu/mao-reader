import type {Article} from '../src/book'
import {L} from '../src/edition'
import {annotations} from './annotations'
import {seat,trail} from './catalog'

export function preface(a:Article){
 const pair=annotations[a.id]
 const [key,step]=pair.scene.split('.')
 const scene=seat(key)
 return {text:L(pair.lead),scene,step:+step,related:trail[scene].cues.some(q=>q.at[0]===a.id),pair}
}
