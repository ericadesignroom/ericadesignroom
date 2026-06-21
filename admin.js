// ── Admin panel (only present/used on index.html) ───────────────────────
function getLeads(){try{return JSON.parse(localStorage.getItem('edr_leads')||'[]');}catch(e){return[];}}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function adminRefresh(){
  var leads=getLeads();
  var c=document.getElementById('adminCount');
  var t=document.getElementById('adminTable');
  if(c)c.textContent=leads.length+' lead'+(leads.length===1?'':'s')+' collected';
  if(!leads.length){if(t)t.innerHTML='<p style="color:var(--stone);font-size:13px;padding:20px 0">No leads yet.</p>';return;}
  var rows=leads.slice().reverse().map(function(l,i){
    return'<tr style="border-bottom:1px solid var(--divider)">'
      +'<td style="padding:10px 12px;font-size:12px">'+(leads.length-i)+'</td>'
      +'<td style="padding:10px 12px;font-size:13px">'+esc(l.email)+'</td>'
      +'<td style="padding:10px 12px;font-size:13px">'+esc(l.name)+'</td>'
      +'<td style="padding:10px 12px;font-size:13px">'+esc(l.service||l.source)+'</td>'
      +'<td style="padding:10px 12px;font-size:12px;color:var(--stone)">'+(l.date||'').slice(0,10)+'</td>'
      +'<td style="padding:10px 12px"><a href="mailto:'+esc(l.email)+'" style="font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--plum)">Reply</a></td>'
      +'</tr>';
  }).join('');
  if(t)t.innerHTML='<table style="width:100%;border-collapse:collapse">'
    +'<thead><tr style="border-bottom:2px solid var(--plum)">'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">#</th>'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">Email</th>'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">Name</th>'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">Service</th>'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">Date</th>'
    +'<th style="padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--stone);text-align:left">Action</th>'
    +'</tr></thead><tbody>'+rows+'</tbody></table>';
}
function adminExport(){
  var leads=getLeads();
  if(!leads.length){alert('No leads to export yet.');return;}
  var NL='\n';
  var header='#,Date,Email,Name,Service,Message,Source';
  var rows=leads.map(function(l,i){
    return[i+1,(l.date||'').slice(0,10),l.email,l.name,l.service||'',l.message||'',l.source||''].map(function(v){return'"'+String(v||'').replace(/"/g,'""')+'"';}).join(',');
  }).join(NL);
  var a=document.createElement('a');
  a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(header+NL+rows);
  a.download='edr-leads-'+new Date().toISOString().slice(0,10)+'.csv';
  a.click();
}
function adminClear(){
  if(confirm('Delete all '+getLeads().length+' leads? Cannot be undone.')){
    localStorage.removeItem('edr_leads');adminRefresh();
  }
}
function showAdmin(){
  var pg=document.getElementById('page-admin');
  if(pg){pg.style.display='block';setTimeout(adminRefresh,200);}
}
(function(){
  if(window.location.search.indexOf('admin=ericadesign')!==-1){
    showAdmin();
  }
})();
