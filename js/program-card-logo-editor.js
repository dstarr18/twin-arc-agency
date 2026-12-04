// Twin Arc Agency — editable Host Program lower-third logo.
(function(){
  const API='https://uhcfsdsdlqcqadkhlzkg.supabase.co';
  const KEY='sb_publishable_1tdi3y-UoBBnHKFsW1MFcw_vyRBbdgA';
  const owner=()=>document.getElementById('adminModeBtn')?.classList.contains('is-unlocked')===true;
  const logo=()=>document.querySelector('#program .agency-logo-side img');

  function installStyles(){
    if(document.getElementById('programCardLogoEditorStyles'))return;
    const s=document.createElement('style');
    s.id='programCardLogoEditorStyles';
    s.textContent=`
      .program-names-stack{display:grid;gap:5px;text-align:center;margin:14px 0 0;overflow-wrap:anywhere}.program-names-stack[hidden]{display:none!important}
      .program-logo-edit-btn{display:none;position:static;z-index:15;margin:12px 0 0 auto;border:1px solid rgba(192,139,255,.58);background:rgba(10,7,25,.90);color:#fff;border-radius:999px;padding:8px 12px;font:700 9px Montserrat,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.28)}
      body.site-owner-unlocked .program-logo-edit-btn,body:has(#adminModeBtn.is-unlocked) .program-logo-edit-btn{display:flex}
      @media(max-width:700px){.program-logo-edit-btn{margin:10px auto 0;font-size:8px;padding:7px 10px}}
    `;
    document.head.appendChild(s);
  }

  let visible=true,loaded=false;
  function applyVisibility(value){visible=value;const el=logo()?.closest('.agency-logo-side');if(el)el.hidden=!value;const b=document.querySelector('#program .program-logo-toggle');if(b){b.textContent=value?'Hide Logo':'Show Logo';b.disabled=!loaded;}}
  async function toggleLogo(){if(!owner()||!loaded)return;const token=typeof getOwnerAccessToken==='function'?await getOwnerAccessToken():null;if(!token){alert('Please sign in again.');return;}const b=document.querySelector('#program .program-logo-toggle');b.disabled=true;try{const next=!visible;const r=await fetch(API+'/rest/v1/site_content?id=eq.1&select=program_logo_visible',{method:'PATCH',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({program_logo_visible:next})});if(!r.ok)throw Error('Save failed');const row=(await r.json())[0];if(row?.program_logo_visible!==next)throw Error('Save not verified');applyVisibility(next);}catch(e){alert('Could not save logo visibility. Please try again.');}finally{b.disabled=false;}}
  function applyFont(n){document.querySelector('#program .agency-founder-caption')?.style.setProperty('--program-caption-size',n+'px');const b=document.querySelector('#program .program-font-size');if(b){b.dataset.size=n;b.disabled=false;}}
  async function editFont(){if(!owner())return;const b=document.querySelector('#program .program-font-size');const raw=prompt('Caption font size (14–48 px)',b.dataset.size||'22');if(raw===null)return;const n=Number(raw);if(!Number.isInteger(n)||n<14||n>48){alert('Enter a whole number from 14 to 48.');return;}const token=typeof getOwnerAccessToken==='function'?await getOwnerAccessToken():null;if(!token){alert('Please sign in again.');return;}b.disabled=true;try{const r=await fetch(API+'/rest/v1/site_content?id=eq.1&select=program_caption_font_size',{method:'PATCH',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({program_caption_font_size:n})});if(!r.ok||(await r.json())[0]?.program_caption_font_size!==n)throw Error('Save failed');applyFont(n);}catch(e){alert('Could not save font size. Please try again.');}finally{b.disabled=false;}}
  let layout=null;
const fonts=['Montserrat','Arial','Georgia','Verdana','Trebuchet MS','Times New Roman'];
function caption(){return document.querySelector('#program .agency-founder-caption');}
function defaults(){const el=caption();return {logoSize:120,lines:[['h3',22],['.owner-line',16],['.agency-line',14]].map(([s,size])=>({text:el?.querySelector(s)?.textContent.trim()||'',size,font:'Montserrat',color:'#ffffff'}))};}
function applyNames(v){const el=caption();if(!el)return;let stack=el.previousElementSibling;if(!stack?.classList.contains('program-names-stack')){stack=document.createElement('div');stack.className='program-names-stack';el.before(stack);}stack.replaceChildren();for(const line of (v.names||[]).slice(0,3)){if(!line.text?.trim())continue;const p=document.createElement('div');p.textContent=line.text;p.style.fontSize=Math.max(10,Math.min(60,Number(line.size)||16))+'px';p.style.fontFamily=fonts.includes(line.font)?line.font:'Montserrat';p.style.color=/^#[0-9a-f]{6}$/i.test(line.color)?line.color:'#ffffff';stack.append(p);}stack.hidden=!stack.childElementCount;}
function applyLayout(v){if(!v||!Array.isArray(v.lines))return;layout=v;const el=caption();if(!el)return;el.classList.add('program-three-lines');el.style.setProperty('--program-logo-size',Math.max(32,Math.min(180,Number(v.logoSize)||120))+'px');let stack=el.querySelector('.program-caption-stack');if(!stack){stack=document.createElement('div');stack.className='program-caption-stack';el.append(stack);}stack.replaceChildren();for(const line of v.lines.slice(0,3)){if(!line.text)continue;const p=document.createElement('div');p.textContent=line.text;p.style.fontSize=Math.max(10,Math.min(60,Number(line.size)||22))+'px';p.style.fontFamily=fonts.includes(line.font)?line.font:'Montserrat';p.style.color=/^#[0-9a-f]{6}$/i.test(line.color)?line.color:'#ffffff';stack.append(p);}applyNames(v);}
async function editLayout(){if(!owner()||!loaded)return;const v=layout||defaults();const d=document.createElement('dialog');d.className='program-caption-dialog';const form=document.createElement('form');form.innerHTML='<h2>Edit caption</h2>';const fields=[];for(let i=0;i<6;i++){const line=(i<3?v.lines[i]:v.names?.[i-3])||{};const group=document.createElement('fieldset');group.innerHTML='<legend>'+(i<3?'Caption line '+(i+1):'Photo names line '+(i-2))+'</legend><label>Text <input maxlength="200"></label><label>Size <input type="number" min="10" max="60" required></label><label>Font <select></select></label><label>Color <input type="color"></label>';const [t,s,font,color]=group.querySelectorAll('input,select');t.value=line.text||'';s.value=line.size||22;for(const name of fonts)font.add(new Option(name,name));font.value=line.font||'Montserrat';color.value=line.color||'#ffffff';fields.push({t,s,font,color});form.append(group);}const label=document.createElement('label');label.textContent='Logo size (32–180 px) ';const size=document.createElement('input');size.type='number';size.min=32;size.max=180;size.required=true;size.value=v.logoSize||120;label.append(size);form.append(label);const save=document.createElement('button');save.textContent='Save';save.type='submit';const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Cancel';cancel.onclick=()=>d.close();form.append(save,cancel);d.append(form);document.body.append(d);d.addEventListener('close',()=>d.remove());form.onsubmit=async e=>{e.preventDefault();if(!owner())return;save.disabled=true;try{const token=await getOwnerAccessToken();if(!token)throw Error('Sign in again');const next={logoSize:Number(size.value),lines:fields.slice(0,3).map(({t,s,font,color})=>({text:t.value,size:Number(s.value),font:font.value,color:color.value})),names:fields.slice(3).map(({t,s,font,color})=>({text:t.value,size:Number(s.value),font:font.value,color:color.value}))};const r=await fetch(API+'/rest/v1/site_content?id=eq.1&select=program_caption_layout',{method:'PATCH',headers:{apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({program_caption_layout:next})});if(!r.ok)throw Error('Save failed');const row=(await r.json())[0];if(!row?.program_caption_layout)throw Error('Save not verified');applyLayout(row.program_caption_layout);d.close();}catch(e){alert('Could not save caption. Please try again.');}finally{save.disabled=false;}};d.showModal();}
async function loadLogo(){
    try{
      const r=await fetch(`${API}/rest/v1/site_content?id=eq.1&select=program_logo_url,program_logo_visible,program_caption_font_size,program_caption_layout`,{headers:{apikey:KEY,Authorization:`Bearer ${KEY}`}});
      if(!r.ok)return;
      const row=(await r.json())[0];
      if(row?.program_logo_url&&logo())logo().src=row.program_logo_url; if(typeof row?.program_logo_visible==='boolean'){loaded=true;applyVisibility(row.program_logo_visible);if(Number.isInteger(row.program_caption_font_size))applyFont(row.program_caption_font_size);if(row.program_caption_layout)applyLayout(row.program_caption_layout);else caption()?.classList.add('program-three-lines');}
    }catch(e){console.warn('[Twin Arc] Program logo load skipped',e);}
  }

  async function chooseLogo(){
    if(!owner())return;
    const input=document.createElement('input');
    input.type='file';input.accept='image/png,image/webp,image/jpeg,image/*';
    input.onchange=async()=>{
      const file=input.files?.[0];if(!file)return;
      if(file.size>8*1024*1024){alert('Logo image must be under 8 MB.');return;}
      const token=typeof getOwnerAccessToken==='function'?await getOwnerAccessToken():null;
      if(!token){alert('Owner session expired. Please sign in again.');return;}
      const btn=document.querySelector('.program-logo-edit-btn');
      try{
        if(btn){btn.disabled=true;btn.textContent='Uploading…';}
        const ext=(file.name.split('.').pop()||'png').replace(/[^a-z0-9]/gi,'').toLowerCase();
        const path=`program-card-logo-${Date.now()}.${ext}`;
        const up=await fetch(`${API}/storage/v1/object/site-branding/${encodeURIComponent(path)}`,{method:'POST',headers:{apikey:KEY,Authorization:`Bearer ${token}`,'Content-Type':file.type||'application/octet-stream','x-upsert':'false'},body:file});
        if(!up.ok)throw new Error(await up.text());
        const url=`${API}/storage/v1/object/public/site-branding/${encodeURIComponent(path)}`;
        const save=await fetch(`${API}/rest/v1/site_content?id=eq.1`,{method:'PATCH',headers:{apikey:KEY,Authorization:`Bearer ${token}`,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({program_logo_url:url,updated_at:new Date().toISOString()})});
        if(!save.ok)throw new Error(await save.text());
        if(logo())logo().src=url;
        if(btn)btn.textContent='✓ Logo Saved';
        setTimeout(()=>{if(btn)btn.textContent='✎ Edit Card Logo';},1000);
      }catch(err){console.error(err);alert('Could not save the card logo. Please try again.');if(btn)btn.textContent='✎ Edit Card Logo';}
      finally{if(btn)btn.disabled=false;}
    };
    input.click();
  }

  function addButton(){
    const panel=document.querySelector('#program .agency-founder-panel');
    if(!panel||document.querySelector('#program .program-logo-edit-btn'))return;
    const b=document.createElement('button');b.type='button';b.className='program-logo-edit-btn';b.textContent='✎ Edit Card Logo';b.onclick=chooseLogo;
    const controls=document.createElement('div');controls.className='program-logo-controls';const toggle=document.createElement('button');toggle.type='button';toggle.className='program-logo-edit-btn program-logo-toggle';toggle.textContent='Hide Logo';toggle.disabled=true;toggle.onclick=toggleLogo;const font=document.createElement('button');font.type='button';font.className='program-logo-edit-btn program-font-size';font.textContent='Edit Caption';font.disabled=false;font.onclick=editLayout;controls.append(b,toggle,font);panel.insertAdjacentElement('afterend',controls);const caption=panel.querySelector('.agency-founder-caption');const logoSide=panel.querySelector('.agency-logo-side');if(caption&&logoSide)caption.prepend(logoSide);
  }

  function syncOwner(){document.body.classList.toggle('site-owner-unlocked',owner());}
  function init(){installStyles();addButton();loadLogo();syncOwner();const admin=document.getElementById('adminModeBtn');if(admin)new MutationObserver(syncOwner).observe(admin,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
