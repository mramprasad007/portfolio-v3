function rpModeSwitch(link,e){
  var to=link.dataset.mode;try{localStorage.setItem('rp-mode',to)}catch(x){}
  if(typeof window.gtag!=='function'||e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;
  e.preventDefault();var href=link.href,went=false;function go(){if(!went){went=true;location.href=href}}
  window.gtag('event','mode_switch',{to_mode:to==='dev'?'developer':'normal',from_page:location.pathname,transport_type:'beacon',event_callback:go});
  setTimeout(go,800);
}
document.querySelectorAll('[data-mode]').forEach(function(a){a.addEventListener('click',function(e){rpModeSwitch(a,e)})});
document.addEventListener('DOMContentLoaded',()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// Reveal sections as they scroll into view
const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}},{threshold:.15});
$$('.rv').forEach((el,i)=>{if(RM)el.classList.add('in');else{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)}});
const roles=['design cloud-native systems on Azure and AWS','build web apps with React, Angular, Node.js and .NET 8','ship GenAI and agentic AI MVPs','automate delivery with GitHub Actions and Terraform'];
for(const el of $$('.rot')){if(RM){el.textContent=roles[0];continue}let i=0,j=0,d=false;const t=()=>{const w=roles[i];el.textContent=w.slice(0,j);
 if(!d&&j<w.length){j++;setTimeout(t,40)}else if(!d){d=true;setTimeout(t,1600)}else if(j>0){j--;setTimeout(t,15)}else{d=false;i=(i+1)%roles.length;setTimeout(t,250)}};t()}
const ns=$$('.node'),cards=$$('.ninfo');let auto=0,user=false;
const show=i=>{ns.forEach(n=>n.classList.toggle('on',+n.dataset.i===i));cards.forEach(c=>c.hidden=+c.dataset.i!==i)};
ns.forEach(n=>{const go=()=>{user=true;show(+n.dataset.i)};n.addEventListener('click',go);n.addEventListener('mouseenter',go);n.addEventListener('focus',go);
 n.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}})});
show(0);if(!RM)setInterval(()=>{if(user)return;auto=(auto+1)%ns.length;show(auto)},2600);
const cio=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){cio.unobserve(x.target);const b=x.target,t=b.dataset.to,m=t.match(/\d+/);if(!m||RM)continue;
 const end=+m[0],t0=performance.now(),st=now=>{const p=Math.max(0,Math.min(1,(now-t0)/1200));b.textContent=t.replace(m[0],Math.round(end*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}});
$$('[data-to]').forEach(b=>cio.observe(b));

// Contact form: Google Forms submission (same form and fields as before)
const form=$('#contactForm');
if(form){const ok=$('#form-success'),bad=$('#form-error'),inv=$('#form-invalid'),btn=$('.submit-btn',form),txt=$('.btn-text',btn),load=$('.btn-loading',btn);
 form.addEventListener('submit',async ev=>{ev.preventDefault();ok.hidden=bad.hidden=inv.hidden=true;
  const name=$('#cf-name').value.trim(),email=$('#cf-email').value.trim(),subject=$('#cf-subject').value,message=$('#cf-message').value.trim();
  if(!name||!message||!$('#cf-email').checkValidity()||!email){inv.hidden=false;return}
  btn.disabled=true;txt.hidden=true;load.hidden=false;
  const fd=new FormData();fd.append('entry.1009294381',name);fd.append('entry.71951438',email);fd.append('entry.1017560239',subject);fd.append('entry.588135168',message);
  try{await fetch('https://docs.google.com/forms/d/e/1FAIpQLSdmQWCV9tLxXAgc_9_Tnd4zGb5PCVe5BC39M2ihl5JQwIv3Bw/formResponse',{method:'POST',body:fd,mode:'no-cors'});ok.hidden=false;form.reset()}
  catch(_){bad.hidden=false}finally{btn.disabled=false;txt.hidden=false;load.hidden=true}})}
});
