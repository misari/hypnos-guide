'use strict';

// 本編の読書順。各イベントの kind は song または story。
const oneiros = 'https://kakuyomu.jp/works/2912051601306648000/episodes/';
const story = (title, upper, lower) => ({ kind:'story', title, upper, lower });
const song = id => ({ kind:'song', id });
const parts = [
  {
    number: '第一部', title: '青藍編', cover: 'assets/covers/part-1.png',
    url:'https://kakuyomu.jp/works/2912051600088455451',
    events: [
      { stage:'読み始めるとき', items:[song('01-01')] },
      { stage:'第4話 読了後', items:[story('西棟　新しい名前','2912051607171046023','2912051607171069155')] },
      { stage:'第14話 読了後', items:[story('南棟　近道','2912051602004997264','2912051602005053122')] },
      { stage:'第24話 読了後', items:[story('東棟　当番待機','2912051601306676972','2912051601306720397')] },
      { stage:'第一部 読了後', items:[song('01-02')] }
    ]
  },
  {
    number:'第二部', title:'月草編', cover:'assets/covers/part-2.png',
    url:'https://kakuyomu.jp/works/2912051602150909507',
    events:[
      { stage:'読み始めるとき', items:[song('02-01')] },
      { stage:'プロローグ 読了後', items:[song('02-04')] },
      { stage:'第15話 読了後', items:[song('02-03')] },
      { stage:'第二部 読了後', items:[song('02-02')] }
    ]
  },
  {
    number:'第三部', title:'鶸編', cover:'assets/covers/part-3.png',
    url:'https://kakuyomu.jp/works/2912051607595263757',
    events:[
      { stage:'読み始めるとき', items:[song('03-01')] },
      { stage:'第三部 読了後', items:[
        song('03-02'),
        story('街区　代わりはいない','11054822665657616711','11054822665657681783'),
        story('中央棟　大人になって','11054822665657748352','11054822665657823188')
      ] }
    ]
  },
  {
    number:'第四部', title:'翡翠編', cover:'assets/covers/part-4.png',
    url:'https://kakuyomu.jp/works/11054822666736637858',
    events:[{ stage:'読み始めるとき', items:[song('04-01')] }]
  }
];
const common = [
  story('南棟　休暇明け・朝','2912051605904178802','2912051605904205333'),
  story('南棟　休暇明け・夕','2912051605906391656','2912051605908038984')
];
const e = (tag, cls='', content='') => {
  const node = document.createElement(tag);
  if(cls) node.className = cls;
  if(content) node.textContent = content;
  return node;
};
const link = (text, url, cls) => {
  const a=e('a',cls,text);
  a.href=url;
  return a;
};
const makeCard = item => {
  if(item.kind==='song') {
    const track=window.TRACKS[item.id];
    const button=e('button','music-card');
    button.type='button';
    button.dataset.track=item.id;
    button.setAttribute('aria-label',track.title+' — '+track.type+'を聴く・歌詞を見る');
    button.setAttribute('aria-haspopup','dialog');
    const img=e('img','jacket');
    img.src=track.jacket; img.alt=''; img.loading='lazy';
    img.width=64; img.height=64;
    const info=e('span','card-info');
    info.append(e('span','category',track.type), e('span','card-title',track.title));
    const action=e('span','music-action');
    const play=e('span','play-icon','▶'); play.setAttribute('aria-hidden','true');
    action.append(play,e('span','action-caption','聴く／歌詞'));
    button.append(img,info,action);
    return button;
  }
  const card=e('div','story-card');
  const info=e('div','card-info');
  info.append(e('span','category','オネイロス'),e('span','card-title',item.title));
  const actions=e('div','chapter-links');
  for(const [label,id] of [['上',item.upper],['下',item.lower]]) {
    const a=link(label+' ↗',oneiros+id,'chapter-link');
    a.setAttribute('aria-label',item.title+'（'+label+'）をカクヨムで読む');
    actions.append(a);
  }
  card.append(info,actions);
  return card;
};
const makeEvents = events => {
  const timeline=e('ol','events');
  for(const event of events){
    const li=e('li','event');
    li.append(e('h4','stage',event.stage));
    const cards=e('div','event-cards');
    event.items.forEach(item=>cards.append(makeCard(item)));
    li.append(cards); timeline.append(li);
  }
  return timeline;
};
const root=document.querySelector('#timeline');
parts.forEach((part,i)=>{
  const section=e('section','part');
  section.id='part-'+(i+1);
  const aside=e('div','part-aside');
  if(part.cover){
    const img=e('img','cover'); img.src=part.cover; img.alt=part.number+' '+part.title+'の表紙'; img.loading='lazy';
    aside.append(img);
  } else {
    const placeholder=e('div','cover placeholder','NOW PRINTING');
    placeholder.setAttribute('aria-label','表紙制作中'); aside.append(placeholder);
  }
  const title=e('h3','part-title');
  title.append(e('span','part-number',part.number),e('span','part-name',part.title));
  aside.append(title,link('カクヨムで読む ↗',part.url,'part-link'));
  section.append(aside,makeEvents(part.events)); root.append(section);
});
const commonSection=e('section','common');
const commonHeading=e('h3','','どの部でも、本編を読んだ方へ');
const commonList=e('div','common-list'); common.forEach(item=>commonList.append(makeCard(item)));
commonSection.append(commonHeading,commonList); root.append(commonSection);

const dialog=document.querySelector('#music-dialog');
const player=document.querySelector('#player');
const scroll=document.querySelector('.lyrics-scroll');
const lyrics=document.querySelector('#lyrics');
const jacket=document.querySelector('#song-jacket');
const error=document.querySelector('#audio-error');
let opener=null;
function openTrack(id, button){
  const track=window.TRACKS[id];
  opener=button;
  document.querySelector('#song-title').textContent=track.title;
  document.querySelector('#song-type').textContent=track.type;
  jacket.src=track.jacket;
  error.hidden=true;
  lyrics.replaceChildren();
  const bilingual=track.language==='en';
  lyrics.className=bilingual?'bilingual':'';
  document.querySelector('#translation-label').textContent=track.lyrics.some(x=>x.translation)?(bilingual?'／日本語対訳':'／外国語部分の訳'):'';
  for(const stanza of track.lyrics){
    const group=e('div','stanza');
    const original=e('p','original',stanza.original);
    original.lang=track.language; group.append(original);
    if(stanza.translation) group.append(e('p','translation',stanza.translation));
    lyrics.append(group);
  }
  player.src=track.audio;
  dialog.showModal();
  document.body.classList.add('modal-open');
  scroll.scrollTop=0;
}
root.addEventListener('click',event=>{
  const button=event.target.closest('button[data-track]');
  if(button)openTrack(button.dataset.track,button);
});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{ if(event.target===dialog) dialog.close(); });
dialog.addEventListener('close',()=>{
  player.pause(); player.removeAttribute('src'); player.load();
  document.body.classList.remove('modal-open');
  opener?.focus({preventScroll:true}); opener=null;
});
player.addEventListener('error',()=>{ if(dialog.open&&player.hasAttribute('src')) error.hidden=false; });

/* Reader reviews - progressive enhancement */
(() => {
  const section = document.getElementById('reader-words');
  if (!section) return;
  const viewport = section.querySelector('.review-viewport');
  const source = viewport.querySelector('.review-list');
  const quotes = Array.from(source.children);
  const controls = section.querySelector('.review-controls');
  const dots = controls.querySelector('.review-dots');
  const prev = controls.querySelector('.review-prev');
  const next = controls.querySelector('.review-next');
  const toggle = controls.querySelector('.review-toggle');
  const small = window.matchMedia('(max-width:680px)');
  const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');
  let pages = [], page = 0, size = 0, timer = null;
  let playing = !reduced.matches, inView = false, hovered = false;

  function stopTimer() { clearTimeout(timer); timer = null; }
  function schedule() {
    stopTimer();
    if (playing && inView && !hovered && !document.hidden && pages.length > 1) {
      timer = setTimeout(() => show(page + 1), 9000);
    }
  }
  function updateToggle() {
    toggle.textContent = playing ? 'Ⅱ' : '▶';
    toggle.setAttribute('aria-label', playing ? '自動切り替えを停止' : '自動切り替えを再生');
    viewport.setAttribute('aria-live', playing ? 'off' : 'polite');
  }
  function show(index) {
    page = ((index % pages.length) + pages.length) % pages.length;
    pages.forEach((group, i) => {
      group.classList.toggle('is-active', i === page);
      group.setAttribute('aria-hidden', String(i !== page));
    });
    Array.from(dots.children).forEach((dot, i) => {
      if (i === page) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    schedule();
  }
  function render() {
    const oldFirst = page * size;
    size = small.matches ? 2 : 3;
    pages = [];
    dots.replaceChildren();
    for (let i = 0; i < quotes.length; i += size) {
      const group = document.createElement('div');
      group.className = 'review-group';
      group.setAttribute('aria-hidden', 'true');
      for (let j = 0; j < size; j++) group.append(quotes[(i + j) % quotes.length].cloneNode(true));
      pages.push(group);
      const dot = document.createElement('button');
      dot.className = 'review-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', 'レビュー ' + pages.length + ' ページ目');
      const index = pages.length - 1;
      dot.addEventListener('click', () => { playing = false; updateToggle(); show(index); });
      dots.append(dot);
    }
    viewport.replaceChildren(...pages);
    viewport.classList.add('is-enhanced');
    show(Math.min(Math.floor(oldFirst / size), pages.length - 1));
  }
  prev.addEventListener('click', () => { playing = false; updateToggle(); show(page - 1); });
  next.addEventListener('click', () => { playing = false; updateToggle(); show(page + 1); });
  toggle.addEventListener('click', () => { playing = !playing; updateToggle(); schedule(); });
  section.addEventListener('focusin', e => {
    if (controls.contains(e.target) && e.target !== toggle) { playing = false; updateToggle(); stopTimer(); }
  });
  section.addEventListener('mouseenter', () => { hovered = true; stopTimer(); });
  section.addEventListener('mouseleave', () => { hovered = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  small.addEventListener('change', render);
  reduced.addEventListener('change', e => { if (e.matches) { playing = false; updateToggle(); stopTimer(); } });
  render();
  updateToggle();
  controls.hidden = false;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      schedule();
    }, {threshold: 0.15});
    observer.observe(viewport);
  } else { inView = true; schedule(); }
})();
