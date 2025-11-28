const cards = [
  { q: 'What does supervised learning mean?', a: 'Learning from labeled data to map inputs to outputs.' },
  { q: 'What is unsupervised learning?', a: 'Finding structure or patterns in unlabeled data (e.g., clustering).' },
  { q: 'Define overfitting.', a: 'When a model fits training data too closely and performs poorly on new data.' },
  { q: 'What is cross-validation?', a: 'Technique to estimate model generalization by splitting data into folds.' },
  { q: 'What is a feature vs label?', a: 'Features = inputs; label = target output.' },
  { q: 'What does training a model mean?', a: 'Updating parameters to minimize loss on training data.' },
  { q: 'What is regularization?', a: 'Method to reduce overfitting by penalizing complexity.' },
  { q: 'What is gradient descent?', a: 'Optimization algorithm that updates parameters to minimize loss.' }
];

let idx = 0;
let shown = false;
const known = Array(cards.length).fill(null);

const questionText = document.getElementById('questionText');
const answerText = document.getElementById('answerText');
const cardInner = document.getElementById('cardInner');
const showBtn = document.getElementById('showBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const knewBtn = document.getElementById('knewBtn');
const didntBtn = document.getElementById('didntBtn');
const scoreEl = document.getElementById('score');
const cardIndexEl = document.getElementById('cardIndex');
const progressBar = document.getElementById('progressBar');
const progressTxt = document.getElementById('progressTxt');
const cardList = document.getElementById('cardList');


function renderCard(){
  const card = cards[idx];
  questionText.textContent = card.q;
  answerText.textContent = card.a;
  cardInner.classList.toggle('showAnswer', shown);

  knewBtn.disabled = !shown;
  didntBtn.disabled = !shown;

  cardIndexEl.textContent = `${idx+1} / ${cards.length}`;

  const attempts = known.filter(x => x !== null).length;
  const knows = known.filter(x => x === true).length;
  scoreEl.textContent = `${knows} / ${attempts}`;

  const pct = Math.round((attempts / cards.length) * 100);
  progressTxt.innerHTML = `<strong>${isNaN(pct) ? 0 : pct}%</strong>`;
  progressBar.style.width = `${isNaN(pct) ? 0 : pct}%`;

  cardList.innerHTML = cards.map((c,i)=>{
    const state = known[i] === null ? '•' : (known[i] ? '✓' : '✗');
    return `<li style="margin:6px 0;font-size:14px">${state} ${c.q}</li>`;
  }).join('');
}

function toggleAnswer(){
  shown = !shown;
  renderCard();
  showBtn.textContent = shown ? 'Hide Answer' : 'Show Answer';
}

function nextCard(){
  idx = (idx + 1) % cards.length;
  shown = false;
  renderCard();
}
function prevCard(){
  idx = (idx - 1 + cards.length) % cards.length;
  shown = false;
  renderCard();
}

function markKnown(val){
  known[idx] = !!val;
  renderCard();
  setTimeout(()=>{ nextCard(); }, 250);
}

window.addEventListener('keydown', (e)=>{
  if(e.code === 'Space'){ e.preventDefault(); toggleAnswer(); }
  if(e.code === 'ArrowRight'){ nextCard(); }
  if(e.code === 'ArrowLeft'){ prevCard(); }
});

showBtn.addEventListener('click', toggleAnswer);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
knewBtn.addEventListener('click', ()=>markKnown(true));
didntBtn.addEventListener('click', ()=>markKnown(false));

renderCard();

function toggleAnswer(){
  shown = !shown;
  renderCard();
  showBtn.textContent = shown ? 'Hide Answer' : 'Show Answer';
}

function nextCard(){
  idx = (idx + 1) % cards.length;
  shown = false;
  renderCard();
}
function prevCard(){
  idx = (idx - 1 + cards.length) % cards.length;
  shown = false;
  renderCard();
}

function markKnown(val){
  known[idx] = !!val;
  renderCard();
  setTimeout(()=>{ nextCard(); }, 250);
}

window.addEventListener('keydown', (e)=>{
  if(e.code === 'Space'){ e.preventDefault(); toggleAnswer(); }
  if(e.code === 'ArrowRight'){ nextCard(); }
  if(e.code === 'ArrowLeft'){ prevCard(); }
});

showBtn.addEventListener('click', toggleAnswer);
nextBtn.addEventListener('click', nextCard);
prevBtn.addEventListener('click', prevCard);
knewBtn.addEventListener('click', ()=>markKnown(true));
didntBtn.addEventListener('click', ()=>markKnown(false));

renderCard();