const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav-links');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>{nav.classList.toggle('mobile-open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('mobile-open')?'true':'false')})}
const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const current=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('.nav-links a').forEach(a=>{const href=(a.getAttribute('href')||'').split('#')[0];if(href===current)a.setAttribute('aria-current','page')});
// Contact form: set window.ALLSHORE_FORM_ENDPOINT in assets/config.js to a Formspree/CRM endpoint.
const form=document.querySelector('[data-lead-form]');
if(form){form.addEventListener('submit',async(e)=>{e.preventDefault();const status=form.querySelector('.form-status');const endpoint=window.ALLSHORE_FORM_ENDPOINT||'';if(!endpoint){status.textContent='Form preview only — connect your CRM/form endpoint in assets/config.js before launch.';return;}status.textContent='Sending…';try{const res=await fetch(endpoint,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)});if(!res.ok)throw new Error('Request failed');form.reset();status.textContent='Thank you. Your request has been sent.';}catch(err){status.textContent='We could not send the form. Please try again or contact AllshoreCX directly.';}})}
