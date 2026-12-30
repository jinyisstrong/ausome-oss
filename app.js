'use strict';
const $=id=>document.getElementById(id);
const key='ausome-oss-v1';
const defaults={tasks:[{text:'Check official visa conditions',done:false},{text:'Plan accommodation and arrival budget',done:false}],expenses:[],notes:''};
let state;
try{state=JSON.parse(localStorage.getItem(key))||defaults;if(!Array.isArray(state.tasks)||!Array.isArray(state.expenses)||typeof state.notes!=='string')state=defaults;}catch{state=defaults;}
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{alert('Unable to save locally. Browser storage may be unavailable.');}}
const money=c=>new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD'}).format(c/100);
function removeButton(action,label){const b=document.createElement('button');b.type='button';b.textContent='Remove';b.setAttribute('aria-label',label);b.addEventListener('click',action);return b;}
function render(){ $('task-list').replaceChildren();state.tasks.forEach((task,i)=>{const li=document.createElement('li'),label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=task.done;check.addEventListener('change',()=>{task.done=check.checked;save();});label.append(check,document.createTextNode(task.text));li.append(label,removeButton(()=>{state.tasks.splice(i,1);save();render();},'Remove '+task.text));$('task-list').append(li);});$('expense-list').replaceChildren();state.expenses.forEach((e,i)=>{const li=document.createElement('li');li.append(document.createTextNode(e.text+' — '+money(e.cents)),removeButton(()=>{state.expenses.splice(i,1);save();render();},'Remove '+e.text));$('expense-list').append(li);});$('total').textContent=money(state.expenses.reduce((s,e)=>s+e.cents,0));}
$('tasks').addEventListener('submit',e=>{e.preventDefault();const text=$('task').value.trim();if(!text)return;state.tasks.push({text,done:false});save();e.target.reset();render();});
$('expenses').addEventListener('submit',e=>{e.preventDefault();const text=$('description').value.trim(),cents=Math.round(Number($('amount').value)*100);if(!text||!Number.isSafeInteger(cents)||cents<=0||cents>100000000)return;state.expenses.push({text,cents});save();e.target.reset();render();});
$('notes').value=state.notes;$('notes').addEventListener('input',()=>{state.notes=$('notes').value;save();});render();
