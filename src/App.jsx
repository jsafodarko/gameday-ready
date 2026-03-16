import { useState, useEffect, useRef, useCallback } from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const ATHLETE_STORIES = {
  good: [
    { name: "Kobe Bryant", quote: "I had to earn it. Every single day. The work is what made me confident, not the scoreboard.", emoji: "🐍" },
    { name: "LeBron James", quote: "I put in the work when nobody was watching. That's why the big moments don't scare me.", emoji: "👑" },
    { name: "Maya Moore", quote: "When I play free, nobody can guard me. The joy is the weapon.", emoji: "⚡" },
    { name: "Stephen Curry", quote: "They said I was too small. I just kept shooting.", emoji: "🎯" },
  ],
  bad: [
    { name: "Michael Jordan", quote: "I've missed more than 9,000 shots. I've lost almost 300 games. That's why I succeed.", emoji: "🏆" },
    { name: "Kevin Durant", quote: "My worst games taught me the most. Pain is just information.", emoji: "🔥" },
    { name: "A'ja Wilson", quote: "Bad games don't define you. How you come back does.", emoji: "💪" },
    { name: "Giannis Antetokounmpo", quote: "There's no failure in sports. Today was not a failure, it was a step.", emoji: "🦌" },
  ],
  mid: [
    { name: "Chris Paul", quote: "Not every game is your game. But every game teaches you something.", emoji: "🧠" },
    { name: "Diana Taurasi", quote: "Some days you just gotta grind. That's the game.", emoji: "⚙️" },
    { name: "Jayson Tatum", quote: "I don't need to be perfect. I just need to keep getting better.", emoji: "📈" },
    { name: "Sabrina Ionescu", quote: "Average effort today sets up greatness tomorrow. Stay patient.", emoji: "🌊" },
  ],
};

const REFLECTION_QUESTIONS = {
  good: ["What was the one play that felt effortless today?","What did you do today that you want to repeat next game?","When did you feel most locked in?"],
  bad: ["What's one thing you'd do different if you ran it back?","Was it your body or your mind that was off today?","What moment are you still thinking about?"],
  mid: ["What was the best decision you made today?","Where did you hold back when you should've attacked?","What would make next game better than this one?"],
};

const FOCUS_OPTIONS = [
  { label: "Play fast", icon: "⚡", sub: "No hesitation. First move, go." },
  { label: "Talk more", icon: "🗣️", sub: "Be the loudest one out there." },
  { label: "Play defense", icon: "🛡️", sub: "Lock your man up. No easy buckets." },
  { label: "Stay calm", icon: "🧊", sub: "Cool under pressure. Control the pace." },
  { label: "Shoot my shot", icon: "🎯", sub: "If you're open, let it fly." },
  { label: "Be aggressive", icon: "🔥", sub: "Attack the rim. Draw contact." },
];

const FEELINGS = {
  pre: [
    { label: "Nervous", icon: "😰", color: "#FFB347", bg: "rgba(255,179,71,0.12)" },
    { label: "Overthinking", icon: "🌀", color: "#9B8FFF", bg: "rgba(155,143,255,0.12)" },
    { label: "Confident", icon: "😤", color: "#4ADE80", bg: "rgba(74,222,128,0.12)" },
    { label: "Low energy", icon: "😴", color: "#60A5FA", bg: "rgba(96,165,250,0.12)" },
  ],
  post: [
    { label: "Went off 🔥", value: "good", color: "#4ADE80", bg: "rgba(74,222,128,0.15)" },
    { label: "It was alright", value: "mid", color: "#FFB347", bg: "rgba(255,179,71,0.15)" },
    { label: "Tough one", value: "bad", color: "#F87171", bg: "rgba(248,113,113,0.15)" },
  ],
};

const BREATH_TIMERS = [{ label: "1 min", seconds: 60 },{ label: "3 min", seconds: 180 },{ label: "10 min", seconds: 600 }];
const LEAGUES = [{ label: "AAU", icon: "🏆" },{ label: "School", icon: "🏫" },{ label: "Rec League", icon: "🏀" },{ label: "Travel", icon: "✈️" }];

function generateSchedule(teamName) {
  const now = new Date();
  const opps = ["Eastside Hawks","Metro Elite","City Wolves","Crown Heights Kings","Southside Thunder","West Park Rockets","North Star Academy","The Program","DMV Spartans","Philly United"].filter(t => t !== teamName);
  const games = [];
  games.push({ opponent: opps[0], date: new Date(now.getTime() - 90*60000), location: "Lincoln Rec Center", isHome: true });
  games.push({ opponent: opps[1], date: new Date(now.getTime() + 45*60000), location: "Riverside Gym", isHome: false });
  for (let i = 2; i < 6; i++) {
    const d = new Date(now); d.setDate(d.getDate() + i*2+1);
    d.setHours(17+Math.floor(Math.random()*3), Math.random()>0.5?30:0,0,0);
    games.push({ opponent: opps[i], date: d, location: ["Lincoln Rec Center","Riverside Gym","MLK Courts","Downtown Arena"][i%4], isHome: i%2===0 });
  }
  return games;
}

function detectGameState(schedule) {
  if (!schedule||!schedule.length) return { state:"off", game:null };
  const now = Date.now();
  for (const g of schedule) {
    const tip = g.date.getTime(), before = tip-now, after = now-tip;
    if (before>0 && before<=2*3600000) return { state:"pre", game:g };
    if (after>=0 && after<=3*3600000) return { state:"post", game:g };
  }
  const up = schedule.filter(g=>g.date.getTime()>now).sort((a,b)=>a.date-b.date);
  return { state:"off", game:up[0]||null };
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STYLES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const C = {
  bg:"#0A0A0C", surface:"#141418", accent:"#FF6B2B",
  accentGlow:"rgba(255,107,43,0.3)", text:"#F5F5F7",
  dim:"#8E8E93", muted:"#5A5A5E", green:"#4ADE80",
  border:"rgba(255,255,255,0.06)",
};

const S = {
  app: { background:C.bg, minHeight:"100vh", maxWidth:430, margin:"0 auto", fontFamily:"'SF Pro Display',-apple-system,'Helvetica Neue',sans-serif", color:C.text, position:"relative", overflow:"hidden", WebkitFontSmoothing:"antialiased" },
  screen: { minHeight:"100vh", padding:"0 24px", display:"flex", flexDirection:"column", position:"relative" },
  topBar: { display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:56, paddingBottom:16 },
  backBtn: { background:"rgba(255,255,255,0.08)", border:"none", color:C.dim, fontSize:18, width:40, height:40, borderRadius:12, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" },
  dots: { display:"flex", gap:6 },
  dot: a => ({ width:a?24:8, height:8, borderRadius:4, background:a?C.accent:"rgba(255,255,255,0.12)", transition:"all 0.4s cubic-bezier(0.4,0,0.2,1)" }),
  hero: { fontSize:32, fontWeight:800, letterSpacing:"-0.02em", lineHeight:1.15, marginBottom:8 },
  sub: { fontSize:16, color:C.dim, lineHeight:1.5, marginBottom:32 },
  card: sel => ({ background:sel?"rgba(255,107,43,0.12)":C.surface, border:`1.5px solid ${sel?C.accent:C.border}`, borderRadius:16, padding:"18px 20px", cursor:"pointer", transition:"all 0.25s ease", display:"flex", alignItems:"center", gap:16, marginBottom:10, ...(sel&&{boxShadow:`0 0 30px ${C.accentGlow}`}) }),
  cIcon: { fontSize:28, width:48, height:48, borderRadius:14, background:"rgba(255,255,255,0.05)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  cLabel: { fontSize:17, fontWeight:700, letterSpacing:"-0.01em" },
  cSub: { fontSize:13, color:C.dim, marginTop:2 },
  pBtn: dis => ({ background:dis?"rgba(255,107,43,0.3)":"linear-gradient(135deg,#FF6B2B,#FF8F5E)", border:"none", color:"#fff", fontSize:17, fontWeight:700, padding:"18px 32px", borderRadius:16, cursor:dis?"not-allowed":"pointer", width:"100%", letterSpacing:"0.01em", marginTop:"auto", marginBottom:40, transition:"all 0.3s ease", boxShadow:dis?"none":`0 8px 32px ${C.accentGlow}` }),
  sBtn: { background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", color:C.text, fontSize:15, fontWeight:600, padding:"14px 24px", borderRadius:14, cursor:"pointer", width:"100%", marginTop:12 },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SHARED COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function FadeIn({children,delay=0,style={}}) {
  const [v,setV]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setV(true),delay);return()=>clearTimeout(t)},[delay]);
  return <div style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(16px)",transition:"all 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",...style}}>{children}</div>;
}

function TopBar({step,totalSteps,onBack,label}) {
  return (
    <div style={S.topBar}>
      {onBack?<button style={S.backBtn} onClick={onBack}>←</button>:<div style={{width:40}}/>}
      {totalSteps>0?<div style={S.dots}>{Array.from({length:totalSteps}).map((_,i)=><div key={i} style={S.dot(i===step)}/>)}</div>:<div/>}
      <div style={{width:40,textAlign:"right",fontSize:12,color:C.muted}}>{label}</div>
    </div>
  );
}

function BreathingCircle({phase,countdown}) {
  const sz=phase==="in"?200:phase==="hold"?200:140;
  const glow=phase==="in"?240:phase==="hold"?230:160;
  const lbl=phase==="in"?"Breathe in":phase==="hold"?"Hold":"Breathe out";
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <div style={{position:"relative",width:240,height:240,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{position:"absolute",width:glow,height:glow,borderRadius:"50%",background:`radial-gradient(circle,${C.accentGlow} 0%,transparent 70%)`,transition:"all 1.5s cubic-bezier(0.4,0,0.2,1)"}}/>
        <div style={{width:sz,height:sz,borderRadius:"50%",border:`3px solid ${C.accent}`,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:4,transition:"all 1.5s cubic-bezier(0.4,0,0.2,1)",background:"rgba(255,107,43,0.06)"}}>
          <span style={{fontSize:18,fontWeight:700,letterSpacing:"0.05em"}}>{lbl}</span>
          <span style={{fontSize:36,fontWeight:800,fontVariantNumeric:"tabular-nums",color:C.accent,lineHeight:1}}>{countdown}</span>
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LO-FI AUDIO ENGINE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function useLofiEngine() {
  const ctxRef=useRef(null),masterRef=useRef(null),crackleRef=useRef(null),loopRef=useRef(null),stepRef=useRef(0),playingRef=useRef(false);
  const BPM=75,ST=(60/BPM)/4;

  const init=useCallback(()=>{
    if(ctxRef.current)return ctxRef.current;
    const ctx=new(window.AudioContext||window.webkitAudioContext)();ctxRef.current=ctx;
    const m=ctx.createGain();m.gain.value=0.55;m.connect(ctx.destination);masterRef.current=m;return ctx;
  },[]);

  const kick=useCallback((ctx,t)=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";
    o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+0.12);
    g.gain.setValueAtTime(0.65,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.3);
    o.connect(g);g.connect(masterRef.current);o.start(t);o.stop(t+0.3);
  },[]);

  const snare=useCallback((ctx,t)=>{
    const bs=ctx.sampleRate*0.15,buf=ctx.createBuffer(1,bs,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<bs;i++)d[i]=(Math.random()*2-1)*0.35;
    const n=ctx.createBufferSource();n.buffer=buf;
    const ng=ctx.createGain();ng.gain.setValueAtTime(0.3,t);ng.gain.exponentialRampToValueAtTime(0.001,t+0.15);
    const bp=ctx.createBiquadFilter();bp.type="bandpass";bp.frequency.value=3000;bp.Q.value=0.8;
    n.connect(bp);bp.connect(ng);ng.connect(masterRef.current);n.start(t);n.stop(t+0.15);
    const o=ctx.createOscillator(),og=ctx.createGain();o.type="triangle";
    o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(80,t+0.08);
    og.gain.setValueAtTime(0.25,t);og.gain.exponentialRampToValueAtTime(0.001,t+0.1);
    o.connect(og);og.connect(masterRef.current);o.start(t);o.stop(t+0.1);
  },[]);

  const hat=useCallback((ctx,t,open)=>{
    const dur=open?0.12:0.04,bs=ctx.sampleRate*dur,buf=ctx.createBuffer(1,bs,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<bs;i++)d[i]=Math.random()*2-1;
    const n=ctx.createBufferSource();n.buffer=buf;const g=ctx.createGain();
    g.gain.setValueAtTime(open?0.07:0.055,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
    const hp=ctx.createBiquadFilter();hp.type="highpass";hp.frequency.value=7000;
    n.connect(hp);hp.connect(g);g.connect(masterRef.current);n.start(t);n.stop(t+dur+0.02);
  },[]);

  const chord=useCallback((ctx,t)=>{
    const chords=[[130.81,164.81,196,246.94],[110,138.59,164.81,220],[146.83,174.61,220,277.18],[123.47,155.56,185,233.08]];
    const notes=chords[Math.floor(stepRef.current/16)%chords.length];
    const cg=ctx.createGain();cg.gain.setValueAtTime(0.07,t);cg.gain.linearRampToValueAtTime(0,t+ST*8);
    const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=800;lp.Q.value=2;
    lp.connect(cg);cg.connect(masterRef.current);
    notes.forEach(f=>{const o=ctx.createOscillator();o.type="sawtooth";o.frequency.value=f*(1+(Math.random()-0.5)*0.008);o.connect(lp);o.start(t);o.stop(t+ST*8+0.1);});
  },[]);

  const crackle=useCallback(ctx=>{
    const bs=ctx.sampleRate*4,buf=ctx.createBuffer(1,bs,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<bs;i++)d[i]=Math.random()>0.97?(Math.random()-0.5)*0.15:(Math.random()-0.5)*0.008;
    const n=ctx.createBufferSource();n.buffer=buf;n.loop=true;
    const g=ctx.createGain();g.gain.value=0.12;
    const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=4000;
    n.connect(lp);lp.connect(g);g.connect(masterRef.current);n.start();crackleRef.current=n;
  },[]);

  const sched=useCallback((ctx,step,t)=>{
    const s=step%16;
    if(s===0||s===3||s===8||s===11)kick(ctx,t);
    if(s===4||s===12)snare(ctx,t);
    hat(ctx,t,s===6||s===14);
    if(s===0)chord(ctx,t);
  },[kick,snare,hat,chord]);

  const start=useCallback(()=>{
    const ctx=init();if(ctx.state==="suspended")ctx.resume();
    if(playingRef.current)return;playingRef.current=true;stepRef.current=0;crackle(ctx);
    let nt=ctx.currentTime+0.05;
    const loop=()=>{while(nt<ctx.currentTime+0.15){sched(ctx,stepRef.current,nt);nt+=ST;stepRef.current++;}if(playingRef.current)loopRef.current=setTimeout(loop,25);};
    loop();
  },[init,sched,crackle]);

  const stop=useCallback(()=>{
    playingRef.current=false;if(loopRef.current)clearTimeout(loopRef.current);
    try{crackleRef.current?.stop()}catch{}crackleRef.current=null;
    if(ctxRef.current){ctxRef.current.close().catch(()=>{});ctxRef.current=null;}masterRef.current=null;
  },[]);

  const setMuted=useCallback(m=>{if(masterRef.current&&ctxRef.current)masterRef.current.gain.linearRampToValueAtTime(m?0:0.55,ctxRef.current.currentTime+0.1);},[]);

  return {start,stop,setMuted};
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// WAVEFORM VISUALIZER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function WaveformVisualizer({muted,playing}) {
  const canvasRef=useRef(null),animRef=useRef(null);
  const barsRef=useRef(Array.from({length:48},()=>Math.random()*0.3+0.1));
  const targetRef=useRef(Array.from({length:48},()=>Math.random()*0.3+0.1));
  const beatRef=useRef(0);

  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const dpr=window.devicePixelRatio||1,w=canvas.parentElement.offsetWidth,h=52;
    canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+"px";canvas.style.height=h+"px";
    const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);
    const nb=48,gap=2,bw=(w-(nb-1)*gap)/nb,mH=h-6;
    const anim=()=>{
      ctx.clearRect(0,0,w,h);beatRef.current+=0.04;
      if(Math.random()<0.1&&playing)targetRef.current[Math.floor(Math.random()*nb)]=Math.random()*0.85+0.15;
      for(let i=0;i<nb;i++){
        const tgt=playing&&!muted?targetRef.current[i]:0.05;
        barsRef.current[i]+=(tgt-barsRef.current[i])*0.12;
        const pulse=playing&&!muted?Math.sin(beatRef.current*2+i*0.3)*0.07:0;
        const bH=Math.max(2,(barsRef.current[i]+pulse)*mH),x=i*(bw+gap),y=(h-bH)/2,int=barsRef.current[i];
        ctx.fillStyle=`rgba(${Math.floor(255*(0.3+int*0.7))},${Math.floor(107*(0.3+int*0.5))},${Math.floor(43*(0.5+int*0.5))},${muted?0.2:(0.45+int*0.55)})`;
        ctx.beginPath();ctx.roundRect(x,y,bw,bH,1.5);ctx.fill();
      }
      if(playing&&!muted&&Math.random()<0.15)for(let i=0;i<5;i++)targetRef.current[Math.floor(Math.random()*nb)]=Math.random()*0.9+0.1;
      animRef.current=requestAnimationFrame(anim);
    };
    anim();return()=>{if(animRef.current)cancelAnimationFrame(animRef.current)};
  },[muted,playing]);

  return (
    <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"0 12px 20px",background:"linear-gradient(transparent 0%,rgba(10,10,12,0.85) 40%)",pointerEvents:"none"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,paddingLeft:4,opacity:muted?0.3:0.8,transition:"opacity 0.3s ease"}}>
        <div style={{width:32,height:32,borderRadius:6,background:"linear-gradient(135deg,#FF6B2B,#FF4500)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>🎵</div>
        <div><div style={{fontSize:12,fontWeight:700,color:C.text,lineHeight:1.2}}>Locked In — Lo-Fi Beats</div><div style={{fontSize:10,color:C.muted,marginTop:1}}>Game Day Focus Mix</div></div>
      </div>
      <canvas ref={canvasRef} style={{width:"100%",display:"block",borderRadius:6}}/>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HEADPHONES INTRO + MUTE BUTTON
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function HeadphonesIntro({onDone}) {
  const [st,setSt]=useState(0);
  useEffect(()=>{
    const t1=setTimeout(()=>setSt(1),300),t2=setTimeout(()=>setSt(2),1800),t3=setTimeout(()=>setSt(3),3800),t4=setTimeout(()=>setSt(4),5500),t5=setTimeout(()=>onDone(),7000);
    return()=>{[t1,t2,t3,t4,t5].forEach(clearTimeout)};
  },[onDone]);
  return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 50% 35%,rgba(255,107,43,0.1) 0%,${C.bg} 65%)`}}>
      <div style={{position:"relative",width:200,height:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {[0,1,2].map(i=><div key={i} style={{position:"absolute",width:120+i*40,height:120+i*40,borderRadius:"50%",border:`1.5px solid rgba(255,107,43,${0.18-i*0.05})`,opacity:st>=1?1:0,transform:st>=1?"scale(1)":"scale(0.5)",transition:`all 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i*0.15}s`,animation:st>=2?`hpRing 2.5s ease-in-out ${i*0.3}s infinite`:"none"}}/>)}
        <div style={{fontSize:72,zIndex:2,opacity:st>=1?1:0,transform:st>=1?"scale(1)":"scale(0.3) rotate(-20deg)",transition:"all 0.7s cubic-bezier(0.34,1.56,0.64,1)",filter:st>=2?"drop-shadow(0 0 30px rgba(255,107,43,0.5))":"none"}}>🎧</div>
      </div>
      <div style={{textAlign:"center",marginTop:44,minHeight:120}}>
        <p style={{fontSize:24,fontWeight:800,opacity:st>=2?1:0,transform:st>=2?"translateY(0)":"translateY(14px)",transition:"all 0.5s ease"}}>Pop your headphones in.</p>
        <p style={{fontSize:15,color:C.dim,marginTop:12,opacity:st>=3?1:0,transform:st>=3?"translateY(0)":"translateY(10px)",transition:"all 0.5s ease"}}>Lo-fi beats to lock you in.</p>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:3,marginTop:28,opacity:st>=4?1:0,transition:"opacity 0.6s ease"}}>
          {Array.from({length:16}).map((_,i)=><div key={i} style={{width:3,borderRadius:2,background:C.accent,height:8,animation:st>=4?`teaseBar 0.8s ease-in-out ${i*0.06}s infinite alternate`:"none"}}/>)}
        </div>
      </div>
      <style>{`@keyframes hpRing{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.07);opacity:0.5}}@keyframes teaseBar{0%{height:5px}100%{height:22px}}`}</style>
    </div>
  );
}

function MuteButton({muted,onToggle}) {
  return <button onClick={onToggle} style={{position:"absolute",top:60,right:20,width:46,height:46,borderRadius:23,background:muted?"rgba(255,255,255,0.06)":"rgba(255,107,43,0.12)",border:`1.5px solid ${muted?"rgba(255,255,255,0.08)":"rgba(255,107,43,0.25)"}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:20,transition:"all 0.3s ease",zIndex:10}}>{muted?"🔇":"🔊"}</button>;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ONBOARDING
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function OnboardingWelcome({onNext}) {
  return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 50% 30%,rgba(255,107,43,0.15) 0%,${C.bg} 60%)`}}>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,backgroundImage:`repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.02) 39px,rgba(255,255,255,0.02) 40px)`}}/>
      <FadeIn delay={200}>
        <div style={{textAlign:"center",position:"relative"}}>
          <div style={{width:100,height:100,borderRadius:28,background:"linear-gradient(135deg,#FF6B2B,#FF4500)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 32px",boxShadow:"0 16px 64px rgba(255,107,43,0.4)",fontSize:48}}>🔒</div>
          <h1 style={{fontSize:52,fontWeight:900,letterSpacing:"-0.04em",lineHeight:1,marginBottom:8,background:"linear-gradient(180deg,#FFF 30%,rgba(255,255,255,0.6) 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>LOCKED IN</h1>
          <p style={{fontSize:16,color:C.dim,marginBottom:56,letterSpacing:"0.08em",textTransform:"uppercase",fontWeight:500}}>Game prep for hoopers</p>
        </div>
      </FadeIn>
      <FadeIn delay={600} style={{width:"100%",padding:"0 24px"}}>
        <button style={{...S.pBtn(false),marginTop:0,marginBottom:16}} onClick={onNext}>Let's set you up</button>
      </FadeIn>
      <FadeIn delay={900}><p style={{fontSize:12,color:C.muted,textAlign:"center",marginTop:16}}>Takes 30 seconds</p></FadeIn>
    </div>
  );
}

function OnboardingTeam({onNext,onBack}) {
  const [name,setName]=useState(""), [league,setLeague]=useState(null);
  return (
    <div style={S.screen}>
      <TopBar step={0} totalSteps={2} onBack={onBack} label=""/>
      <FadeIn delay={100}><h2 style={S.hero}>What's your team?</h2><p style={S.sub}>We'll pull your schedule so the app knows when it's game time.</p></FadeIn>
      <FadeIn delay={200}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Team name (e.g. Metro Elite)"
          style={{width:"100%",background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:14,padding:"16px 18px",color:C.text,fontSize:16,outline:"none",fontFamily:"inherit",boxSizing:"border-box",marginBottom:24}}
          onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
      </FadeIn>
      <FadeIn delay={300}><p style={{fontSize:14,fontWeight:600,color:C.dim,marginBottom:12}}>League</p></FadeIn>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {LEAGUES.map((l,i)=>(
          <FadeIn key={l.label} delay={350+i*60}>
            <div onClick={()=>setLeague(l.label)} style={{background:league===l.label?"rgba(255,107,43,0.12)":C.surface,border:`1.5px solid ${league===l.label?C.accent:C.border}`,borderRadius:14,padding:16,cursor:"pointer",textAlign:"center",transition:"all 0.25s ease",...(league===l.label&&{boxShadow:`0 0 24px ${C.accentGlow}`})}}>
              <div style={{fontSize:24,marginBottom:6}}>{l.icon}</div>
              <div style={{fontSize:14,fontWeight:600}}>{l.label}</div>
            </div>
          </FadeIn>
        ))}
      </div>
      <button style={S.pBtn(!name.trim()||!league)} onClick={()=>name.trim()&&league&&onNext(name.trim(),league)} disabled={!name.trim()||!league}>Next</button>
    </div>
  );
}

function OnboardingSchedule({teamName,league,onDone,onBack}) {
  const [loading,setLoading]=useState(true),[sched,setSched]=useState([]);
  useEffect(()=>{const t=setTimeout(()=>{setSched(generateSchedule(teamName));setLoading(false)},1500);return()=>clearTimeout(t)},[teamName]);
  const fmtD=d=>{const diff=d.getTime()-Date.now(),days=Math.floor(diff/86400000);if(days<=0)return"Today";if(days===1)return"Tomorrow";return d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})};
  const fmtT=d=>d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
  return (
    <div style={S.screen}>
      <TopBar step={1} totalSteps={2} onBack={onBack} label=""/>
      <FadeIn delay={100}><h2 style={S.hero}>Your schedule</h2><p style={S.sub}>{teamName} — {league}</p></FadeIn>
      {loading?(
        <FadeIn delay={200}>
          <div style={{textAlign:"center",padding:"40px 0"}}>
            <div style={{fontSize:32,marginBottom:16,animation:"spin 1s linear infinite"}}>🏀</div>
            <p style={{fontSize:14,color:C.dim}}>Pulling your schedule...</p>
          </div>
          <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
        </FadeIn>
      ):(
        <>
          <div style={{flex:1,overflow:"auto"}}>
            {sched.map((g,i)=>{const past=g.date.getTime()<Date.now();return(
              <FadeIn key={i} delay={100+i*80}>
                <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 18px",marginBottom:8,opacity:past?0.5:1,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div><div style={{fontSize:15,fontWeight:700}}>{g.isHome?"vs":"@"} {g.opponent}</div><div style={{fontSize:12,color:C.muted,marginTop:4}}>{g.location}</div></div>
                  <div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:600,color:C.accent}}>{fmtD(g.date)}</div><div style={{fontSize:12,color:C.muted,marginTop:2}}>{fmtT(g.date)}</div></div>
                </div>
              </FadeIn>
            )})}
          </div>
          <button style={S.pBtn(false)} onClick={()=>onDone(sched)}>Let's go</button>
        </>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOME DASHBOARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function HomeScreen({profile,schedule,gameState,onPreGame,onPostGame,onDemoSwitch}) {
  const [cd,setCd]=useState("");
  const ng=gameState.game;
  useEffect(()=>{
    if(!ng||gameState.state!=="off")return;
    const tick=()=>{const diff=ng.date.getTime()-Date.now();if(diff<=0){setCd("NOW");return;}const d=Math.floor(diff/86400000),h=Math.floor((diff%86400000)/3600000),m=Math.floor((diff%3600000)/60000);setCd(d>0?`${d}d ${h}h ${m}m`:`${h}h ${m}m`)};
    tick();const i=setInterval(tick,30000);return()=>clearInterval(i);
  },[ng,gameState.state]);

  return (
    <div style={{...S.screen,background:C.bg}}>
      <div style={{paddingTop:56,paddingBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <FadeIn delay={100}><div><div style={{fontSize:14,color:C.muted,fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase"}}>{profile.league}</div><div style={{fontSize:22,fontWeight:800,letterSpacing:"-0.02em",marginTop:2}}>{profile.teamName}</div></div></FadeIn>
        <FadeIn delay={200}><div onClick={onDemoSwitch} style={{width:44,height:44,borderRadius:22,background:"linear-gradient(135deg,#FF6B2B,#FF4500)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,cursor:"pointer",boxShadow:`0 4px 20px ${C.accentGlow}`}}>🔒</div></FadeIn>
      </div>
      {ng&&(
        <FadeIn delay={300}>
          <div style={{background:"linear-gradient(135deg,rgba(255,107,43,0.12) 0%,rgba(255,107,43,0.04) 100%)",border:"1px solid rgba(255,107,43,0.2)",borderRadius:20,padding:24,marginTop:24}}>
            <div style={{fontSize:12,fontWeight:700,color:C.accent,letterSpacing:"0.1em",marginBottom:12}}>NEXT GAME</div>
            <div style={{fontSize:22,fontWeight:800,letterSpacing:"-0.02em"}}>{ng.isHome?"vs":"@"} {ng.opponent}</div>
            <div style={{fontSize:14,color:C.dim,marginTop:6}}>{ng.date.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"})} — {ng.date.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}</div>
            <div style={{fontSize:13,color:C.muted,marginTop:4}}>{ng.location}</div>
            {gameState.state==="off"&&cd&&<div style={{marginTop:16,display:"inline-block",background:"rgba(255,255,255,0.06)",borderRadius:10,padding:"8px 16px"}}><span style={{fontSize:24,fontWeight:800,fontVariantNumeric:"tabular-nums",color:C.text}}>{cd}</span></div>}
          </div>
        </FadeIn>
      )}
      <FadeIn delay={500}>
        <div style={{marginTop:32}}>
          <div style={{fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:14}}>QUICK START</div>
          <button style={{width:"100%",background:"linear-gradient(135deg,#FF6B2B,#FF8F5E)",border:"none",borderRadius:16,padding:"20px",cursor:"pointer",textAlign:"left",marginBottom:10,boxShadow:`0 8px 32px ${C.accentGlow}`}} onClick={onPreGame}>
            <div style={{fontSize:18,fontWeight:800,color:"#fff"}}>Pre-Game 🏀</div>
            <div style={{fontSize:13,color:"rgba(255,255,255,0.7)",marginTop:4}}>Lock in before you hoop</div>
          </button>
          <button style={{width:"100%",background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:16,padding:"20px",cursor:"pointer",textAlign:"left"}} onClick={onPostGame}>
            <div style={{fontSize:18,fontWeight:800,color:C.text}}>Post-Game 🔓</div>
            <div style={{fontSize:13,color:C.muted,marginTop:4}}>Reflect and release</div>
          </button>
        </div>
      </FadeIn>
      <FadeIn delay={650}>
        <div style={{marginTop:32,marginBottom:32}}>
          <div style={{fontSize:12,fontWeight:700,color:C.muted,letterSpacing:"0.1em",marginBottom:14}}>UPCOMING</div>
          {schedule.filter(g=>g.date.getTime()>Date.now()).slice(0,3).map((g,i)=>(
            <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"14px 16px",marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:14,fontWeight:600}}>{g.isHome?"vs":"@"} {g.opponent}</div>
              <div style={{fontSize:12,color:C.muted}}>{g.date.toLocaleDateString("en-US",{month:"short",day:"numeric"})}</div>
            </div>
          ))}
        </div>
      </FadeIn>
      <FadeIn delay={800}><p style={{fontSize:11,color:C.muted,textAlign:"center",paddingBottom:24,opacity:0.5}}>Tap 🔒 to simulate game states for demo</p></FadeIn>
    </div>
  );
}

function DemoSwitcher({onSelect,onClose}) {
  return (
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.85)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.surface,borderRadius:24,padding:28,width:"85%",maxWidth:360,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:12,fontWeight:700,color:C.accent,letterSpacing:"0.1em",marginBottom:6}}>DEMO MODE</div>
        <h3 style={{fontSize:20,fontWeight:800,marginBottom:4}}>Simulate a game state</h3>
        <p style={{fontSize:13,color:C.muted,marginBottom:24}}>Pick a scenario to show how the app reacts.</p>
        {[{label:"Pre-Game (auto)",sub:"App detects game in 45 min",value:"pre",icon:"🏀"},{label:"Post-Game (auto)",sub:"App detects game ended",value:"post",icon:"🔒"},{label:"Off Day",sub:"No game — home screen",value:"off",icon:"🏠"},{label:"Start Over",sub:"Back to sign-up flow",value:"reset",icon:"🔄"}].map(o=>(
          <button key={o.value} onClick={()=>onSelect(o.value)} style={{width:"100%",background:"rgba(255,255,255,0.04)",border:`1px solid ${C.border}`,borderRadius:14,padding:"16px 18px",cursor:"pointer",textAlign:"left",marginBottom:8,display:"flex",alignItems:"center",gap:14,color:C.text}}>
            <span style={{fontSize:24}}>{o.icon}</span>
            <div><div style={{fontSize:15,fontWeight:700}}>{o.label}</div><div style={{fontSize:12,color:C.muted,marginTop:2}}>{o.sub}</div></div>
          </button>
        ))}
        <button onClick={onClose} style={{...S.sBtn,marginTop:8,fontSize:13}}>Cancel</button>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PRE-GAME SCREENS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PreFeelingScreen({onSelect,onBack,game}) {
  const [sel,setSel]=useState(null);
  return (
    <div style={S.screen}>
      <TopBar step={0} totalSteps={4} onBack={onBack} label="PRE"/>
      {game&&<FadeIn delay={50}><div style={{background:"rgba(255,107,43,0.08)",borderRadius:12,padding:"10px 16px",marginBottom:20,display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:14}}>🏀</span><span style={{fontSize:13,fontWeight:600,color:C.accent}}>{game.isHome?"vs":"@"} {game.opponent} — {game.date.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}</span></div></FadeIn>}
      <FadeIn delay={100}><h2 style={S.hero}>How you feeling?</h2><p style={S.sub}>No wrong answer. Just be real.</p></FadeIn>
      <div style={{flex:1}}>
        {FEELINGS.pre.map((f,i)=>(
          <FadeIn key={f.label} delay={200+i*80}>
            <div style={{...S.card(sel===f.label),...(sel===f.label&&{borderColor:f.color,background:f.bg,boxShadow:`0 0 30px ${f.bg}`})}} onClick={()=>setSel(f.label)}>
              <div style={S.cIcon}>{f.icon}</div><span style={S.cLabel}>{f.label}</span>
            </div>
          </FadeIn>
        ))}
      </div>
      <button style={S.pBtn(!sel)} onClick={()=>sel&&onSelect(sel)} disabled={!sel}>Next</button>
    </div>
  );
}

function FocusScreen({onSelect,onBack}) {
  const [sel,setSel]=useState(null);
  return (
    <div style={S.screen}>
      <TopBar step={1} totalSteps={4} onBack={onBack} label="PRE"/>
      <FadeIn delay={100}><h2 style={S.hero}>Pick one thing.</h2><p style={S.sub}>Don't think about everything. Lock in on this.</p></FadeIn>
      <div style={{flex:1}}>
        {FOCUS_OPTIONS.map((f,i)=>(
          <FadeIn key={f.label} delay={150+i*70}>
            <div style={S.card(sel===f.label)} onClick={()=>setSel(f.label)}>
              <div style={S.cIcon}>{f.icon}</div>
              <div><div style={S.cLabel}>{f.label}</div><div style={S.cSub}>{f.sub}</div></div>
            </div>
          </FadeIn>
        ))}
      </div>
      <button style={S.pBtn(!sel)} onClick={()=>sel&&onSelect(sel)} disabled={!sel}>Next</button>
    </div>
  );
}

function BreathingScreen({focus,onComplete,onBack}) {
  const [tc,setTc]=useState(null),[tl,setTl]=useState(0),[phase,setPhase]=useState("in"),[running,setRunning]=useState(false),[ct,setCt]=useState(0);
  const [showHP,setShowHP]=useState(false),[muted,setMuted]=useState(false),[pendSec,setPendSec]=useState(0),[pcd,setPcd]=useState(4);
  const [readyCount,setReadyCount]=useState(null);
  const intRef=useRef(null),readyRef=useRef(null),lofi=useLofiEngine();

  const beginBreathing=useCallback((sec,audio)=>{
    setReadyCount(null);setTc(sec);setTl(sec);setCt(0);setPcd(4);
    setMuted(!audio);lofi.start();if(!audio)lofi.setMuted(true);
    setPhase("start");
    setTimeout(()=>{setPhase("in");setRunning(true)},100);
  },[lofi]);

  const startSession=useCallback((sec,audio)=>{
    setShowHP(false);setTc(sec);setTl(sec);setMuted(!audio);
    setReadyCount("ready");
    let step=0;
    const tick=()=>{
      step++;
      if(step===1)setReadyCount(3);
      else if(step===2)setReadyCount(2);
      else if(step===3)setReadyCount(1);
      else{beginBreathing(sec,audio);return;}
      readyRef.current=setTimeout(tick,1000);
    };
    readyRef.current=setTimeout(tick,1500);
  },[beginBreathing]);

  const pickTimer=sec=>{setPendSec(sec);setShowHP(true)};
  const hpDone=useCallback(()=>startSession(pendSec,true),[pendSec,startSession]);
  const toggleMute=()=>{const n=!muted;setMuted(n);lofi.setMuted(n)};
  const endEarly=useCallback(()=>{setRunning(false);setTl(0);lofi.stop()},[lofi]);

  useEffect(()=>{
    if(!running)return;
    intRef.current=setInterval(()=>{
      setTl(t=>{if(t<=1){setRunning(false);clearInterval(intRef.current);lofi.stop();return 0}return t-1});
      setCt(c=>{const n=c+1,m=n%15;if(m<4){setPhase("in");setPcd(4-m)}else if(m<9){setPhase("hold");setPcd(9-m)}else{setPhase("out");setPcd(15-m)}return n});
    },1000);
    return()=>clearInterval(intRef.current);
  },[running,lofi]);
  useEffect(()=>()=>lofi.stop(),[lofi]);
  useEffect(()=>()=>{if(readyRef.current)clearTimeout(readyRef.current)},[]);
  const fmt=s=>`${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;

  if(showHP)return <HeadphonesIntro onDone={hpDone}/>;

  if(readyCount!==null) return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 50% 40%,rgba(255,107,43,0.08) 0%,${C.bg} 60%)`}}>
      <div style={{textAlign:"center"}}>
        <div style={{
          width:200,height:200,borderRadius:"50%",border:`3px solid ${C.accent}`,
          display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",
          margin:"0 auto",background:"rgba(255,107,43,0.06)",
          animation:typeof readyCount==="number"?"readyPulse 0.4s ease-out":"none",
        }}>
          {readyCount==="ready"?(
            <span style={{fontSize:28,fontWeight:800,letterSpacing:"-0.02em"}}>Ready?</span>
          ):(
            <span style={{fontSize:72,fontWeight:900,color:C.accent,lineHeight:1,fontVariantNumeric:"tabular-nums"}}>{readyCount}</span>
          )}
        </div>
        <p style={{fontSize:14,color:C.muted,marginTop:32}}>{readyCount==="ready"?"Get comfortable":"Starting soon"}</p>
      </div>
      <style>{`@keyframes readyPulse{0%{transform:scale(1.08);opacity:0.7}100%{transform:scale(1);opacity:1}}`}</style>
    </div>
  );

  if(!running&&tl===0&&tc!==null) return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 50% 40%,rgba(74,222,128,0.12) 0%,${C.bg} 60%)`}}>
      <FadeIn delay={200}><div style={{textAlign:"center"}}>
        <div style={{fontSize:72,marginBottom:24}}>✅</div>
        <h2 style={{...S.hero,fontSize:36}}>You're locked in.</h2>
        <p style={{fontSize:18,color:C.dim,marginBottom:8}}>Focus: <span style={{color:C.accent,fontWeight:700}}>{focus}</span></p>
        <p style={{fontSize:15,color:C.muted,marginBottom:48}}>Nothing else matters right now. Go hoop.</p>
        <button style={S.pBtn(false)} onClick={onComplete}>Let's go 🏀</button>
      </div></FadeIn>
    </div>
  );

  if(running) return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 50% 40%,rgba(255,107,43,0.08) 0%,${C.bg} 60%)`,paddingBottom:100}}>
      <MuteButton muted={muted} onToggle={toggleMute}/>
      <FadeIn delay={100}><div style={{textAlign:"center"}}>
        <BreathingCircle phase={phase} countdown={pcd}/>
        <div style={{fontSize:48,fontWeight:800,fontVariantNumeric:"tabular-nums",marginTop:32,letterSpacing:"-0.02em"}}>{fmt(tl)}</div>
        <p style={{fontSize:14,color:C.muted,marginTop:8}}>Stay with it</p>
        <button style={{...S.sBtn,marginTop:32,width:"auto",padding:"12px 32px",display:"inline-block"}} onClick={endEarly}>I'm ready early →</button>
      </div></FadeIn>
      <WaveformVisualizer muted={muted} playing={running}/>
    </div>
  );

  return (
    <div style={S.screen}>
      <TopBar step={2} totalSteps={4} onBack={onBack} label="PRE"/>
      <FadeIn delay={100}><h2 style={S.hero}>Breathe.</h2><p style={S.sub}>Clear your head before you step on that court.</p></FadeIn>
      <div style={{flex:1,display:"flex",flexDirection:"column",gap:12}}>
        {BREATH_TIMERS.map((t,i)=>(
          <FadeIn key={t.label} delay={200+i*100}>
            <button style={{background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:16,padding:"22px 20px",cursor:"pointer",color:C.text,width:"100%",textAlign:"left",display:"flex",justifyContent:"space-between",alignItems:"center"}} onClick={()=>pickTimer(t.seconds)}>
              <span style={{fontSize:18,fontWeight:700}}>{t.label}</span>
              <span style={{fontSize:13,color:C.muted}}>{t.seconds===60?"Quick reset":t.seconds===180?"Get centered":"Deep focus"}</span>
            </button>
          </FadeIn>
        ))}
      </div>
      <div style={{marginBottom:40}}/>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST-GAME SCREENS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function LockScreen({onUnlock,game}) {
  const [time,setTime]=useState(new Date()),[swiped,setSwiped]=useState(false),[dragY,setDragY]=useState(0);
  const startY=useRef(0);
  useEffect(()=>{const i=setInterval(()=>setTime(new Date()),1000);return()=>clearInterval(i)},[]);
  const hStart=e=>{startY.current=e.touches?e.touches[0].clientY:e.clientY};
  const hMove=e=>{const y=e.touches?e.touches[0].clientY:e.clientY;const d=startY.current-y;if(d>0)setDragY(Math.min(d,200))};
  const hEnd=()=>{if(dragY>100){setSwiped(true);setTimeout(onUnlock,400)}setDragY(0)};
  const hrs=time.getHours(),mins=time.getMinutes().toString().padStart(2,"0"),per=hrs>=12?"PM":"AM",dh=hrs%12||12;

  return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:"linear-gradient(180deg,#0D0D12 0%,#1A0A00 50%,#0D0D12 100%)",cursor:"grab",userSelect:"none",transform:swiped?"translateY(-100%)":`translateY(-${dragY*0.3}px)`,opacity:swiped?0:1,transition:swiped?"all 0.4s ease":"none"}}
      onTouchStart={hStart} onTouchMove={hMove} onTouchEnd={hEnd} onMouseDown={hStart} onMouseMove={e=>e.buttons===1&&hMove(e)} onMouseUp={hEnd}>

      {/* Fake notifications */}
      <div style={{position:"absolute",top:110,left:24,right:24}}>
        <FadeIn delay={800}>
          {[{app:"Instagram",icon:"📸",msg:"jaylen_hoops liked your photo",t:"12m ago"},{app:"Snapchat",icon:"👻",msg:"3 new snaps",t:"28m ago"},{app:"TikTok",icon:"🎵",msg:"Your video has 42 new likes",t:"1h ago"}].map((n,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.06)",backdropFilter:"blur(20px)",borderRadius:16,padding:"12px 16px",marginBottom:8,display:"flex",alignItems:"center",gap:12,opacity:0.6}}>
              <span style={{fontSize:20}}>{n.icon}</span>
              <div style={{flex:1}}><div style={{fontSize:12,fontWeight:700}}>{n.app}</div><div style={{fontSize:11,color:C.muted}}>{n.msg}</div></div>
              <div style={{fontSize:10,color:C.muted}}>{n.t}</div>
            </div>
          ))}
        </FadeIn>
      </div>

      <div style={{marginTop:80}}>
        <FadeIn delay={300}><div style={{textAlign:"center"}}>
          <div style={{fontSize:14,color:C.muted,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:8}}>{time.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}</div>
          <div style={{fontSize:80,fontWeight:800,letterSpacing:"-0.04em",lineHeight:1}}>{dh}:{mins}</div>
          <div style={{fontSize:20,color:C.muted,fontWeight:500}}>{per}</div>
        </div></FadeIn>
        <FadeIn delay={600}>
          <div style={{marginTop:36,background:"rgba(255,107,43,0.1)",border:"1px solid rgba(255,107,43,0.25)",borderRadius:20,padding:"20px 24px",maxWidth:300,textAlign:"center",margin:"36px auto 0"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#FF6B2B,#FF4500)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🔒</div>
              <span style={{fontSize:14,fontWeight:700}}>LOCKED IN</span>
              <span style={{fontSize:12,color:C.muted,marginLeft:"auto"}}>now</span>
            </div>
            <p style={{fontSize:14,color:C.dim,lineHeight:1.5}}>{game?`Game vs ${game.opponent} is done.`:"Game's over."} Reflect before you scroll.</p>
          </div>
        </FadeIn>
      </div>
      <FadeIn delay={900}><div style={{marginTop:48,textAlign:"center"}}>
        <div style={{width:40,height:5,borderRadius:3,background:"rgba(255,255,255,0.3)",margin:"0 auto 12px",animation:"swP 2s ease-in-out infinite"}}/>
        <p style={{fontSize:13,color:C.muted}}>Swipe up to start</p>
      </div></FadeIn>
      <style>{`@keyframes swP{0%,100%{opacity:0.3;transform:translateY(0)}50%{opacity:0.8;transform:translateY(-4px)}}`}</style>
    </div>
  );
}

function PostFeelingScreen({onSelect,onBack}) {
  const [sel,setSel]=useState(null);
  return (
    <div style={S.screen}>
      <TopBar step={0} totalSteps={4} onBack={onBack} label="POST"/>
      <FadeIn delay={100}><h2 style={S.hero}>How'd it go?</h2><p style={S.sub}>Keep it real with yourself.</p></FadeIn>
      <div style={{flex:1}}>
        {FEELINGS.post.map((f,i)=>(
          <FadeIn key={f.label} delay={200+i*100}>
            <div style={{...S.card(sel===f.value),...(sel===f.value&&{borderColor:f.color,background:f.bg}),padding:"24px 20px"}} onClick={()=>setSel(f.value)}>
              <span style={{fontSize:20,fontWeight:700}}>{f.label}</span>
            </div>
          </FadeIn>
        ))}
      </div>
      <button style={S.pBtn(!sel)} onClick={()=>sel&&onSelect(sel)} disabled={!sel}>Next</button>
    </div>
  );
}

function ReflectionScreen({gameResult,onNext,onBack}) {
  const [ans,setAns]=useState("");
  const q=useRef(REFLECTION_QUESTIONS[gameResult][Math.floor(Math.random()*3)]);
  return (
    <div style={S.screen}>
      <TopBar step={1} totalSteps={4} onBack={onBack} label="POST"/>
      <FadeIn delay={100}><h2 style={{...S.hero,fontSize:26}}>{q.current}</h2></FadeIn>
      <FadeIn delay={300}>
        <textarea value={ans} onChange={e=>setAns(e.target.value)} placeholder="Just say it..."
          style={{width:"100%",minHeight:160,background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:16,padding:20,color:C.text,fontSize:16,lineHeight:1.6,resize:"none",outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}
          onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
        <p style={{fontSize:12,color:C.muted,marginTop:8}}>This stays on your phone. Nobody sees this but you.</p>
      </FadeIn>
      <button style={S.pBtn(!ans.trim())} onClick={()=>ans.trim()&&onNext(ans)} disabled={!ans.trim()}>Next</button>
    </div>
  );
}

function StoryScreen({gameResult,onNext,onBack}) {
  const stories=ATHLETE_STORIES[gameResult];
  const s=useRef(stories[Math.floor(Math.random()*stories.length)]).current;
  return (
    <div style={S.screen}>
      <TopBar step={2} totalSteps={4} onBack={onBack} label="POST"/>
      <FadeIn delay={100}><h2 style={{...S.hero,fontSize:22}}>You're not alone in this.</h2></FadeIn>
      <FadeIn delay={300}>
        <div style={{background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:20,padding:28,marginTop:8}}>
          <div style={{fontSize:48,marginBottom:16}}>{s.emoji}</div>
          <p style={{fontSize:20,fontWeight:600,lineHeight:1.5,marginBottom:20,fontStyle:"italic",color:"rgba(255,255,255,0.9)"}}>"{s.quote}"</p>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:40,height:40,borderRadius:10,background:"rgba(255,107,43,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{s.emoji}</div>
            <div><div style={{fontSize:15,fontWeight:700}}>{s.name}</div><div style={{fontSize:12,color:C.muted}}>Been through it</div></div>
          </div>
        </div>
      </FadeIn>
      <button style={{...S.pBtn(false),marginTop:"auto"}} onClick={onNext}>One more thing</button>
    </div>
  );
}

function MindScreen({onComplete,onBack}) {
  const [inp,setInp]=useState(""),[res,setRes]=useState(null),[loading,setLoading]=useState(false);
  const FB=["That's real. The fact you're thinking about it means you care. Players who don't care don't reflect. You're already ahead — keep going.","Heard. A lot of hoopers feel that exact same way and never talk about it. You just did. That's growth. You got this.","Whatever you're feeling right now, use it. Don't run from it, learn from it. Next game is yours.","That takes guts to say. Most people run from what they're feeling. You just faced it head on. Stay solid."];
  const getRsp=async()=>{
    setLoading(true);
    try{const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:"You are a mentor figure in a basketball mental game app called LockedIn, built for young basketball players ages 10-17. You talk like a respected older player — warm, direct, no fluff. Never sound like a therapist or counselor. Short response, 2-3 sentences max. Be encouraging but real. No emojis. NEVER end with a question. NEVER invite further conversation. This is a one-time message, not a chat. Always end on a positive note — the last sentence should be short encouragement that lifts them up and sends them forward. Examples: 'You got this.' or 'Keep going.' or 'Next game is yours.' Never leave them sitting in something heavy without a pickup at the end.",messages:[{role:"user",content:inp}]})});const d=await r.json();const txt=d.content?.map(c=>c.text||"").join("")||null;setRes(txt||FB[Math.floor(Math.random()*FB.length)])}catch{setRes(FB[Math.floor(Math.random()*FB.length)])}
    setLoading(false);
  };
  return (
    <div style={S.screen}>
      <TopBar step={3} totalSteps={4} onBack={onBack} label="POST"/>
      <FadeIn delay={100}><h2 style={S.hero}>Anything on your mind?</h2><p style={S.sub}>Say what you need to say. Or skip it — your call.</p></FadeIn>
      {!res?(
        <FadeIn delay={250}>
          <textarea value={inp} onChange={e=>setInp(e.target.value)} placeholder="Get it off your chest..."
            style={{width:"100%",minHeight:120,background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:16,padding:20,color:C.text,fontSize:16,lineHeight:1.6,resize:"none",outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}
            onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
          <div style={{display:"flex",gap:10,marginTop:16}}>
            <button style={{...S.pBtn(!inp.trim()||loading),flex:1,marginTop:0,marginBottom:0,fontSize:15,padding:"16px 20px"}} onClick={getRsp} disabled={!inp.trim()||loading}>{loading?<span style={{display:"inline-flex",alignItems:"center",gap:6}}><span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:"#fff",animation:"bounce 0.6s ease-in-out infinite"}}/><span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:"#fff",animation:"bounce 0.6s ease-in-out 0.15s infinite"}}/><span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:"#fff",animation:"bounce 0.6s ease-in-out 0.3s infinite"}}/></span>:"Send it"}</button>
          </div>
          <style>{`@keyframes bounce{0%,100%{transform:translateY(0);opacity:0.4}50%{transform:translateY(-8px);opacity:1}}`}</style>
        </FadeIn>
      ):(
        <FadeIn delay={100}>
          <div style={{background:"rgba(255,107,43,0.08)",border:"1px solid rgba(255,107,43,0.2)",borderRadius:20,padding:24}}>
            <div style={{fontSize:12,color:C.accent,fontWeight:700,letterSpacing:"0.1em",marginBottom:12}}>REAL TALK</div>
            <p style={{fontSize:16,lineHeight:1.65,color:"rgba(255,255,255,0.9)"}}>{res}</p>
          </div>
        </FadeIn>
      )}
      <button style={{...S.pBtn(false),marginTop:"auto"}} onClick={onComplete}>{res?"Unlock Phone":"Skip — I'm good"}</button>
    </div>
  );
}

function UnlockScreen({onDone}) {
  const [st,setSt]=useState(0);
  useEffect(()=>{setTimeout(()=>setSt(1),400);setTimeout(()=>setSt(2),1200)},[]);
  return (
    <div style={{...S.screen,alignItems:"center",justifyContent:"center",background:st>=1?`radial-gradient(ellipse at 50% 40%,rgba(74,222,128,0.15) 0%,${C.bg} 60%)`:C.bg,transition:"background 1s ease"}}>
      <div style={{textAlign:"center",opacity:st>=1?1:0,transform:st>=1?"scale(1)":"scale(0.8)",transition:"all 0.6s cubic-bezier(0.34,1.56,0.64,1)"}}>
        <div style={{fontSize:80,marginBottom:24}}>{st>=2?"🔓":"🔒"}</div>
        <h2 style={{fontSize:36,fontWeight:900,letterSpacing:"-0.03em",marginBottom:8,background:"linear-gradient(180deg,#fff 30%,rgba(255,255,255,0.6) 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{st>=2?"Unlocked.":"..."}</h2>
        {st>=2&&<FadeIn delay={200}><p style={{fontSize:16,color:C.dim,marginBottom:48}}>You put in the work. Rest up.</p><button style={S.pBtn(false)} onClick={onDone}>Done</button></FadeIn>}
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN APP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function LockedIn() {
  const [screen,setScreen]=useState("onboard-welcome");
  const [profile,setProfile]=useState(null);
  const [schedule,setSchedule]=useState([]);
  const [gameState,setGameState]=useState({state:"off",game:null});
  const [activeGame,setActiveGame]=useState(null);
  const [feeling,setFeeling]=useState(null);
  const [focus,setFocus]=useState(null);
  const [gameResult,setGameResult]=useState(null);
  const [showDemo,setShowDemo]=useState(false);
  const [demoOverride,setDemoOverride]=useState(null);

  const go=s=>setScreen(s);

  useEffect(()=>{
    if(!schedule.length)return;
    if(demoOverride){
      if(demoOverride==="pre"){const g=schedule.find(g=>g.date.getTime()>Date.now())||schedule[1];setGameState({state:"pre",game:g})}
      else if(demoOverride==="post"){setGameState({state:"post",game:schedule[0]})}
      else{setGameState({state:"off",game:schedule.find(g=>g.date.getTime()>Date.now())||null})}
    }else{setGameState(detectGameState(schedule))}
  },[schedule,demoOverride]);

  const completeSetup=sched=>{
    setSchedule(sched);
    const st=detectGameState(sched);setGameState(st);
    go("home");
  };

  const goHome=()=>{setFeeling(null);setFocus(null);setGameResult(null);setActiveGame(null);go("home")};
  const startPre=()=>{setActiveGame(gameState.game);setFeeling(null);setFocus(null);go("pre-feeling")};
  const startPost=()=>{setActiveGame(gameState.game||schedule[0]);setGameResult(null);go("lock")};

  const handleDemo=mode=>{
    setShowDemo(false);setDemoOverride(mode==="reset"?null:mode);
    if(mode==="reset"){setProfile(null);setSchedule([]);setGameState({state:"off",game:null});setActiveGame(null);setFeeling(null);setFocus(null);setGameResult(null);go("onboard-welcome");return;}
    if(mode==="pre"){const g=schedule.find(g=>g.date.getTime()>Date.now())||schedule[1];setActiveGame(g);go("pre-feeling")}
    else if(mode==="post"){setActiveGame(schedule[0]);go("lock")}
    else go("home");
  };

  const screens={
    "onboard-welcome":<OnboardingWelcome onNext={()=>go("onboard-team")}/>,
    "onboard-team":<OnboardingTeam onNext={(n,l)=>{setProfile({teamName:n,league:l});go("onboard-schedule")}} onBack={()=>go("onboard-welcome")}/>,
    "onboard-schedule":<OnboardingSchedule teamName={profile?.teamName||""} league={profile?.league||""} onDone={completeSetup} onBack={()=>go("onboard-team")}/>,
    home:<HomeScreen profile={profile||{teamName:"My Team",league:"AAU"}} schedule={schedule} gameState={gameState} onPreGame={startPre} onPostGame={startPost} onDemoSwitch={()=>setShowDemo(true)}/>,
    "pre-feeling":<PreFeelingScreen game={activeGame} onSelect={f=>{setFeeling(f);go("pre-focus")}} onBack={goHome}/>,
    "pre-focus":<FocusScreen onSelect={f=>{setFocus(f);go("pre-breathe")}} onBack={()=>go("pre-feeling")}/>,
    "pre-breathe":<BreathingScreen focus={focus} onComplete={goHome} onBack={()=>go("pre-focus")}/>,
    lock:<LockScreen game={activeGame} onUnlock={()=>go("post-feeling")}/>,
    "post-feeling":<PostFeelingScreen onSelect={r=>{setGameResult(r);go("post-reflect")}} onBack={()=>go("lock")}/>,
    "post-reflect":<ReflectionScreen gameResult={gameResult} onNext={()=>go("post-story")} onBack={()=>go("post-feeling")}/>,
    "post-story":<StoryScreen gameResult={gameResult} onNext={()=>go("post-mind")} onBack={()=>go("post-reflect")}/>,
    "post-mind":<MindScreen onComplete={()=>go("unlock")} onBack={()=>go("post-story")}/>,
    unlock:<UnlockScreen onDone={goHome}/>,
  };

  return <div style={S.app}>{screens[screen]}{showDemo&&<DemoSwitcher onSelect={handleDemo} onClose={()=>setShowDemo(false)}/>}</div>;
}
