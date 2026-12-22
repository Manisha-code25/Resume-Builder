import React from 'react';
import {TextField,Checkbox,FormControlLabel} from '@mui/material';
export function formatRange(start,end,current){
 const format=value=>/^\d{4}-(0[1-9]|1[0-2])$/.test(value||'')?new Date(Number(value.slice(0,4)),Number(value.slice(5))-1,1).toLocaleDateString('en-US',{month:'short',year:'numeric'}):'';
 return [format(start),current==='yes'?'Present':format(end)].filter(Boolean).join(' – ');
}
export default function DateRangeFields({prefix,register,watch,getValues,setValue,trigger,errors}){
 const current=watch(prefix+'Current')==='yes';
 const validateStart=value=>{const end=getValues(prefix+'End');if(!value)return end||current?'Choose a start month':true;return /^\d{4}-(0[1-9]|1[0-2])$/.test(value)||'Choose a valid month'};
 const validateEnd=value=>{if(current)return true;const start=getValues(prefix+'Start');if(!value)return start?'Choose an end month or select currently here':true;return /^\d{4}-(0[1-9]|1[0-2])$/.test(value)&&(!start||value>=start)||'End month must be on or after start month'};
 return <fieldset className="dateRange"><legend>{prefix==='work'?'Employment dates':'Education dates'}</legend><TextField fullWidth label="Start month" type="month" slotProps={{inputLabel:{shrink:true}}} {...register(prefix+'Start',{validate:validateStart,onChange:()=>trigger(prefix+'End')})} error={!!errors[prefix+'Start']} helperText={errors[prefix+'Start']?.message}/><FormControlLabel control={<Checkbox checked={current} onChange={e=>{setValue(prefix+'Current',e.target.checked?'yes':'');if(e.target.checked)setValue(prefix+'End','');trigger([prefix+'Start',prefix+'End']);}}/>} label={prefix==='work'?'I currently work here':'I am currently studying here'}/>{!current&&<TextField fullWidth label="End month" type="month" slotProps={{inputLabel:{shrink:true},htmlInput:{min:watch(prefix+'Start')||undefined}}} {...register(prefix+'End',{validate:validateEnd})} error={!!errors[prefix+'End']} helperText={errors[prefix+'End']?.message}/>}</fieldset>
}
