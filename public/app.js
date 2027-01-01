'use strict';
const DICT={"en": {"Teka-teki silang bahasa Indonesia. Pilih level, isi kotak, kejar skor. Ada timer dan hint.": "A crossword puzzle. Pick a level, fill the grid, chase a high score. With timer and hints.", "Play": "Play", "Settings": "Settings", "Credits": "Credits", "← Menu": "← Menu", "Pilih kesulitan": "Choose difficulty", "Durasi": "Duration", " menit": " minutes", "Mulai": "Start", "Server bermasalah": "Server problem", "Server tidak terjangkau": "Cannot reach server", "Cek koneksi internet, lalu tekan Mulai lagi.": "Check your connection, then press Start again.", "✕ Keluar": "✕ Quit", "❚❚ Jeda": "❚❚ Pause", "Ganti arah": "Switch direction", "Submit": "Submit", "Vertikal": "Down", "Horizontal": "Across", "Kata sudah penuh. Kosongkan satu huruf dulu.": "Word is full. Clear a letter first.", "Satu huruf dibuka (-2 poin)": "One letter revealed (-2 points)", "Hint gagal, cek koneksi": "Hint failed, check connection", "Permainan dijeda": "Game paused", "Waktu berhenti dulu.": "The clock is stopped.", "Lanjutkan": "Resume", "Keluar dari game?": "Quit the game?", "Progres ronde ini akan hilang.": "This round's progress will be lost.", "Lanjut main": "Keep playing", "Ya, keluar": "Yes, quit", "Kamu keluar dari permainan": "You left the game", "Masih offline": "Still offline", "Sesi dibatalkan": "Session cancelled", "Jeda melewati 90 detik.": "Paused for over 90 seconds.", "Jawaban belum terkirim": "Answers not sent", "Cek koneksi, lalu tekan Oke untuk mencoba lagi.": "Check your connection, then press OK to retry.", "Oke": "OK", "Batal": "Cancel", "Lanjut": "Continue", "Waktu habis": "Time's up", "Selesai": "Finished", "Play Again": "Play Again", "Volume utama": "Master volume", "Musik latar": "Music", "Efek suara": "Sound effects", "Light Mode": "Light Mode", "Dark Mode": "Dark Mode", "Reset pengaturan": "Reset settings", "Statistik": "Statistics", "Riwayat": "History", "Hapus statistik": "Delete statistics", "Data hanya tersimpan di browser ini.": "Data is stored only in this browser.", "Mudah ●": "Easy ●", "Medium ●●": "Medium ●●", "Sulit ●●●": "Hard ●●●", "cap_easy": "Everyday words: animals, fruit and objects.", "cap_medium": "Name the capitals of well-known countries.", "cap_hard": "Capitals that are less often heard of."}, "ms": {"Teka-teki silang bahasa Indonesia. Pilih level, isi kotak, kejar skor. Ada timer dan hint.": "Teka silang kata. Pilih tahap, isi petak, kejar markah. Ada pemasa dan petunjuk.", "Play": "Main", "Settings": "Tetapan", "Credits": "Kredit", "← Menu": "← Menu", "Pilih kesulitan": "Pilih tahap", "Durasi": "Tempoh", " menit": " minit", "Mulai": "Mula", "Server bermasalah": "Masalah pelayan", "Server tidak terjangkau": "Pelayan tidak dapat dicapai", "Cek koneksi internet, lalu tekan Mulai lagi.": "Semak sambungan internet, kemudian tekan Mula lagi.", "✕ Keluar": "✕ Keluar", "❚❚ Jeda": "❚❚ Jeda", "Ganti arah": "Tukar arah", "Submit": "Hantar", "Vertikal": "Menegak", "Horizontal": "Melintang", "Kata sudah penuh. Kosongkan satu huruf dulu.": "Perkataan sudah penuh. Kosongkan satu huruf dahulu.", "Satu huruf dibuka (-2 poin)": "Satu huruf didedahkan (-2 mata)", "Hint gagal, cek koneksi": "Petunjuk gagal, semak sambungan", "Permainan dijeda": "Permainan dijeda", "Waktu berhenti dulu.": "Masa dihentikan.", "Lanjutkan": "Sambung", "Keluar dari game?": "Keluar daripada permainan?", "Progres ronde ini akan hilang.": "Kemajuan pusingan ini akan hilang.", "Lanjut main": "Terus main", "Ya, keluar": "Ya, keluar", "Kamu keluar dari permainan": "Anda keluar daripada permainan", "Masih offline": "Masih luar talian", "Sesi dibatalkan": "Sesi dibatalkan", "Jeda melewati 90 detik.": "Jeda melebihi 90 saat.", "Jawaban belum terkirim": "Jawapan belum dihantar", "Cek koneksi, lalu tekan Oke untuk mencoba lagi.": "Semak sambungan, kemudian tekan OK untuk cuba lagi.", "Oke": "OK", "Batal": "Batal", "Lanjut": "Teruskan", "Waktu habis": "Masa tamat", "Selesai": "Selesai", "Play Again": "Main Lagi", "Volume utama": "Kelantangan utama", "Musik latar": "Muzik latar", "Efek suara": "Kesan bunyi", "Light Mode": "Mod Cerah", "Dark Mode": "Mod Gelap", "Reset pengaturan": "Set semula tetapan", "Statistik": "Statistik", "Riwayat": "Sejarah", "Hapus statistik": "Padam statistik", "Data hanya tersimpan di browser ini.": "Data hanya disimpan dalam pelayar ini.", "Mudah ●": "Mudah ●", "Medium ●●": "Sederhana ●●", "Sulit ●●●": "Sukar ●●●", "cap_easy": "Perkataan harian: haiwan, buah dan benda.", "cap_medium": "Teka ibu negara bagi negara terkenal.", "cap_hard": "Ibu negara yang jarang didengar."}};
const $=s=>document.querySelector(s),app=$('#app'),K=k=>'tebak-kata:'+k+':v1';
function syncViewport(){const v=window.visualViewport,h=v?v.height*v.scale:innerHeight,r=document.documentElement;
  r.style.setProperty('--visible-height',Math.round(h)+'px');
}
const later=()=>{syncViewport();setTimeout(syncViewport,250)};
syncViewport();addEventListener('resize',later,{passive:true});addEventListener('orientationchange',later);
window.visualViewport?.addEventListener('resize',syncViewport);
const load=(k,d)=>{try{return JSON.parse(localStorage[K(k)])??d}catch{return d}};
const save=(k,v)=>{try{localStorage[K(k)]=JSON.stringify(v)}catch{}};
const cfg={master:100,sfx:100,music:100,theme:'light',lang:'id'},set={...cfg,...load('settings',{})};
const t=s=>DICT[set.lang]?.[s]??s,L=(id,en,ms)=>({id,en,ms})[set.lang]||id;
document.documentElement.lang=set.lang;
let S=null,state='menu',diff='easy',dur=5;
const LV={easy:['Mudah ●','Hewan, buah, benda, profesi'],medium:['Medium ●●','Tokoh, ibu kota, geografi'],hard:['Sulit ●●●','Sains, sejarah, budaya']};
const playSfx=n=>Snd.play(n);
Snd.update(set);
addEventListener('pointerdown',Snd.start,{passive:true});addEventListener('keydown',Snd.start);
let dlg,busy;
const calm=()=>false, // animasi selalu aktif, pengaturan reduce motion perangkat diabaikan
  el=(t,c,h='')=>Object.assign(document.createElement(t),{className:c,innerHTML:h});
function paint(fn,color,drip){if(calm())return fn();busy=true;const o=el('div','ink'),C=['#ff3e9a','#ffd23f','#c8f135','#5b2bd9','#17c3e6'];
  for(let i=0;i<40;i++){const b=el('i','');b.style.cssText=`left:${(i%5)*25+Math.random()*10-5}%;top:${(i/5|0)*14+Math.random()*6-3}%;background:${color||C[i%5]};--x:${drip?0:(Math.random()-.5)*80}vw;--y:${drip?-110:90}vh;animation-delay:${Math.random()*.2}s`;o.append(b)}
  document.body.append(o);playSfx('splash');setTimeout(fn,550);setTimeout(()=>{o.remove();busy=false},1150)}
function swipe(n){let x=null;
  n.onpointerdown=e=>{x=e.clientX;n.setPointerCapture(e.pointerId);clearTimeout(n._timer)};
  n.onpointermove=e=>{if(x===null)return;const d=e.clientX-x;n.style.translate=d+'px';n.style.opacity=Math.max(.2,1-Math.abs(d)/250)};
  n.onpointerup=n.onpointercancel=e=>{if(x===null)return;const d=e.clientX-x;x=null;
    if(Math.abs(d)>70){n.style.transition='translate .2s,opacity .2s';n.style.translate=(d>0?'110vw':'-110vw');n.style.opacity=0;setTimeout(()=>n.remove(),200)}
    else{n.style.translate='';n.style.opacity='';n._timer=setTimeout(()=>n.remove(),2000)}}}
function toast(msg,type='ok'){
  const host=$('#toasts'),key=type+'|'+String(msg),existing=[...host.children].find(t=>t.dataset.key===key);
  if(existing){
    existing.dataset.count=String((+existing.dataset.count||1)+1);
    existing.querySelector('.toast-message').textContent=`${msg} (${existing.dataset.count}x)`;
    clearTimeout(existing._timer);
    existing.classList.remove('toast-replay');void existing.offsetWidth;existing.classList.add('toast-replay');
    const bar=existing.querySelector('i');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';
    existing._timer=setTimeout(()=>existing.remove(),3000);return;
  }
  playSfx(type==='ok'?'toast':'error');
  while(host.children.length>=3)host.firstElementChild.remove();
  const t=el('div','toast '+type,'<span class="toast-icon"></span><span class="toast-message"></span><i></i>');
  t.dataset.key=key;t.dataset.count='1';
  t.querySelector('.toast-icon').textContent=type==='ok'?'✓':'!';
  t.querySelector('.toast-message').textContent=String(msg);
  host.append(t);swipe(t);t._timer=setTimeout(()=>t.remove(),3000);
}
function shut(){dlg?.remove();dlg=null}
function modal(title,text,acts,{icon='!',input}={}){
  shut();playSfx('pop');
  dlg=el('div','modal-overlay',`<section class="modal-card" role="alertdialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="cd"><span class="modal-icon" aria-hidden="true">${icon}</span><h2 id="modal-title">${title}</h2><p id="cd">${text}</p>${input?`<input class="modal-input" aria-label="${input}" placeholder="${input}" autocomplete="off">`:''}<div class="modal-actions">${acts.map((a,i)=>`<button class="${i?'':'p'}">${a[0]}</button>`).join('')}</div></section>`);
  document.body.append(dlg);
  const bs=[...dlg.querySelectorAll('button')],field=dlg.querySelector('input');
  bs.forEach((b,i)=>b.onclick=()=>acts[i][1](field?.value));
  dlg.onkeydown=e=>{if(e.key==='Enter'&&e.target===field)bs.at(-1).click();
    if(e.key==='Escape'&&(state!=='paused-protected'))bs[0].click();
    if(e.key==='Tab'){const f=[...dlg.querySelectorAll('input,button')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
  (field||bs[0]).focus();
}
const uiAlert=(judul,m,done,icon)=>modal(judul,m,[[t('Oke'),()=>{shut();done?.()}]],{icon});
const uiConfirm=(judul,m,yes,label,icon)=>modal(judul,m,[[t('Batal'),shut],[label,()=>{shut();yes()}]],{icon});
const uiPrompt=(judul,m,ph,done,icon)=>modal(judul,m,[[t('Batal'),shut],[t('Lanjut'),v=>done((v||'').trim())]],{icon,input:ph});
addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.key)return;Snd.start();b.dataset.s!=='none'&&playSfx(b.dataset.s||'click');if(calm())return;b.animate([{transform:'scale(1)'},{transform:'scale(.92)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:260,easing:'cubic-bezier(.2,1.5,.5,1)'})},true);
function page(st,html,acts={}){shut();state=st;document.body.className=st==='playing'?'play':st;app.innerHTML=html;
  app.classList.remove('page-enter');if(!calm()){void app.offsetWidth;app.classList.add('page-enter')}
  app.onclick=e=>{const b=e.target.closest('button[data-a]');if(!b||busy)return;const[a,v]=b.dataset.a.split(':');
    /^(play|set|cred|menu|go|again|l)$/.test(a)?paint(()=>acts[a]?.(v)):acts[a]?.(v)}}
const btn=(a,t,c='',s=/^(play|set|cred|go|again|l)\b/.test(a)?'nav':'')=>`<button data-a="${a}" data-s="${s}" class="${c}">${t}</button>`;
const back=()=>btn('menu',t('← Menu'),'nav-back','back');
function menu(){page('menu',`<img class="logo" src="icon.svg" alt=""><h1>Tebak Kata</h1><p>${t("Teka-teki silang bahasa Indonesia. Pilih level, isi kotak, kejar skor. Ada timer dan hint.")}</p>${btn('play',t('Play'),'big p')}${btn('set',t('Settings'),'big')}${btn('cred',t('Credits'),'big')}`,{play:levels,set:settings,cred:credits})}
const INFO={easy:'Kata sehari-hari dengan petunjuk yang gampang ditebak. Cocok untuk pemanasan.',medium:'Butuh wawasan lebih luas tentang tokoh, negara, dan alam Indonesia maupun dunia.',hard:'Istilah ilmiah dan sejarah untuk pemain yang suka tantangan.'};
function levels(){page('difficulty-selection',`<div class="page-head">${back()}<h2>${t("Pilih kesulitan")}</h2></div>`+Object.entries(LV).map(([k,v])=>btn('l:'+k,`<b>${t(v[0])}</b><small>${L('Rekomendasi usia','Recommended age','Umur disyorkan')}: ${{easy:7,medium:12,hard:16}[k]}+</small><span>${set.lang==='id'?INFO[k]:t('cap_'+k)}</span>${set.lang==='id'?`<small>Tema: ${v[1]}</small>`:''}`,'card '+k,'nav')).join(''),{menu,l:k=>{diff=k;dur=5;durations()}})}
function durations(){page('duration-selection',`<div class="page-head">${back()}<h2>${t("Durasi")}</h2></div>`+[5,10,15].map(m=>btn('d:'+m,(m===dur?'✓ ':'')+m+t(' menit'),m===dur?'p':'')).join('')+btn('go',t('Mulai'),'big p'),{menu,d:m=>{dur=+m;durations()},go:start})}
const isLocal=()=>S?.tk?.startsWith('L:');
async function api(p,body){
  if(body.token?.startsWith('L:'))return local(p,body);
  try{const r=await fetch('/api/'+p,{method:'POST',body:JSON.stringify(body),keepalive:true,signal:AbortSignal.timeout(7000)});if(!r.ok)throw{status:r.status};return await r.json()}
  catch(e){if(p!=='session'||e.status)throw e;return local(p,body)}}
// Permintaan sesi dikirim berurutan supaya token terbaru tidak tertimpa yang lama.
let queue=Promise.resolve();
function call(p,g,body={}){const run=async()=>{const r=await api(p,{...body,token:g.tk});if(r.token){g.tk=r.token;if(S===g)save('active-session',g)}return r};
  const next=queue.then(run,run);queue=next.catch(()=>{});return next}
const gone=e=>e.status===404||e.status===410;
let starting=false;
async function start(){
  if(starting)return;starting=true;
  try{const res=await api('session',{diff,dur,lang:set.lang,seen:load('seen',[])}),words=res.words;
    const st=load('stats',{started:0,done:0,cancelled:0,best:0});st.started++;save('stats',st);
    save('seen',[...new Set([...res.ids,...load('seen',[])])].slice(0,400));
    S={id:res.id,tk:res.token,diff,total:dur*6e4,end:Date.now()+res.left,words,letters:{},hints:0,d:words[0].d,cur:cells(words[0])[0]};game()
  }catch(e){e.status?uiAlert(t('Server bermasalah'),L('Server membalas kode ','Server returned code ','Pelayan membalas kod ')+e.status):uiAlert(t('Server tidak terjangkau'),t('Cek koneksi internet, lalu tekan Mulai lagi.'))}finally{starting=false}}
const sol=()=>Object.fromEntries(S.words.flatMap(w=>cells(w).map((k,i)=>[k,w.answer[i]])));
const word=()=>S.words.find(w=>w.d===S.d&&cells(w).includes(S.cur))||S.words.find(w=>cells(w).includes(S.cur));
function game(){
  const keys=Object.keys(sol()),xy=keys.map(k=>k.split(',').map(Number)),n=Math.max(...xy.map(p=>p[0]))+1;
  page('playing',`<header>${btn('quit',t('✕ Keluar'),'','back')}<b id="t"></b>${btn('pause',t('❚❚ Jeda'),'','none')}</header><h2>TTS · ${t(LV[S.diff][0])}</h2><div class="wrap"><div class="grid">`+
  keys.map((k,i)=>{const[x,y]=xy[i],w=S.words.find(w=>w.x===x&&w.y===y);return`<div class="c" data-k="${k}"><small>${w?w.n:''}</small><input maxlength="2" inputmode="none" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" aria-label="Baris ${y+1} kolom ${x+1}"></div>`}).join('')+
  `</div></div><p id="info" aria-live="polite"></p><progress max="${keys.length}"></progress><p id="now"></p><div class="acts">${btn('dir',t('Ganti arah'))}${btn('hint','Hint (-2)','','none')}${btn('sub',t('Submit'),'p','nav')}</div><div class="clues">`+
  [0,1].map(d=>`<h3>${d?t('Vertikal'):t('Horizontal')}</h3>`+S.words.map((w,i)=>w.d===d?btn('q:'+i,`${w.n}. ${w.clue} (${w.answer.length})`,'big'):'').join('')).join('')+'</div><div class="kbd">'+
  ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM⌫'].map(r=>'<div>'+[...r].map(c=>`<button type="button" data-key="${c}" data-s="none" aria-label="${c==='⌫'?'Hapus':c}">${c}</button>`).join('')+'</div>').join('')+'</div>',
  {quit,pause:()=>pause(false),dir:()=>{S.d^=1;focus(S.cur)},hint,sub:()=>finish(false),q:i=>{const w=S.words[i];S.d=w.d;focus(cells(w)[0])}});
  const grid=$('.grid');grid.style.setProperty('--n',n);
  grid.querySelectorAll('.c').forEach((c,i)=>{c.style.gridArea=`${xy[i][1]+1}/${xy[i][0]+1}`;const el=c.querySelector('input'),k=c.dataset.k;
    el.value=S.letters[k]||'';
    el.onfocus=()=>{S.cur=k;S.d=word().d;mark()};
    el.onpointerdown=()=>{if(S.cur===k&&document.activeElement===el){S.d^=1;S.d=word().d;mark()}};
    el.oninput=e=>{if(e.isComposing)return;const ch=norm(el.value).slice(-1);S.cur=k;ch?put(ch):erase()};
    el.onkeydown=e=>{const a={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];
      if(a){e.preventDefault();S.d=a[0]?0:1;const[x,y]=k.split(',').map(Number);focus((x+a[0])+','+(y+a[1]))}
      if(e.key==='Backspace'&&!el.value){e.preventDefault();erase()}}});
  $('.kbd').querySelectorAll('button').forEach(b=>{const press=()=>b.dataset.key==='⌫'?erase():put(b.dataset.key);
    b.onpointerdown=e=>{e.preventDefault();Snd.start();press()};b.onclick=e=>{if(!e.detail)press()}});
  const wr=$('.wrap'),rows=Math.max(...xy.map(p=>p[1]))+1,fit=()=>grid.style.setProperty('--s',Math.max(24,Math.min(innerWidth>=900?64:52,Math.floor((wr.clientWidth-8-3*(n-1))/n),Math.floor((wr.clientHeight-8-3*(rows-1))/rows)))+'px');
  new ResizeObserver(fit).observe(wr);fit();
  mark()}
function write(ch){S.letters[S.cur]=ch;$(`[data-k="${S.cur}"] input`).value=ch}
function put(ch){if(state!=='playing')return;write(ch);playSfx('type');const k=S.cur;step(1);if(S.cur===k)focus(k);mark()}
function erase(){if(state!=='playing')return;if(!S.letters[S.cur])step(-1);write('');playSfx('del');focus(S.cur)}
function focus(k){const el=$(`[data-k="${k}"] input`);if(el){el.focus({preventScroll:true});el.select();el.scrollIntoView({block:'nearest',inline:'nearest'});S.cur=k;S.d=word().d;mark()}}
function step(n){const c=cells(word()),k=c[c.indexOf(S.cur)+n];if(k)focus(k)}
function mark(){const w=word(),c=cells(w);document.querySelectorAll('.c').forEach(e=>e.classList.toggle('w',c.includes(e.dataset.k)));
  const all=Object.keys(sol()),f=all.filter(k=>S.letters[k]).length;
  $('#info').textContent=L(`${f}/${all.length} kotak terisi, ${all.length-f} kosong`,`${f}/${all.length} cells filled, ${all.length-f} empty`,`${f}/${all.length} petak diisi, ${all.length-f} kosong`);$('progress').value=f;$('[data-a=sub]').hidden=f<all.length;
  $('#now').textContent=`${w.n} ${w.d?t('Vertikal'):t('Horizontal')}: ${w.clue}`;tick();save('active-session',S)}
let hinting=false;
async function hint(){const w=word(),g=S;if(cells(w).every(k=>S.letters[k]))return toast(t('Kata sudah penuh. Kosongkan satu huruf dulu.'),'error');
  if(hinting)return;hinting=true;
  try{const h=await call('hint',g,{i:g.words.indexOf(w),letters:g.letters});
    if(h.key&&S===g&&state==='playing'){S.hints++;playSfx('hint');S.letters[h.key]=h.ch;$(`[data-k="${h.key}"] input`).value=h.ch;mark();toast(t('Satu huruf dibuka (-2 poin)'))}
  }catch{toast(t('Hint gagal, cek koneksi'),'error')}finally{hinting=false}}
function tick(){if(state!=='playing')return;const left=S.end-Date.now();if(left<=0)return finish(true);const s=Math.ceil(left/1e3);$('#t').textContent=`${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}
function freeze(){if(state==='playing')S.left=S.end-Date.now()}
function pause(guard){if(!S||(state!=='playing'&&!(guard&&state==='paused-manual')))return;
  freeze();if(guard)S.at??=Date.now();call('act',S,{a:guard?'away':'pause'}).catch(()=>{});state=guard?'paused-protected':'paused-manual';save('active-session',S);playSfx('pause');
  modal(t('Permainan dijeda'),t('Waktu berhenti dulu.'),[[t('Lanjutkan'),resume],[t('✕ Keluar'),confirmQuit]],{icon:'❚❚'});countdown()}
function quit(){if(state!=='playing')return;freeze();state='paused-manual';call('act',S,{a:'pause'}).catch(()=>{});save('active-session',S);confirmQuit()}
function confirmQuit(){modal(t('Keluar dari game?'),t('Progres ronde ini akan hilang.'),[[t('Lanjut main'),resume],[t('Ya, keluar'),()=>{record({id:S.id,status:'cancelled',diff:S.diff,date:Date.now()});end();shut();paint(()=>{menu();toast(t('Kamu keluar dari permainan'))})}]],{icon:'✕'})}
function countdown(){if(state!=='paused-protected'||!dlg)return;const s=Math.ceil((S.at+9e4-Date.now())/1e3);if(s<=0)return cancel();const c=dlg.querySelector('#cd');if(c)c.textContent=L(`Lanjutkan dalam ${s} detik atau sesi dibatalkan.`,`Resume within ${s} seconds or the session is cancelled.`,`Sambung dalam ${s} saat atau sesi dibatalkan.`)}
let resuming=false;
async function resume(){if(resuming||!S)return;if(state==='paused-protected'&&Date.now()-S.at>9e4)return cancel();
  resuming=true;const g=S;
  try{const{left}=await call('act',g,{a:'resume'});if(S!==g)return;S.end=Date.now()+left;delete S.at;delete S.left;state='playing';shut();playSfx('resume');mark()}
  catch(e){if(S!==g)return;gone(e)?cancel():toast(t('Masih offline'),'error')}finally{resuming=false}}
function record(r){const h=load('history',[]);if(h.some(x=>x.id===r.id))return;save('history',[r,...h].slice(0,100));const st=load('stats',{started:1,done:0,cancelled:0,best:0});
  if(r.status==='cancelled')st.cancelled++;else{st.done++;st.best=Math.max(st.best,r.final);st.sum=(st.sum||0)+r.final}save('stats',st)}
function end(){try{localStorage.removeItem(K('active-session'))}catch{}S=null}
function cancel(){record({id:S.id,status:'cancelled',diff:S.diff,date:Date.now()});end();page('cancelled',`<div class="page-head">${back()}<h2>${t("Sesi dibatalkan")}</h2></div><p>${t("Jeda melewati 90 detik.")}</p>`,{menu});uiAlert(t('Sesi dibatalkan'),L('Jeda melewati 90 detik. Mulai ronde baru, ya!','Paused for over 90 seconds. Start a new round!','Jeda melebihi 90 saat. Mulakan pusingan baru!'),null,'')}
const stars=n=>n>=90?3:n>=70?2:n>=40?1:0;
async function finish(){if(state!=='playing')return;state='submitting';const g=S;let res;
  try{res=await call('submit',g,{letters:g.letters})}
  catch(e){if(gone(e))return cancel();return uiAlert(t('Jawaban belum terkirim'),t('Cek koneksi, lalu tekan Oke untuk mencoba lagi.'),()=>{state='playing';finish()})}
  const{ok,r,used,timeout}=res,rows=res.rows.map(x=>({w:x,mine:x.mine})),again=g.diff;
  state='result';
  record({id:S.id,status:timeout?'timed-out':'completed',diff:again,date:Date.now(),final:r.final,correct:ok,wrong:rows.length-ok,hints:S.hints,used});end();
  page('result',`<div class="page-head">${back()}<h2>${r.final>=90?L('Luar biasa!','Amazing!','Hebat!'):r.final>=70?L('Bagus!','Great!','Bagus!'):r.final>=40?L('Lumayan!','Not bad!','Boleh tahan!'):L('Terus berlatih!','Keep practising!','Teruskan berlatih!')}</h2></div><div class="stars" aria-label="${stars(r.final)} dari 3 bintang">${[0,1,2].map(i=>`<span class="${i<stars(r.final)?'on':''}">★</span>`).join('')}</div><h1 id="score">${r.final}</h1><p>${timeout?t('Waktu habis'):t('Selesai')} · ${L('Akurasi','Accuracy','Ketepatan')} ${r.acc.toFixed(0)}% · ${L('Benar','Correct','Betul')} ${ok}, ${L('salah','wrong','salah')} ${rows.length-ok} · ${L('Waktu','Time','Masa')} ${used} ${L('detik','seconds','saat')}</p><p>${L('Akurasi','Accuracy','Ketepatan')} ${(r.acc*.95).toFixed(1)} + ${L('kecepatan','speed','kelajuan')} ${(r.speed*.05).toFixed(1)} − ${L('hint','hints','petunjuk')} ${r.hints*2}</p><ul>`+
  rows.map(x=>{const benar=x.mine===x.w.answer,h=x.w.help||[],huruf=[...x.w.answer].map((c,j)=>h.includes(j)?`<mark>${c}</mark>`:c).join('');
    return`<li class="${benar?'ok':'no'}${h.length?' help':''}">${benar?'✓':'✗'} ${huruf} (${L('jawabanmu','yours','jawapan anda')}: ${x.mine})<small>${h.length?L(`Dibantu hint: ${h.length} huruf`,`Helped by hint: ${h.length} letter(s)`,`Dibantu petunjuk: ${h.length} huruf`):benar?L('Jawaban sendiri','Solved on your own','Jawapan sendiri'):''}</small></li>`}).join('')+`</ul>${btn('again',t('Play Again'),'p')}`,{menu,again:()=>{diff=again;durations()}});
  app.querySelectorAll('li').forEach((li,i)=>{li.style.animationDelay=i*.18+'s';setTimeout(()=>state==='result'&&li.isConnected&&playSfx(li.classList.contains('ok')?'good':'bad'),i*180)});
  result(r.final,rows.length*180+200)}
function result(n,wait){
  const h=$('#score'),card=app.firstElementChild,alive=()=>h.isConnected;
  app.classList.add(n>=70?'won':n<40?'lost':'ok-ish');
  if(!calm()){const t0=performance.now(),run=t=>{const p=Math.min(1,(t-t0)/900);h.textContent=Math.round(n*p);if(p<1&&alive())requestAnimationFrame(run)};h.textContent=0;requestAnimationFrame(run)}
  app.querySelectorAll('.stars .on').forEach((e,i)=>{e.style.animationDelay=.4+i*.35+'s';setTimeout(()=>alive()&&playSfx('star'),400+i*350)});
  setTimeout(()=>{if(!alive())return;playSfx(n>=70?'win':'lose');if(n>=70){confetti(n>=90?110:60);if(n>=90)setTimeout(()=>alive()&&confetti(70),900)}},Math.max(wait,1500))}
function confetti(n){if(calm())return;const C=['#ff3e9a','#ffd23f','#c8f135','#5b2bd9','#17c3e6','#fff'];
  for(let i=0;i<n;i++){const e=el('i','conf '+['','dot','strip'][i%3]),left=i%2;
    e.style.background=C[i%6];e.style.left=left?'0':'100%';document.body.append(e);
    const x=(left?1:-1)*(10+Math.random()*80),y=-(30+Math.random()*60);
    e.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${x*.8}vw,${y}vh) rotate(400deg)`,offset:.35},{transform:`translate(${x}vw,20vh) rotate(1100deg)`,opacity:0}],{duration:2200+Math.random()*1400,easing:'cubic-bezier(.15,.6,.5,1)',fill:'forwards'}).onfinish=()=>e.remove()}}
function settings(){const st=load('stats',{started:0,done:0,cancelled:0,best:0});
  page('settings',`<div class="page-head">${back()}<h2>Settings</h2></div><section class="settings-volumes">`+
  ['master','music','sfx'].map(k=>`<label class="volume-control"><span class="volume-head"><span>${({master:t('Volume utama'),music:t('Musik latar'),sfx:t('Efek suara')})[k]}</span><output>${set[k]}</output></span><input type="range" min="0" max="200" step="5" value="${set[k]}" name="${k}"></label>`).join('')+
  `</section><section class="settings-section"><h3>${({id:'Bahasa',en:'Language',ms:'Bahasa'})[set.lang]}</h3>`+[['id','Indonesia'],['en','English'],['ms','Melayu']].map(([k,v])=>btn('lang:'+k,(set.lang===k?'✓ ':'')+v,set.lang===k?'p':'')).join('')+`</section><div class="settings-actions">${btn('theme',set.theme==='dark'?t('Light Mode'):t('Dark Mode'))}${btn('reset',t('Reset pengaturan'))}</div>`+
  `<section class="settings-section"><h3>${t("Statistik")}</h3><p>${L('Dimulai','Started','Dimulakan')} ${st.started}, ${L('selesai','finished','selesai')} ${st.done}, ${L('batal','cancelled','batal')} ${st.cancelled}, ${L('terbaik','best','terbaik')} ${st.best}, ${L('rata-rata','average','purata')} ${st.done?Math.round(st.sum/st.done):0}</p></section>`+
  `<section class="settings-section"><h3>${t("Riwayat")}</h3><ul class="history-list" tabindex="0">${load('history',[]).slice(0,10).map(h=>{const batal=h.status==='cancelled';return`<li class="history-item"><div><b>${t(LV[h.diff]?.[0]||'').replace(/ ●+/,'')}</b><small>${new Date(+h.date).toLocaleString({id:'id-ID',en:'en-GB',ms:'ms-MY'}[set.lang],{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}</small></div><span class="${batal?'batal':'skor'}">${batal?L('Dibatalkan','Cancelled','Dibatalkan'):L('Skor ','Score ','Markah ')+(+h.final||0)}</span></li>`}).join('')||`<li class="empty-state">${L('Belum ada. Mainkan satu ronde dulu!','Nothing yet. Play a round!','Belum ada. Main satu pusingan dahulu!')}</li>`}</ul></section>`+
  `<div class="settings-bottom">${btn('wipe',t('Hapus statistik'))}<p>${t("Data hanya tersimpan di browser ini.")}</p></div>`,
  {menu,lang:l=>{set.lang=l;document.documentElement.lang=l;save('settings',set);settings()},theme:()=>{const t=set.theme==='dark'?'light':'dark';paint(()=>{set.theme=t;apply();settings();toast(t==='dark'?L('Dark Mode aktif','Dark mode on','Mod gelap aktif'):L('Light Mode aktif','Light mode on','Mod cerah aktif'))},t==='dark'?'#24124f':'#17c3e6',true)},
  reset:()=>uiConfirm(L('Reset pengaturan?','Reset settings?','Set semula tetapan?'),L('Volume dan tema kembali ke awal.','Volume and theme return to default.','Kelantangan dan tema kembali kepada asal.'),()=>{Object.assign(set,cfg);apply();settings();toast(L('Pengaturan direset','Settings reset','Tetapan diset semula'))},'Reset','↺'),
  wipe:()=>uiPrompt('Hapus statistik?',L('Riwayat akan hilang permanen. Ketik HAPUS untuk melanjutkan.','History will be permanently deleted. Type HAPUS to continue.','Sejarah akan hilang selama-lamanya. Taip HAPUS untuk teruskan.'),'HAPUS',v=>{if(v.toUpperCase()!=='HAPUS')return toast(L('Ketik HAPUS dulu','Type HAPUS first','Taip HAPUS dahulu'),'error');shut();try{localStorage.removeItem(K('stats'));localStorage.removeItem(K('history'))}catch{}settings();toast(L('Statistik dihapus','Statistics deleted','Statistik dipadam'))},'!')});
  app.querySelectorAll('.volume-control input').forEach(i=>{i.oninput=()=>{set[i.name]=+i.value;i.closest('.volume-control').querySelector('output').value=i.value;save('settings',set);Snd.update(set)};
    i.onchange=()=>i.name!=='music'&&playSfx('good')})}
function apply(){Snd.update(set);document.documentElement.dataset.theme=set.theme;save('settings',set)}
function credits(){page('credits',`<div class="page-head">${back()}<h2>Tebak Kata</h2></div><p>© ${new Date().getFullYear()} Tebak Kata Studio. ${L('Lisensi MIT','MIT License','Lesen MIT')} (<a href="LICENSE">LICENSE</a>). ${L('Tampilan dan suara dibuat dengan kode.','Visuals and sounds are made with code.','Paparan dan bunyi dibuat dengan kod.')}</p>`,{menu})}
setInterval(()=>{tick();countdown()},250);
addEventListener('visibilitychange',()=>document.hidden&&pause(true));addEventListener('offline',()=>isLocal()||pause(true));addEventListener('pagehide',()=>pause(true));document.addEventListener('freeze',()=>pause(true));
let pinging=false;setInterval(async()=>{if(state!=='playing'||pinging)return;pinging=true;try{await call('act',S,{a:'ping'})}catch(e){gone(e)?cancel():pause(true)}finally{pinging=false}},5000);
apply();
const old=load('active-session',null);
if(old?.words&&old.tk){S=old;const guard=S.left==null||!!S.at;if(S.left==null){S.at=Date.now();S.left=Math.max(0,S.end-S.at)}
  if(S.at&&Date.now()-S.at>9e4){menu();cancel()}else{const left=S.left;S.end=Date.now()+Math.max(1000,left);game();pause(guard)}}else menu();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
