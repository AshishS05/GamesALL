const loadBtn = document.getElementById('loadBtn');
const frame = document.getElementById('gameFrame');
const placeholder = document.getElementById('placeholder');
const openNew = document.getElementById('openNew');
const selectedLabel = document.getElementById('selectedLabel');
const cards = Array.from(document.querySelectorAll('.game-card'));

function normalize(path){ return encodeURI(path); }

function setActiveCard(activeCard){
  cards.forEach(c=> c.classList.toggle('active', c===activeCard));
  selectedLabel.textContent = activeCard ? (activeCard.querySelector('.meta strong').textContent) : 'No game selected';
  selectedLabel.style.color = activeCard ? '#eafcff' : '';
}

function loadPath(path, card){
  if(!path) return;
  const p = normalize(path);
  frame.src = p;
  placeholder.style.display = 'none';
  openNew.href = p;
  openNew.textContent = 'Open in new tab';
  setActiveCard(card || null);
}

// card click/keyboard
cards.forEach(card=>{
  card.setAttribute('tabindex','0');
  card.addEventListener('click', ()=> loadPath(card.dataset.src, card));
  card.addEventListener('keydown', e=>{ if(e.key==='Enter' || e.key===' ') loadPath(card.dataset.src, card); });
});

loadBtn.addEventListener('click', ()=>{
  const active = cards.find(c=> c.classList.contains('active'));
  if(!active){
    // brief visual hint
    selectedLabel.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:260});
    return;
  }
  loadPath(active.dataset.src, active);
});


