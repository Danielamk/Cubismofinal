// Menú móvil
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

/* Shared images data for gallery and grid */
const images = [
  { src: 'https://www.artchive.com/wp-content/uploads/2023/04/Les-Demoiselles-dAvignon-PICASSO-Pablo-1907-2.jpg', title: "Les Demoiselles d’Avignon", author: "Pablo Picasso", year: "1907" },
  { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj9okIVPyM8Tz_A3nZ06m59l5Fx96EX5JxhM8HPTe3DvJso3BjYkP7A-97ccEnThkRKQ1JHOOr9QJ4tj64FzSSygOzbwLu12wo8NKsGm-vKxOLO5gQBPH-xsJZmdUiuBuv0LP4u3-56ycY/s400/', title: "Casas en L’Estaque", author: "Georges Braque", year: "1908" },
  { src: 'https://uploads2.wikiart.org/images/juan-gris/portrait-of-pablo-picasso-1912.jpg!Large.jpg', title: "Retrato de Picasso", author: "Juan Gris", year: "1912" },
  { src: 'https://render.fineartamerica.com/images/rendered/default/greeting-card/images/artworkimages/medium/3/violin-and-palette-georges-braque.jpg?&targetx=0&targety=-432&imagewidth=500&imageheight=1132&modelwidth=500&modelheight=700&backgroundcolor=61635A&orientation=1', title: "Violín y paleta", author: "Georges Braque", year: "1909" },
  { src: 'https://www.lahornacina.com/images52/braque11.jpg', title: "El portugués", author: "Georges Braque", year: "1911" },
  { src: 'https://uploads8.wikiart.org/images/georges-braque/man-with-a-guitar-1911.jpg!Large.jpg', title: "Hombre con guitarra", author: "Georges Braque", year: "1911" },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Juan_Gris_-_Violon_et_guitare.jpg', title: "Violín y guitarra", author: "Juan Gris", year: "1913" },
  { src: 'https://historia-arte.com/_/eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpbSI6WyJcL2FydHdvcmtcL2ltYWdlRmlsZVwvNWY4NWEyYmZjNTMwZi5qcGciLCJyZXNpemUsODAwIl19.xmsMacCXkuPPkmSFmMOIGuDkbl02XucvMsiHDpA5DgE.jpg', title: "Naturaleza muerta con silla de rejilla", author: "Pablo Picasso", year: "1912" },
  { src: 'https://wahooart.com/Art.nsf/O/8XYPL9/$File/Pablo_Picasso-Glass_and_bottle_of_Suze.JPG', title: "Botella de Suze", author: "Pablo Picasso", year: "1912" },
  { src: 'https://wahooart.com/Art.nsf/O/5ZKDG3/$File/Pablo-Picasso-Portrait-of-Ambroise-Vollard.jpg', title: "Retrato de Ambroise Vollard", author: "Pablo Picasso", year: "1910" },
  { src: 'https://uploads5.wikiart.org/images/juan-gris/the-guitar-1913.jpg!Large.jpg', title: "La guitarra", author: "Juan Gris", year: "1913" },
  { src: 'https://www.reproduction-gallery.com/catalogue/uploads/1173146296_large-image_juan-gris-harlequin-with-guitar-lg.webp', title: "Arlequín con guitarra", author: "Juan Gris", year: "1919" }
];

/* Works carousel (galeria) */
(function(){

/* Galería: carrusel con miniaturas (vanilla JS) */
(function(){
  const galleryEl = document.querySelector('.gallery');
  if(!galleryEl) return;

  const images = [
    { src: 'https://www.artchive.com/wp-content/uploads/2023/04/Les-Demoiselles-dAvignon-PICASSO-Pablo-1907-2.jpg', title: "Les Demoiselles d’Avignon", author: "Pablo Picasso", year: "1907" },
    { src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj9okIVPyM8Tz_A3nZ06m59l5Fx96EX5JxhM8HPTe3DvJso3BjYkP7A-97ccEnThkRKQ1JHOOr9QJ4tj64FzSSygOzbwLu12wo8NKsGm-vKxOLO5gQBPH-xsJZmdUiuBuv0LP4u3-56ycY/s400/', title: "Casas en L’Estaque", author: "Georges Braque", year: "1908" },
    { src: 'https://uploads2.wikiart.org/images/juan-gris/portrait-of-pablo-picasso-1912.jpg!Large.jpg', title: "Retrato de Picasso", author: "Juan Gris", year: "1912" },
    { src: 'https://render.fineartamerica.com/images/rendered/default/greeting-card/images/artworkimages/medium/3/violin-and-palette-georges-braque.jpg?&targetx=0&targety=-432&imagewidth=500&imageheight=1132&modelwidth=500&modelheight=700&backgroundcolor=61635A&orientation=1', title: "Violín y paleta", author: "Georges Braque", year: "1909" },
    { src: 'https://www.lahornacina.com/images52/braque11.jpg', title: "El portugués", author: "Georges Braque", year: "1911" },
    { src: 'https://uploads8.wikiart.org/images/georges-braque/man-with-a-guitar-1911.jpg!Large.jpg', title: "Hombre con guitarra", author: "Georges Braque", year: "1911" },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Juan_Gris_-_Violon_et_guitare.jpg', title: "Violín y guitarra", author: "Juan Gris", year: "1913" },
    { src: 'https://historia-arte.com/_/eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpbSI6WyJcL2FydHdvcmtcL2ltYWdlRmlsZVwvNWY4NWEyYmZjNTMwZi5qcGciLCJyZXNpemUsODAwIl19.xmsMacCXkuPPkmSFmMOIGuDkbl02XucvMsiHDpA5DgE.jpg', title: "Naturaleza muerta con silla de rejilla", author: "Pablo Picasso", year: "1912" },
    { src: 'https://wahooart.com/Art.nsf/O/8XYPL9/$File/Pablo_Picasso-Glass_and_bottle_of_Suze.JPG', title: "Botella de Suze", author: "Pablo Picasso", year: "1912" },
    { src: 'https://wahooart.com/Art.nsf/O/5ZKDG3/$File/Pablo-Picasso-Portrait-of-Ambroise-Vollard.jpg', title: "Retrato de Ambroise Vollard", author: "Pablo Picasso", year: "1910" },
    { src: 'https://uploads5.wikiart.org/images/juan-gris/the-guitar-1913.jpg!Large.jpg', title: "La guitarra", author: "Juan Gris", year: "1913" },
    { src: 'https://www.reproduction-gallery.com/catalogue/uploads/1173146296_large-image_juan-gris-harlequin-with-guitar-lg.webp', title: "Arlequín con guitarra", author: "Juan Gris", year: "1919" }
  ];

  const imgEl = galleryEl.querySelector('.g-image');
  const titleEl = galleryEl.querySelector('.g-title');
  const metaEl = galleryEl.querySelector('.g-meta');
  const currentTitleEl = galleryEl.querySelector('.g-current-title');
  const currentMetaEl = galleryEl.querySelector('.g-current-meta');
  const dotsEl = galleryEl.querySelector('.g-dots');
  const thumbsEl = galleryEl.querySelector('.g-thumbs');
  const btnPrev = galleryEl.querySelector('.g-btn.prev');
  const btnNext = galleryEl.querySelector('.g-btn.next');

  let index = 0, timer = null, autoplayDelay = 5000;

  function render(){
    const item = images[index];
    imgEl.src = item.src;
    imgEl.alt = `${item.title} de ${item.author}, ${item.year}`;
    titleEl.textContent = item.title;
    metaEl.textContent = `${item.author} — ${item.year}`;

  // populate the current-info block under thumbnails
  if(currentTitleEl) currentTitleEl.textContent = item.title;
  if(currentMetaEl) currentMetaEl.textContent = item.author;

    // dots
    Array.from(dotsEl.children).forEach((b,i)=> b.setAttribute('aria-selected', i===index ? 'true' : 'false'));
    // thumbs
    Array.from(thumbsEl.children).forEach((t,i)=> t.classList.toggle('active', i===index));
  }

  function go(i){ index = (i + images.length) % images.length; render(); }
  function next(){ go(index+1); }
  function prev(){ go(index-1); }

  // build dots and thumbs
  images.forEach((it,i)=>{
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role','tab'); b.setAttribute('aria-selected', i===0? 'true':'false');
    b.addEventListener('click', ()=>{ pause(); go(i); play(); });
    dotsEl.appendChild(b);

    const t = document.createElement('img');
    t.src = it.src; t.alt = `${it.title} de ${it.author}, ${it.year}`;
    t.addEventListener('click', ()=>{ pause(); go(i); play(); });
    if(i===0) t.classList.add('active');
    thumbsEl.appendChild(t);
  });

  btnNext.addEventListener('click', ()=>{ pause(); next(); play(); });
  btnPrev.addEventListener('click', ()=>{ pause(); prev(); play(); });

  // keyboard
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') { pause(); next(); play(); }
    if(e.key === 'ArrowLeft') { pause(); prev(); play(); }
  });

  // autoplay
  function play(){ stop(); timer = setInterval(next, autoplayDelay); }
  function pause(){ stop(); }
  function stop(){ if(timer) { clearInterval(timer); timer = null; } }

  galleryEl.addEventListener('mouseenter', pause);
  galleryEl.addEventListener('mouseleave', play);

  // touch / swipe
  let startX = 0, dx = 0;
  galleryEl.addEventListener('touchstart', (e)=>{ startX = e.touches[0].clientX; pause(); });
  galleryEl.addEventListener('touchmove', (e)=>{ dx = e.touches[0].clientX - startX; });
  galleryEl.addEventListener('touchend', ()=>{ if(dx > 40) prev(); else if(dx < -40) next(); dx = 0; play(); });

  // initial render
  render(); play();
})();

// Poblar la grid estilo Pinterest con las mismas imágenes
(function(){
  const grid = document.getElementById('p-grid');
  if(!grid) return;
  if(typeof images === 'undefined') return; // images defined earlier in the scope
  images.forEach(it=>{
    const card = document.createElement('article');
    card.className = 'p-card';
    const img = document.createElement('img'); img.src = it.src; img.alt = `${it.title} — ${it.author}`;
    const info = document.createElement('div'); info.className = 'p-info';
    const h = document.createElement('h3'); h.className = 'p-title'; h.textContent = it.title;
    const p = document.createElement('p'); p.className = 'p-author'; p.textContent = it.author + (it.year? ' — '+it.year : '');
    info.appendChild(h); info.appendChild(p);
    card.appendChild(img); card.appendChild(info);
    grid.appendChild(card);
  });
})();
  const carousel = document.querySelector('.works-carousel');
  if(!carousel) return;
  const track = carousel.querySelector('.wc-track');
  const slides = Array.from(track.children);
  const prev = carousel.querySelector('.wc-btn.prev');
  const next = carousel.querySelector('.wc-btn.next');
  let i = 0, n = slides.length, timer;

  function go(k){
    i = (k + n) % n;
    track.style.transform = `translateX(-${i * 100}%)`;
  }
  function play(){ timer = setInterval(()=>go(i+1), 4000) }
  function pause(){ clearInterval(timer) }

  next.addEventListener('click', ()=>{ pause(); go(i+1); play(); });
  prev.addEventListener('click', ()=>{ pause(); go(i-1); play(); });
  carousel.addEventListener('mouseenter', pause);
  carousel.addEventListener('mouseleave', play);

  go(0); play();
})();

// Carrusel básico (busca el primero en la página)
const track = document.querySelector('.carousel-track');
const btnPrev = document.querySelector('.prev');
const btnNext = document.querySelector('.next');

if (track && btnNext && btnPrev) {
  let index = 0;
  const slides = Array.from(track.children);
  const total = slides.length;

  const update = () => track.style.transform = `translateX(-${index * 100}%)`;

  btnNext.addEventListener('click', () => {
    index = (index + 1) % total;
    update();
  });
  btnPrev.addEventListener('click', () => {
    index = (index - 1 + total) % total;
    update();
  });

  // Autoplay opcional
  setInterval(() => {
    index = (index + 1) % total;
    update();
  }, 4000);
}
