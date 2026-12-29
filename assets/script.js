const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-links');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>{nav.classList.toggle('mobile-open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('mobile-open')?'true':'false')})}
const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const current=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('.nav-links a').forEach(a=>{const href=(a.getAttribute('href')||'').split('#')[0];if(href===current)a.setAttribute('aria-current','page')});
const form=document.querySelector('[data-lead-form]');
if(form){
  const status=form.querySelector('.form-status');
  const button=form.querySelector('button[type="submit"]');
  const contact='email info@allshorecx.com or call +1 302 710 0247';
  form.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const endpoint=window.ALLSHORE_FORM_ENDPOINT||'';
    if(!endpoint){status.textContent=`This form is temporarily unavailable. Please ${contact}.`;return;}
    button.disabled=true;
    status.textContent='Sending…';
    try{
      const res=await fetch(endpoint,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)});
      if(!res.ok)throw new Error('Request failed');
      form.reset();
      status.textContent='Thank you. We’ve received your enquiry.';
    }catch(err){
      status.textContent=`We couldn’t send your enquiry. Please try again, or ${contact}.`;
    }finally{button.disabled=false;}
  });
}
