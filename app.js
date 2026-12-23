const $=id=>document.getElementById(id);let B=JSON.parse(localStorage.getItem('ta-bookings')||'[]');
const SAMPLE=[{name:'Demo Family',pkg:'Beach holiday 7 days',seats:4,total:3200,paid:3200},{name:'Demo Group',pkg:'City tour 5 days',seats:10,total:7500,paid:3000},{name:'Demo Couple',pkg:'Honeymoon package',seats:2,total:2400,paid:0}];
function save(){localStorage.setItem('ta-bookings',JSON.stringify(B));}
function status(b){return b.paid>=b.total?'Paid':(b.paid>0?'Partial':'Unpaid');}
function render(){const seats=B.reduce((s,b)=>s+b.seats,0),tot=B.reduce((s,b)=>s+b.total,0),paid=B.reduce((s,b)=>s+b.paid,0);
 $('kpis').innerHTML=[['Bookings',B.length],['Seats',seats],['Billed',tot],['Received',paid],['Balance',tot-paid],['Recovery',tot?Math.round(paid/tot*100)+'%':'—']].map(x=>`<div class="item"><div class="kpi">${x[1]}</div>${x[0]}</div>`).join('');
 $('list').innerHTML=B.length?B.map((b,i)=>`<div class="item"><span class="tag">${status(b)}</span><b>${b.name}</b> — ${b.pkg}<br>Seats ${b.seats} · Total ${b.total} · Paid ${b.paid} · Balance ${b.total-b.paid} <button class="ghost" onclick="B.splice(${i},1);save();render()">Remove</button></div>`).join(''):'<p>No bookings yet. Add one or load sample data.</p>';}
function addB(){const name=$('name').value.trim();if(!name)return alert('Traveler name required.');
 B.push({name,pkg:$('pkg').value||'Package',seats:+$('seats').value||1,total:+$('total').value||0,paid:+$('paid').value||0});save();render();}
function loadSample(){B=SAMPLE.slice();save();render();}
render();
