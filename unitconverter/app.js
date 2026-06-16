const value=document.getElementById('value');
const from=document.getElementById('fromUnit');
const to=document.getElementById('toUnit');
const result=document.getElementById('result');
const historyEl=document.getElementById('history');

const factors={m:1,km:1000,cm:0.01};

function convert(){
 let v=parseFloat(value.value)||0;
 let r=v*factors[from.value]/factors[to.value];
 result.textContent='Result: '+r;
 saveHistory(v+' '+from.value+' = '+r+' '+to.value);
}
function saveHistory(txt){
 let h=JSON.parse(localStorage.getItem('history')||'[]');
 h.unshift(txt); h=h.slice(0,10);
 localStorage.setItem('history',JSON.stringify(h));
 renderHistory();
}
function renderHistory(){
 let h=JSON.parse(localStorage.getItem('history')||'[]');
 historyEl.innerHTML=h.map(x=>'<li>'+x+'</li>').join('');
}
value.addEventListener('input',convert);
from.addEventListener('change',convert);
to.addEventListener('change',convert);

document.getElementById('swapBtn').onclick=()=>{[from.value,to.value]=[to.value,from.value];convert();};
document.getElementById('copyBtn').onclick=()=>navigator.clipboard.writeText(result.textContent);
document.getElementById('clearBtn').onclick=()=>{value.value='';result.textContent='Result: 0';};
document.getElementById('themeToggle').onclick=()=>document.body.classList.toggle('dark');

document.getElementById('exportBtn').onclick=()=>{
 const h=JSON.parse(localStorage.getItem('history')||'[]').join('\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([h]));
 a.download='history.csv'; a.click();
};
renderHistory();

if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');}
