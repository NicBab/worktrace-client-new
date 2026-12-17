export const hourFields = ['Regular','Overtime','Double time','Travel','Breaks','PTO','Commission'] as const;
export type Entry = { date:string; job:string; customer:string; notes:string; hours:number[] };
export function dateKey(d:Date) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function weekStart(){ const d=new Date(); d.setDate(d.getDate()-(d.getDay()+6)%7); return dateKey(d); }
export function weekEnd(start:string){ const d=new Date(`${start}T00:00:00`); d.setDate(d.getDate()+6); return Number.isNaN(d.getTime())?'':dateKey(d); }
export function totals(entries:Entry[]){ return hourFields.map((_,i)=>entries.reduce((s,e)=>s+(e.hours[i]||0),0)); }
export function paid(t:number[]){return [0,1,2,3,5].reduce((s,i)=>s+t[i],0);}
