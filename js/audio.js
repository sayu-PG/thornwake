// Everything you hear is synthesised live: turbines, wind, weapons, falling timber and an adaptive score.
import {clamp} from './util.js';
export class Sound{
  constructor(){this.ok=false;this.vol={sfx:.9,music:.6};this.int=0;this.tgt=0;this.on=false}
  start(){if(this.ok){this.c.resume();return}try{const C=window.AudioContext||window.webkitAudioContext;const c=this.c=new C({latencyHint:'interactive'});this.ok=true;
    this.master=c.createDynamicsCompressor();this.master.threshold.value=-14;this.master.ratio.value=5;this.out=c.createGain();this.out.gain.value=this.muted?0:.85;this.master.connect(this.out).connect(c.destination);
    this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(this.master);this.mus.connect(this.master);this.setVol();
    const L=c.sampleRate*2,b=this.nb=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=Math.random()*2-1;
    const br=this.bb=c.createBuffer(1,L,c.sampleRate),e=br.getChannelData(0);let q=0;for(let i=0;i<L;i++){q=(q+.02*(Math.random()*2-1))/1.02;e[i]=q*3.5}
    const ir=c.createBuffer(2,c.sampleRate*2.6,c.sampleRate);for(let k=0;k<2;k++){const x=ir.getChannelData(k);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**3.2}
    this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.5;this.rev.connect(rg).connect(this.master);
    // engine: detuned saws through a tracking filter, turbine whine, air
    const g=this.eng=c.createGain();g.gain.value=0;const f=this.ef=c.createBiquadFilter();f.type='lowpass';f.Q.value=3;f.connect(g);g.connect(this.sfx);
    this.eo=[1,1.007,.5,2.01].map((r,i)=>{const o=c.createOscillator();o.type=i===3?'square':'sawtooth';const a=c.createGain();a.gain.value=[.22,.22,.34,.05][i];o.connect(a).connect(f);o.start();o._r=r;return o});
    this.wh=c.createOscillator();this.wh.type='sine';this.wg=c.createGain();this.wg.gain.value=0;this.wh.connect(this.wg).connect(this.sfx);this.wh.start();
    const w=c.createBufferSource();w.buffer=b;w.loop=true;this.wf=c.createBiquadFilter();this.wf.type='bandpass';this.wf.Q.value=.5;this.wv=c.createGain();this.wv.gain.value=0;w.connect(this.wf).connect(this.wv).connect(this.sfx);w.start();
    const r=c.createBufferSource();r.buffer=br;r.loop=true;this.rf=c.createGain();this.rf.gain.value=0;r.connect(this.rf).connect(this.sfx);r.start();
    const cw=c.createBufferSource();cw.buffer=b;cw.loop=true;cw.playbackRate.value=.8;const cf=c.createBiquadFilter();cf.type='bandpass';cf.frequency.value=950;cf.Q.value=.6;this.cg=c.createGain();this.cg.gain.value=0;const cl=c.createOscillator(),cm=c.createGain();cl.frequency.value=.43;cm.gain.value=.25;const ca=c.createGain();ca.gain.value=.75;cl.connect(cm).connect(ca.gain);cl.start();cw.connect(cf).connect(ca).connect(this.cg);this.cg.connect(this.sfx);this.cg.connect(this.rev);cw.start();
    this.next=c.currentTime+.1;this.step=0;this.timer=setInterval(()=>this.seq(),40)}catch(e){this.ok=false}}
  setVol(){if(this.ok){this.sfx.gain.value=this.vol.sfx;this.mus.gain.value=this.vol.music*.75}}
  engine(v,boost,thr,ts,fire){if(!this.ok)return;const t=this.c.currentTime,s=(a,x,k=.06)=>a.setTargetAtTime(x,t,k),f=(46+v*.95+(boost?26:0))*ts;for(const o of this.eo)s(o.frequency,f*o._r);s(this.ef.frequency,(260+v*13+(boost?1100:0)+thr*260)*ts);s(this.eng.gain,v>0?.13+(boost?.07:0):0);s(this.wh.frequency,(420+v*15+(boost?500:0))*ts);s(this.wg.gain,v>0?.007+(boost?.012:0):0);s(this.wf.frequency,300+v*14);s(this.wv.gain,v>0?clamp(v/90,0,1.3)*.11:0);s(this.rf.gain,fire||0,.2)}
  crowd(x){if(this.ok){this.roar=Math.max(0,(this.roar||0)*.985);this.cg.gain.setTargetAtTime(x*(.11+.12*this.roar),this.c.currentTime,.15)}}
  hush(){if(this.bab){try{this.bab.gain.setTargetAtTime(0,this.c.currentTime,.02)}catch{}this.bab=null}}
  // Made-up creature chatter: every syllable is a buzzing throat pushed through two moving formants. Returns the timing so the jaw can follow.
  babble(text,o={}){const V={a:[900,1650],e:[640,2500],i:[420,3000],o:[620,1150],u:[470,1000]},list=[];let t=.05,h=0;const W=text.match(/[\w']+|[!?.,]/g)||[];
    for(const w of W){if(/[!?.,]/.test(w)){if(list.length&&/[!?]/.test(w)){const l=list[list.length-1];l.up=w==='?'?1.5:1.25;l.d*=1.25;t+=.02}t+=w===','?.05:.075;continue}const loud=w.length>1&&w===w.toUpperCase()?1:0,sy=w.toLowerCase().match(/[aeiouy]+/g)||['u'];sy.slice(0,3).forEach((s,k)=>{h=(h*31+s.charCodeAt(0)+w.length*7+k)%997;const d=(.078+(h%5)*.009)*(loud?1.4:1);list.push({t,d,a:loud?1:.62+(h%4)*.1,v:s[0]==='y'?'i':s[0],p:1+((h%9)-4)*.045+(loud?.22:0)+(k?.05:0),k:h%4,loud,up:1});t+=d+.012});t+=.022}
    if(this.ok&&this.c.state==='running'){this.hush();const c=this.c,T0=c.currentTime+.02,bus=this.bab=c.createGain();bus.gain.value=o.radio?.55:1;bus.connect(this.sfx);const rg=c.createGain();rg.gain.value=o.radio?.05:.14;bus.connect(rg).connect(this.rev);
      for(const s of list){const a=T0+s.t,d=s.d,f0=330*s.p,[F1,F2]=V[s.v]||V.a,g=c.createGain(),O=c.createOscillator(),O2=c.createOscillator();O.type='sawtooth';O2.type='square';for(const[q,m]of[[O,1],[O2,.502]]){q.frequency.setValueAtTime(f0*m*.86,a);q.frequency.exponentialRampToValueAtTime(f0*m*1.12,a+d*.35);q.frequency.exponentialRampToValueAtTime(f0*m*s.up*.94,a+d)}
        const tr=c.createOscillator(),tg=c.createGain(),am=c.createGain();am.gain.value=.72;tr.frequency.value=26+s.k*9;tg.gain.value=s.k===1?.5:.22;tr.connect(tg).connect(am.gain);O.connect(am);const o2=c.createGain();o2.gain.value=.55;O2.connect(o2).connect(am);
        for(const[F,Q,G]of[[F1,5,1],[F2,8,.75],[3600,6,.18]]){const b=c.createBiquadFilter();b.type='bandpass';b.Q.value=Q;b.frequency.setValueAtTime(F*.8,a);b.frequency.linearRampToValueAtTime(F,a+d*.4);const bg=c.createGain();bg.gain.value=G*2.0;am.connect(b).connect(bg).connect(g)}
        const A0=(.30+.16*s.a);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(A0,a+.012);g.gain.setValueAtTime(A0,a+d*.6);g.gain.linearRampToValueAtTime(0,a+d);g.connect(bus);for(const q of[O,O2,tr]){q.start(a);q.stop(a+d+.02)}
        if(s.k!==2){const n=c.createBufferSource();n.buffer=this.nb;const nf=c.createBiquadFilter();nf.type='bandpass';nf.frequency.value=1500+s.k*900;nf.Q.value=1.5;const ng=c.createGain();ng.gain.setValueAtTime(.10,a-.012);ng.gain.exponentialRampToValueAtTime(.001,a+.03);n.connect(nf).connect(ng).connect(bus);n.start(Math.max(c.currentTime,a-.012),s.k*.3);n.stop(a+.04)}}}
    return{list,dur:t}}
  noise(d,f0,f1,g,type='lowpass',Q=1,pan=0,buf=this.nb,rv=0,at=0){const c=this.c,t=c.currentTime+at,s=c.createBufferSource();s.buffer=buf;const f=c.createBiquadFilter();f.type=type;f.Q.value=Q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);const a=c.createGain();a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);const p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);s.connect(f).connect(a).connect(p).connect(this.sfx);if(rv){const r=c.createGain();r.gain.value=rv;p.connect(r).connect(this.rev)}s.start(t,Math.random());s.stop(t+d+.05)}
  tone(type,f0,f1,d,g,pan=0,at=0,rv=0){const c=this.c,t=c.currentTime+at,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+d);const a=c.createGain();a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);const p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);o.connect(a).connect(p).connect(this.sfx);if(rv){const r=c.createGain();r.gain.value=rv;p.connect(r).connect(this.rev)}o.start(t);o.stop(t+d+.05)}
  play(n,pan=0,vol=1){if(!this.ok||this.c.state!=='running')return;const N=(...a)=>this.noise(...a),T=(...a)=>this.tone(...a),r=.94+Math.random()*.12;
    switch(n){
      case'fire':T('sawtooth',1150*r,150,.10,.10*vol,pan);N(.05,5200,900,.13*vol,'bandpass',1,pan);T('sine',190,55,.08,.20*vol,pan);break;
      case'efire':T('square',520*r,90,.17,.06*vol,pan,0,.3);T('sawtooth',760*r,120,.15,.06*vol,pan);break;
      case'hit':N(.07,3800,700,.22*vol,'bandpass',2,pan);T('triangle',820*r,300,.06,.12*vol,pan);break;
      case'boom':T('sine',118*r,24,.95,.95*vol,pan);N(1.3,1900,60,.80*vol,'lowpass',.7,pan,this.nb,.6);N(2.3,320,40,.9*vol,'lowpass',.7,pan,this.bb,.6);N(.05,7000,2000,.4*vol,'highpass',1,pan);break;
      case'bigboom':this.play('boom',pan,vol*1.15);T('sine',72,18,1.9,1*vol,pan);N(2.9,900,40,.8*vol,'lowpass',.7,-pan,this.bb,.8,.05);break;
      case'crack':for(let i=0;i<7;i++)N(.05+Math.random()*.06,2600*r,500,.30*vol,'bandpass',2.5,pan,this.nb,.5,i*.05+Math.random()*.09);N(1.2,700,240,.22*vol,'bandpass',4,pan,this.bb,.4);break;
      case'timber':T('sine',64,22,1.2,1*vol,pan);N(1.7,900,50,.85*vol,'lowpass',.7,pan,this.nb,.8);for(let i=0;i<10;i++)N(.08,3200*r,600,.16*vol,'bandpass',1.6,pan,this.nb,.4,Math.random()*.5);break;
      case'scrape':N(.38,1700,240,.6*vol,'bandpass',1.2,pan);T('sine',95,32,.35,.7*vol,pan);N(.12,5400,1800,.25*vol,'highpass',1,pan);break;
      case'whoosh':N(.26,480,1500,.34*vol,'bandpass',1.1,pan);break;
      case'thread':N(.30,700,2600,.42*vol,'bandpass',1.6,pan);T('sine',660,1320,.10,.035*vol,pan);break;
      case'throw':N(.13,1200,300,.35*vol,'lowpass',1,pan);T('triangle',240,520,.10,.13*vol,pan);break;
      case'drop':T('square',300,75,.24,.09*vol,pan);N(.16,800,200,.35*vol,'lowpass',1,pan);break;
      case'beep':T('square',1650,1650,.045,.04*vol,pan);break;
      case'amber':T('sine',1180*r,1770*r,.13,.07*vol,pan,0,.5);T('sine',2360*r,2360*r,.10,.022*vol,pan,.03,.4);break;
      case'crate':T('triangle',440,880,.16,.13*vol,pan);T('triangle',660,1320,.20,.11*vol,pan,.08,.4);break;
      case'hop':T('sine',130,340,.20,.24*vol);N(.24,500,2100,.22*vol,'bandpass',1);break;
      case'boost':N(.95,260,3000,.42*vol,'bandpass',.8);T('sawtooth',75,240,.50,.13*vol);break;
      case'flowin':T('sine',820,110,.75,.22*vol,0,0,.7);N(.75,4000,200,.16*vol,'lowpass',1);break;
      case'flowout':T('sine',120,820,.42,.16*vol,0,0,.6);break;
      case'shield':T('triangle',1350,240,.42,.18*vol,pan,0,.5);N(.32,6500,900,.17*vol,'bandpass',2,pan);break;
      case'empty':T('square',130,95,.08,.09*vol);break;
      case'warn':T('square',760,760,.09,.07*vol);T('square',570,570,.10,.07*vol,0,.12);break;
      case'ui':T('sine',620,820,.05,.07*vol);break;case'buy':T('triangle',392,392,.10,.12);T('triangle',523,523,.10,.12,0,.08);T('triangle',784,784,.32,.12,0,.16,.6);break;
      case'radio':N(.05,2600,1900,.07,'bandpass',4);T('square',1080,1080,.03,.022);break;
      case'lamp':T('square',440,440,.16,.10*vol,0,0,.4);T('sine',220,220,.2,.14*vol);break;case'go':T('square',880,880,.55,.12*vol,0,0,.5);T('sine',440,440,.6,.16*vol);this.roar=1;break;
      case'pass':T('sawtooth',330*r,120,.42,.10*vol,pan);N(.5,1500,260,.42*vol,'bandpass',.9,pan);break;
      case'win':[392,523,659,784,1047].forEach((f,i)=>{T('triangle',f,f,.75,.13,0,i*.12,.7);T('sine',f/2,f/2,.85,.13,0,i*.12,.5)});break;
      case'lose':[330,294,247,165].forEach((f,i)=>T('sawtooth',f,f*.97,.85,.06,0,i*.20,.7));break}}
  // adaptive score in D minor: pads always, drums and bass by intensity, lead at the top
  mel(f,t,d,g,type,cut,rv=.3){const c=this.c,o=c.createOscillator(),o2=c.createOscillator(),a=c.createGain(),l=c.createBiquadFilter();o.type=o2.type=type;o.frequency.value=f;o2.frequency.value=f*1.006;l.type='lowpass';l.frequency.setValueAtTime(cut,t);l.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.35),t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.02,d*.2));a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(l);o2.connect(l);l.connect(a).connect(this.mus);if(rv){const r=c.createGain();r.gain.value=rv;a.connect(r).connect(this.rev)}o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
  pad(f,t,d,g){const c=this.c,a=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(260,t);l.frequency.linearRampToValueAtTime(850,t+d*.5);l.frequency.linearRampToValueAtTime(260,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+d*.35);a.gain.linearRampToValueAtTime(0,t+d*1.12);for(const k of[1,1.004,.997]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f*k;o.connect(l);o.start(t);o.stop(t+d*1.15)}l.connect(a).connect(this.mus);const r=c.createGain();r.gain.value=.6;a.connect(r).connect(this.rev)}
  drum(k,t,g){const c=this.c,a=c.createGain();a.connect(this.mus);if(k==='k'){const o=c.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(38,t+.13);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(a);o.start(t);o.stop(t+.36);return}
    if(k==='t'){const o=c.createOscillator();o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(62,t+.25);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+.42);const r=c.createGain();r.gain.value=.5;a.connect(r).connect(this.rev);o.connect(a);o.start(t);o.stop(t+.45);return}
    const s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type=k==='h'?'highpass':'bandpass';f.frequency.value=k==='h'?8200:1750;f.Q.value=.7;const d=k==='h'?.045:.19;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(a);if(k==='s'){const r=c.createGain();r.gain.value=.35;a.connect(r).connect(this.rev)}s.start(t,Math.random());s.stop(t+d+.02)}
  seq(){if(!this.ok||this.c.state!=='running')return;const c=this.c,bpm=this.on?142:84,st=60/bpm/4;this.int+=(this.tgt-this.int)*.03;if(this.next<c.currentTime-.3)this.next=c.currentTime+.05;
    const R=[38,38,34,36,38,41,34,33],Q=[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],F=n=>440*2**((n-69)/12);
    while(this.next<c.currentTime+.16){const t=this.next,s=this.step%16,bar=Math.floor(this.step/16),b=bar%8,r=R[b],q=Q[b],I=this.int;
      if(s===0){for(const n of q)this.pad(F(r+12+n+(n===0?0:12)),t,st*16,.030);this.pad(F(r+7+24),t,st*16,.012)}
      if(!this.on){if([0,6,10].includes(s)&&(bar*5+s)%3!==1)this.mel(F(r+36+q[(s+bar)%3]),t,st*9,.034,'triangle',2300,.9)}
      else{if(I>.12){this.mel(F(r+(s%8===6?12:s%4===3?7:0)),t,st*.95,.105,'sawtooth',300+I*950+(s%4===0?380:0),0)}
        if(I>.05&&(s===0||s===8||(I>.5&&s===10)||(I>.75&&s===3)))this.drum('k',t,.62);if(I>.3&&(s===4||s===12))this.drum('s',t,.27+I*.1);if(I>.2&&s%2===0)this.drum('h',t,.045+(s%4===2?.05:0));
        if(I>.45&&(s%16>=13||s===6)&&bar%2)this.drum('t',t,.40);
        if(I>.38){const n=[0,1,2,1,2,0,1,2][s%8];if(s%2===0||I>.72)this.mel(F(r+24+q[n]+(s>7?12:0)),t,st*1.7,.030+I*.016,'square',900+I*2300,.35)}
        if(I>.66&&(b>3)){const L=[[0,7],[3,10],[6,12],[10,7],[12,5]];for(const[a,n]of L)if(a===s)this.mel(F(r+36+n-(n===10&&q[1]===4?1:0)),t,st*4.5,.052,'sawtooth',2600,.7)}}
      this.step++;this.next+=st}}
}
