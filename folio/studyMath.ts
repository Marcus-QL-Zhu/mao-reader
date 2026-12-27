// Quantities belong to the exercise unless explicitly read from the corresponding text.
export function allocate(front:number){
 const army=front*50
 return {army,capital:300-army}
}
export const workdays=(first:number,second:number)=>{
 const a=first===1||second===1,b=first===2||second===2
 return {a,b,total:Number(a)+Number(b)}
}
export const debtStatus=(county:number,record:number)=>!county?'unknown':!record?'unverified':record===1?'protected':'undecided'
export const trainPosition=(ratio:number)=>{
 const t=Math.min(1,Math.max(0,ratio))
 // Rounded acceleration and braking at the two ends.
 const f=t*t*(3-2*t)
 return {shift:f*241,turn:f*241/13*180/Math.PI}
}
