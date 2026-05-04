// Render cards
const grid = document.querySelector('.grid');
VIDEOS.forEach((v, i) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.style.transitionDelay = (i * 80) + 'ms';
  card.innerHTML = `
    <video muted loop playsinline preload="metadata" ${v.poster ? `poster="${v.poster}"` : ''}>
      <source src="${v.src}" type="video/mp4" />
    </video>
    <div class="play"></div>
    <div class="meta">
      <h3>${v.title}</h3>
      <p>${v.category}</p>
    </div>
  `;
  card.addEventListener('mouseenter', () => card.querySelector('video').play().catch(()=>{}));
  card.addEventListener('mouseleave', () => {
    const vid = card.querySelector('video');
    vid.pause(); vid.currentTime = 0;
  });
  card.addEventListener('click', () => openLightbox(v.src));
  grid.appendChild(card);
});

// Lightbox
const lb = document.getElementById('lightbox');
const lbVideo = document.getElementById('lbVideo');
const closeLb = document.getElementById('closeLb');

function openLightbox(src){
  lbVideo.src = src;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');
  lbVideo.play().catch(()=>{});
  document.body.style.overflow = 'hidden';
}
function close(){
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden','true');
  lbVideo.pause(); lbVideo.removeAttribute('src'); lbVideo.load();
  document.body.style.overflow = '';
}
closeLb.addEventListener('click', close);
lb.addEventListener('click', e => { if(e.target === lb) close(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .card').forEach(el => io.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();
