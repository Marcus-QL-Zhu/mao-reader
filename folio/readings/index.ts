import {volume1} from './volume1'
import {volume2} from './volume2'
import {volume3} from './volume3'
import {volume4} from './volume4'
import type {Comparison} from './types'

export const readings:Record<string,Comparison>={...volume1,...volume2,...volume3,...volume4}
export const method=(id:string)=>readings[id]?'对读|Compare|読み比べ':'互动|Activity|体験'
export const shortReturn=(id:string)=>readings[id]?'回对读|Compare|対照へ':'回互动|Activity|体験へ'
