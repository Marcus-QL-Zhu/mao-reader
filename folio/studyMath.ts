// Quantities belong to the exercise unless explicitly read from the corresponding text.
export function allocate(front:number){
 const army=front*50
 return {army,capital:300-army}
}
export const workdays=(first:number,second:number)=>{
 const a=first===1||second===1,b=first===2||second===2
 return {a,b,total:Number(a)+Number(b)}
}
export const rentFiles=(files:number)=>({land:!!(files&1),workers:!!(files&2),income:!!(files&4),complete:files===7})
export const debtStatus=(county:number,record:number)=>!county?'unknown':!record?'unverified':record===1?'protected':'undecided'
export function riceAt(x:number){
 // x is a price mark in a model, not a retail price series.
 const price=[1,1.25,2,2.5,4][x]
 const bags=Math.floor(10/price)
 return {price,bags,balance:10-price*bags}
}
export const aidMarkers=[4500,5914] as const
export const trainPosition=(ratio:number)=>{
 const t=Math.min(1,Math.max(0,ratio))
 // Rounded acceleration and braking at the two ends.
 const f=t*t*(3-2*t)
 return {shift:f*241,turn:f*241/13*180/Math.PI}
}
