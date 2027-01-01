'use strict';
// Semua musik dan efek suara disintesis dengan Web Audio API (tanpa file audio).
const Snd=(()=>{
  let ac,M,MU,FX,step=0,next=0,cfg={master:100,music:100,sfx:100};
  const v=k=>Math.min(200,Math.max(0,+cfg[k]||0))/100;
  const hz=n=>440*2**((n-69)/12);
  function update(c){if(c)cfg=c;if(!ac)return;const t=ac.currentTime;
    M.gain.setTargetAtTime(v('master'),t,.03);MU.gain.setTargetAtTime(v('music')*.3,t,.03);FX.gain.setTargetAtTime(v('sfx'),t,.03)}
  function start(){
    try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();
      const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
      M=ac.createGain();MU=ac.createGain();FX=ac.createGain();MU.connect(M);FX.connect(M);M.connect(comp);
      update();setInterval(schedule,30)}
    if(ac.state==='suspended'&&!document.hidden)ac.resume()}catch{ac=null}}
  function note(bus,n,at,len,g,type='sine',slide){
    const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz(n),at);
    if(slide)o.frequency.exponentialRampToValueAtTime(hz(slide),at+len);
    a.gain.setValueAtTime(.0001,at);a.gain.exponentialRampToValueAtTime(g,at+.008);a.gain.exponentialRampToValueAtTime(.0001,at+len);
    o.connect(a).connect(bus);o.start(at);o.stop(at+len+.02)}
  // Musik santai: 4 bar (C - Am - F - G), tempo pelan, tanpa perkusi; 0 = diam.
  const LEAD=[76,0,0,79,0,0,0,0, 72,0,0,76,0,0,0,0, 77,0,0,81,0,0,0,0, 74,0,0,79,0,0,0,0];
  const ROOT=[48,45,41,43];
  // Nada lembut: muncul dan hilang perlahan supaya tidak menghentak.
  function soft(n,at,len,g){
    const o=ac.createOscillator(),a=ac.createGain();o.type='sine';o.frequency.setValueAtTime(hz(n),at);
    a.gain.setValueAtTime(.0001,at);a.gain.linearRampToValueAtTime(g,at+len*.3);a.gain.exponentialRampToValueAtTime(.0001,at+len);
    o.connect(a).connect(MU);o.start(at);o.stop(at+len+.02)}
  function schedule(){
    if(!ac||ac.state!=='running')return;
    if(next<ac.currentTime)next=ac.currentTime+.05;
    while(next<ac.currentTime+.15){
      const i=step%32,r=ROOT[i>>3];
      if(v('music')&&v('master')){
        if(LEAD[i])soft(LEAD[i],next,1.4,.12);
        if(i%8===0){soft(r,next,3.6,.2);soft(r+7,next,3.6,.08)}}
      next+=.45;step++}
  }
  // [nada MIDI, jeda, durasi, gelombang, nada akhir]
  const FXS={
    click:[[76,0,.06]],nav:[[69,0,.06],[76,.05,.08]],back:[[76,0,.06],[69,.05,.08]],
    type:[[84,0,.035]],del:[[64,0,.05,'sine',57]],
    hint:[[79,0,.1,'triangle'],[83,.08,.1,'triangle'],[86,.16,.1,'triangle'],[91,.24,.25,'triangle']],
    pause:[[72,0,.12],[67,.11,.12],[60,.22,.2]],resume:[[60,0,.1],[67,.09,.1],[72,.18,.2]],
    good:[[76,0,.09],[83,.08,.2]],bad:[[52,0,.22,'triangle',45]],error:[[55,0,.1],[55,.14,.14]],
    pop:[[60,0,.14,'triangle',79]],toast:[[88,0,.08,'triangle']],splash:[[50,0,.3,'triangle',74]],
    star:[[91,0,.18,'triangle',96]],
    win:[[72,0,.14],[76,.13,.14],[79,.26,.14],[84,.39,.28],[79,.66,.12],[84,.8,.7],[76,.8,.7,'triangle'],[48,.8,.7,'triangle']],
    lose:[[67,0,.28,'triangle'],[66,.3,.28,'triangle'],[65,.6,.28,'triangle'],[64,.9,.8,'triangle',59]]};
  function play(name){
    start();if(!ac||document.hidden)return;
    const t=ac.currentTime+.01;
    if(name==='win'||name==='lose'){MU.gain.setTargetAtTime(.04,t,.05);MU.gain.setTargetAtTime(v('music')*.3,t+1.8,.3)}
    for(const[n,d,l,w='sine',s]of FXS[name]||FXS.click)note(FX,n,t+d,l,w==='triangle'?.18:.14,w,s)}
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
  return{start,play,update}
})();
