// Reduced static script: no network calls, dashboard uses embedded sample data.

const STATIC_DATA = {
    total_spaces: 1200,
    occupied: 840,
    available: 360,
    overstay_count: 12,
    lots: [
        { name: 'Central', location: 'CBD', occupied: 120, available: 30, total: 150 },
        { name: 'Mall Park', location: 'North Ave', occupied: 90, available: 60, total: 150 },
        { name: 'Station', location: 'Railway', occupied: 160, available: 40, total: 200 },
        { name: 'Stadium', location: 'West End', occupied: 200, available: 0, total: 200 }
    ],
    daily_entries: [6,8,7,9,10,11,8],
    peak_hours: [2,3,8,12,9,6,4,2],
    lot_comparison: [150,120,200,180],
    events: [
        { vehicle_number: 'KA01AB1234', lot_name: 'Central', space_number: 'C12', entry_time: '2026-06-09T08:10:00', exit_time: '2026-06-09T10:20:00', duration_hours: 2.2 },
        { vehicle_number: 'KA05XY5678', lot_name: 'Mall Park', space_number: 'M05', entry_time: '2026-06-09T09:15:00', exit_time: null, duration_hours: null }
    ]
};

function el(id){return document.getElementById(id)}

function animateValue(elementId,endValue){
    const eln=el(elementId); if(!eln) return; const dur=600,start=0,st=performance.now();
    (function f(now){const p=Math.min((now-st)/dur,1); const v=Math.round(start+(endValue-start)*(1-(1-p)*(1-p))); eln.textContent=v; if(p<1) requestAnimationFrame(f);} )(st);
}

function renderLots(lots){
    const grid=el('lots-grid'); if(!grid) return; grid.innerHTML='';
    const frag=document.createDocumentFragment();
    lots.forEach(lot=>{
        const occPct=Math.round((lot.occupied/lot.total)*100);
        const badge= occPct<50? 'Available' : occPct<80? 'Filling Up':'Almost Full';
        const color= occPct<50? '#10b981': occPct<80? '#f59e0b':'#ef4444';
        const card=document.createElement('div'); card.className='lot-card';
        card.innerHTML=`<div class="lot-header"><div><div class="lot-name">${lot.name}</div><div class="lot-location">${lot.location}</div></div><span class="lot-badge">${badge}</span></div><div class="lot-bar-container"><div class="lot-bar" style="width:${occPct}%;background:${color};"></div></div><div class="lot-stats"><span>Occupied: <strong>${lot.occupied}</strong></span><span>Available: <strong>${lot.available}</strong></span><span>Total: <strong>${lot.total}</strong></span></div>`;
        frag.appendChild(card);
    }); grid.appendChild(frag);
}

function renderEvents(events){
    const tbody=el('events-body'); if(!tbody) return; tbody.innerHTML='';
    events.slice(0,10).forEach(ev=>{
        const tr=document.createElement('tr');
        const entry=new Date(ev.entry_time); const entryStr=entry.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+' ('+entry.toLocaleDateString('en-IN',{day:'numeric',month:'short'})+')';
        const exitStr = ev.exit_time? (new Date(ev.exit_time).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+' ('+new Date(ev.exit_time).toLocaleDateString('en-IN',{day:'numeric',month:'short'})+')') : 'Still Parked';
        const dur = ev.duration_hours? ev.duration_hours.toFixed(1)+' hrs' : '—';
        tr.innerHTML=`<td>${ev.vehicle_number}</td><td>${ev.lot_name}</td><td>${ev.space_number}</td><td>${entryStr}</td><td>${exitStr}</td><td>${dur}</td>`;
        tbody.appendChild(tr);
    });
}

function renderCharts(){
    try{
        if(window.Chart){
            // Daily
            const dctx=el('daily-chart')?.getContext('2d');
            if(dctx) new Chart(dctx,{type:'bar',data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{data:STATIC_DATA.daily_entries,backgroundColor:'rgba(59,130,246,0.6)'}] },options:{plugins:{legend:{display:false}}}});
            // Hourly (small spark)
            const hctx=el('hourly-chart')?.getContext('2d');
            if(hctx) new Chart(hctx,{type:'line',data:{labels:['2am','4am','8am','12pm','4pm','6pm','8pm'],datasets:[{data:STATIC_DATA.peak_hours,borderColor:'#8b5cf6',fill:true,backgroundColor:'rgba(139,92,246,0.08)'}]},options:{plugins:{legend:{display:false}}}});
            // Lot doughnut
            const lctx=el('lot-chart')?.getContext('2d');
            if(lctx) new Chart(lctx,{type:'doughnut',data:{labels:STATIC_DATA.lots.map(l=>l.name),datasets:[{data:STATIC_DATA.lot_comparison,backgroundColor:['#3b82f6','#10b981','#f59e0b','#ef4444']}]},options:{plugins:{legend:{position:'bottom'}}}});
        }
    }catch(e){console.warn('Charts not rendered',e)}
}

function updateTimestamp(){ const now=new Date().toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}); const eln=el('last-updated'); if(eln) eln.textContent='Last updated: '+now; }

document.addEventListener('DOMContentLoaded',()=>{
    animateValue('total-spaces',STATIC_DATA.total_spaces);
    animateValue('occupied-spaces',STATIC_DATA.occupied);
    animateValue('available-spaces',STATIC_DATA.available);
    animateValue('overstay-count',STATIC_DATA.overstay_count);
    renderLots(STATIC_DATA.lots);
    renderEvents(STATIC_DATA.events);
    renderCharts();
    updateTimestamp();
});

// end of static script
