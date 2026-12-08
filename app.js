const menuButton=document.querySelector('.menu');
const navigation=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.querySelectorAll('[data-open-products]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.more').open=true;}));
const heroVideo=document.getElementById('hero-video');
const videoToggle=document.getElementById('video-toggle');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const saveData=Boolean(navigator.connection?.saveData);
heroVideo.src=matchMedia('(max-width: 760px)').matches?'hero-mobile.mp4':'hero.mp4';
if(!reducedMotion.matches&&!saveData){heroVideo.play().catch(()=>{});}
videoToggle.addEventListener('click',()=>{if(heroVideo.paused){heroVideo.play().catch(()=>{});}else{heroVideo.pause();}});
const demoFrame=document.querySelector('.demo-video iframe');
if(!reducedMotion.matches&&!saveData){const u=new URL(demoFrame.src);u.searchParams.set('autoplay','1');demoFrame.src=u.href;}
reducedMotion.addEventListener('change',event=>{if(event.matches){heroVideo.pause();const u=new URL(demoFrame.src);u.searchParams.set('autoplay','0');demoFrame.src=u.href;}});
