document.addEventListener('DOMContentLoaded',()=>{
  // nav toggle
  const toggle=document.querySelector('.nav-toggle');
  const navList=document.querySelector('.nav-list');
  toggle.addEventListener('click',()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navList.style.display = expanded ? 'none' : 'flex';
  });

  // back to top
  const back=document.getElementById('backToTop');
  back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // contact form (non-server) — open mail client on submit
  const form=document.getElementById('contactForm');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.name.value.trim();
    const email=form.email.value.trim();
    const message=form.message.value.trim();
    if(!name||!email||!message){alert('Please complete the form.');return}
    const mailto = `mailto:chaithrikaveeramachineni@gmail.com?subject=${encodeURIComponent('Portfolio contact from '+name)}&body=${encodeURIComponent(message+'\n\n'+'Reply to: '+email)}`;
    window.location.href = mailto;
  });

  // simple particle background
  const canvas=document.getElementById('particles');
  if(canvas && canvas.getContext){
    const ctx=canvas.getContext('2d');
    let w, h, particles;
    function resize(){w=canvas.width=canvas.clientWidth;h=canvas.height=canvas.clientHeight}
    window.addEventListener('resize',resize);resize();
    function init(){particles=[];for(let i=0;i<60;i++){particles.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+0.6,vx:(Math.random()-0.5)*0.4,vy:(Math.random()-0.5)*0.4,alpha:0.08+Math.random()*0.22})}}
    function draw(){ctx.clearRect(0,0,w,h);for(let p of particles){ctx.beginPath();ctx.fillStyle=`rgba(124,77,255,${p.alpha})`;ctx.globalCompositeOperation='lighter';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=w; if(p.x>w)p.x=0; if(p.y<0)p.y=h; if(p.y>h)p.y=0}} 
    function frame(){draw();requestAnimationFrame(frame)}
    init();frame();
  }
});
