'use client';
import { useState, useRef } from 'react';
import { previewEnabled, previewJobs, previewRecords } from './preview.data';
import { dateKey } from './editor.types';
export type ReportKind = 'dlr' | 'safety' | 'timesheets';
export type JobSource = { id: string; kind: 'workOrder' | 'project'; number: string; name: string; customer: string; projectNumber?: string; site?: string };
export type EmployeeReport = { id: string; kind: ReportKind; number: string; job?: string; jobName?: string; site?: string; customer?: string; workDate: string; weekLabel?: string; hours?: number; risk?: string; status: string; correctionReason?: string };
export type ReportGateway = { records: readonly EmployeeReport[]; jobs: readonly JobSource[]; connected: boolean; createDraft?: (kind: 'dlr' | 'safety', job: JobSource) => Promise<EmployeeReport>; deleteDraft?: (id: string) => Promise<void> };
export function useEmployeeReports(): ReportGateway { const [records,setRecords] = useState<EmployeeReport[]>(()=>previewEnabled ? previewRecords : []);
 const sequence=useRef(100);
 if(!previewEnabled) return { records: [], jobs: [], connected: false };
 return { records, jobs: previewJobs, connected: true, createDraft: async (kind,job)=>{ const n=++sequence.current; const draft:EmployeeReport={id:`preview-${kind}-${n}`,kind,number:`${kind==='dlr'?'DLR':'JSA'}-2026-${String(n).padStart(5,'0')}`,job:job.number,jobName:job.name,customer:job.customer,site:job.site,workDate:dateKey(new Date()),hours:0,status:'Draft'}; setRecords(old=>[draft,...old]); return draft; }, deleteDraft: async id=>{setRecords(old=>old.filter(r=>r.id!==id||r.status!=='Draft'));} }; }
