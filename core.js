// ══ Erica Design Room — shared site script ══════════════════════════════
// Real multi-page navigation (replaces the old single-page show/hide system)
function gp(id){
  if(id==='home'){location.href='/';return;}
  if(id==='admin'){return;} // admin lives only on the home page, see below
  location.href='/'+id;
}
function oa(slug){location.href='/'+slug;}
function openCS(id){location.href='/project-'+id;}
// No-op compatibility shims (old overlay-close calls baked into some content)
function ca(){}
function closeCS(){}

// ── Mobile menu ──────────────────────────────────────────────────────────
function openMM(){var m=document.getElementById("mm");if(m)m.classList.add("open")}
function closeMM(){var m=document.getElementById("mm");if(m)m.classList.remove("open")}

// ── Blog / project filter pills ─────────────────────────────────────────
function fp(cat,btn){
  document.querySelectorAll(".filter-pill").forEach(function(p){p.classList.remove("active")});
  btn.classList.add("active");
  document.querySelectorAll(".blog-card").forEach(function(c){
    c.style.display=(cat==="all"||c.dataset.cat.includes(cat))?"flex":"none";
  });
}
function filterProj(cat,btn){
  document.querySelectorAll('.proj-pill').forEach(function(p){p.classList.remove('active')});
  btn.classList.add('active');
  document.querySelectorAll('.proj-card').forEach(function(c){
    c.style.display=(cat==='all'||c.dataset.pcat===cat)?'flex':'none';
  });
}

// ── Email storage / lead capture ────────────────────────────────────────
var WEB3FORMS_KEY='c06298f3-5cb7-460f-aa78-9bb900ec6707';
function sendToInbox(entry){
  try{
    fetch('https://api.web3forms.com/submit',{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({
        access_key:WEB3FORMS_KEY,
        subject:'New Lead — '+(entry.source||'website')+(entry.service?' ('+entry.service+')':''),
        from_name:entry.name||'Website Visitor',
        email:entry.email||'',
        message:'Name: '+(entry.name||'-')+'\nEmail: '+(entry.email||'-')+'\nService/Style: '+(entry.service||'-')+'\nSource: '+(entry.source||'-')+'\nDate: '+(entry.date||'')+'\n\nMessage:\n'+(entry.message||'-')
      })
    }).catch(function(e){console.error('Email send failed',e);});
  }catch(e){console.error('Email send error',e);}
}
function storeEmail(entry){
  var arr=[];
  try{arr=JSON.parse(localStorage.getItem('edr_leads')||'[]');}catch(e){}
  arr.push(entry);
  localStorage.setItem('edr_leads',JSON.stringify(arr));
  sendToInbox(entry);
  if(typeof gtag==='function'){
    gtag('event','generate_lead',{'lead_source':entry.source||'unknown','lead_service':entry.service||''});
  }
}

// ── Contact form ─────────────────────────────────────────────────────────
function subForm(){
  var nm=(document.querySelector('#cForm input[placeholder="Your name"]')||{value:''}).value;
  var em=(document.querySelector('#cForm input[type="email"]')||{value:''}).value;
  var sv=(document.querySelector('#cForm select')||{value:''}).value;
  var mg=(document.querySelector('#cForm textarea')||{value:''}).value;
  if(!em){alert('Please enter your email address.');return;}
  storeEmail({name:nm,email:em,service:sv,message:mg,source:'contact-form',date:new Date().toISOString()});
  document.getElementById('cForm').style.display='none';
  document.getElementById('cSuccess').style.display='block';
}

// ── Trade Brand Guide popup ─────────────────────────────────────────────
function submitPopup(){
  var em=(document.getElementById('popupEmail')||{value:''}).value;
  if(!em){alert('Please enter your email.');return;}
  storeEmail({name:'',email:em,service:'Trade Brand Guide',message:'',source:'popup',date:new Date().toISOString()});
  document.getElementById('popupForm').style.display='none';
  document.getElementById('popupSuccess').style.display='flex';
}
function closePopup(){
  var ov=document.getElementById('popupOverlay');
  if(ov)ov.style.display='none';
  sessionStorage.setItem('popupDismissed','1');
}
var _pShown=false;
document.addEventListener('mouseleave',function(e){
  if(e.clientY<10&&!_pShown&&!sessionStorage.getItem('popupDismissed')){
    _pShown=true;
    var ov=document.getElementById('popupOverlay');
    if(ov)ov.style.display='flex';
  }
});

