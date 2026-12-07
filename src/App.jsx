import React, { useEffect, useState, useId, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Asterisk, Plus, X, Menu, Sparkles, ImagePlus, LayoutGrid, Palette, Printer, Share2, Users, LogOut, StickyNote, Type, Trash2, Check, ArrowLeft } from 'lucide-react';

const projects = [
  { n: '01', name: 'Soft rebellion', type: 'IDENTITY / ART DIRECTION', year: '2025', tone: 'project-lilac', shape: '✳', desc: 'A little louder. A lot more human.', visual: 'SR', brief: 'Create a visual identity for a modern community brand that wants to feel expressive without becoming inaccessible.', direction: 'Build a confident, human identity around expressive type, a flexible graphic mark and a colour system that can shift between bold and warm.', deliverables: ['Brand personality and positioning', 'Logo and visual identity direction', 'Colour and typography system', 'Sample social and digital applications'], focus: 'Making a distinctive identity feel coherent across every touchpoint.' },
  { n: '02', name: 'Good things grow', type: 'CAMPAIGN / DIGITAL', year: '2025', tone: 'project-sky', shape: '✿', desc: 'Making room for a brighter kind of everyday.', visual: 'grow', brief: 'Imagine a feel-good lifestyle campaign that needs to turn a simple positive message into a recognisable digital moment.', direction: 'Use optimistic art direction, organic shapes and modular layouts to make campaign content feel lively, consistent and easy to adapt.', deliverables: ['Campaign concept and message hierarchy', 'Art direction and graphic language', 'Responsive landing-page concept', 'Social content layout directions'], focus: 'Translating one central idea into a family of connected digital assets.' },
  { n: '03', name: 'Off the menu', type: 'STRATEGY / EXPERIENCE', year: '2024', tone: 'project-peach', shape: '◒', desc: 'A fresh take on doing things differently.', visual: 'OTM', brief: 'Explore how a food and culture concept could make discovery feel more personal than browsing a standard menu.', direction: 'Reframe the experience around moods and cravings, with clear navigation, playful copy and a visual system that supports quick decisions.', deliverables: ['Experience concept and user journey', 'Content structure and navigation', 'Interface direction and key screens', 'Interaction and responsive behaviour notes'], focus: 'Pairing a playful concept with a practical, easy-to-use experience.' }
];

const services = [
  ['01', 'Brand worlds', 'Identity, strategy, art direction, the whole lovely universe.'],
  ['02', 'Digital playgrounds', 'Websites and digital experiences with a pulse.'],
  ['03', 'Campaigns & culture', 'Ideas that travel, connect and stay with people.'],
  ['04', 'Wild cards', 'The wonderfully weird things we haven’t named yet.']
];

const balloonPalette={pink:{base:'#f52a91',dark:'#85004c',light:'#ffd5eb',mid:'#ff82c3'},yellow:{base:'#ffc928',dark:'#a75a00',light:'#fff5b8',mid:'#ffdf68'},lilac:{base:'#9060ff',dark:'#4020a8',light:'#e3d5ff',mid:'#b99aff'},aqua:{base:'#13c9c2',dark:'#006b75',light:'#c9fffb',mid:'#72eee1'}};
function BalloonCreature({type='dog',className='',color='pink',label}){
 const [popped,setPopped]=useState(false);const [burst,setBurst]=useState(0);const p=balloonPalette[color];const reactId=useId();const idKey=type+'-'+color+'-'+reactId.replace(/:/g,'');
 const pop=()=>{if(popped)return;setPopped(true);setBurst(v=>v+1);window.setTimeout(()=>setPopped(false),720);};
 const defs=<defs>
  <linearGradient id={'latex-'+idKey} x1="0" y1="0" x2="1" y2="1"><stop stopColor={p.light}/><stop offset=".16" stopColor={p.mid}/><stop offset=".43" stopColor={p.base}/><stop offset=".72" stopColor={p.dark}/><stop offset="1" stopColor={p.mid}/></linearGradient>
  <linearGradient id={'shine-'+idKey} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#fff" stopOpacity=".95"/><stop offset=".35" stopColor="#fff" stopOpacity=".35"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
  <filter id={'shadow-'+idKey} x="-35%" y="-35%" width="170%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
 </defs>;
 const tube=(d,w=23)=><g key={d}><path d={d} fill="none" stroke={p.dark} strokeWidth={w+5} strokeLinecap="round" strokeLinejoin="round" opacity=".3"/><path d={d} fill="none" stroke={'url(#latex-'+idKey+')'} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/><path d={d} fill="none" stroke={'url(#shine-'+idKey+')'} strokeWidth={Math.max(3,w*.16)} strokeLinecap="round" strokeLinejoin="round" opacity=".95"/></g>;
 const joint=(x,y,r=8)=><g key={x+'-'+y}><circle cx={x} cy={y} r={r+2} fill={p.dark} opacity=".7"/><circle cx={x} cy={y} r={r} fill={'url(#latex-'+idKey+')'}/><ellipse cx={x-r*.25} cy={y-r*.45} rx={r*.25} ry={r*.5} fill="#fff" opacity=".65"/></g>;
 let art;
 if(type==='dog')art=<>
  <ellipse cx="170" cy="232" rx="105" ry="10" fill="#241333" opacity=".14" filter={'url(#shadow-'+type+')'}/>
  <g className="creature-tail">{tube("M83 151 C49 142 43 115 55 91 Q65 70 82 83",24)}</g>
  {tube("M88 151 C111 128 151 128 183 146",34)}{tube("M111 163 Q101 190 87 218",25)}{tube("M158 165 Q164 190 178 218",25)}{tube("M183 146 Q211 137 222 105",28)}
  {tube("M221 104 Q200 75 216 51 Q230 30 252 43 Q270 54 255 81",25)}{tube("M252 81 Q282 69 299 89 Q311 105 291 117 Q278 124 264 113",23)}{tube("M232 46 Q244 20 264 31 Q282 41 270 63 Q264 74 251 82",22)}
  {[[88,151,10],[183,146,11],[222,105,9],[255,81,9],[264,113,8],[87,218,7],[178,218,7]].map(v=>joint(...v))}
  <circle cx="289" cy="96" r="3.4" fill={p.dark}/><path d="M296 108q-7 5-13 0" fill="none" stroke={p.dark} strokeWidth="2" strokeLinecap="round"/>
 </>;
 if(type==='giraffe')art=<>
  <ellipse cx="174" cy="235" rx="86" ry="9" fill="#241333" opacity=".13" filter={'url(#shadow-'+type+')'}/>
  {tube("M91 174 Q124 151 161 169 Q185 182 205 166",34)}{tube("M112 183 Q103 207 96 222",23)}{tube("M177 181 Q187 203 195 222",23)}
  {tube("M204 166 Q220 129 219 88 Q217 61 232 47",27)}{tube("M232 47 Q214 32 219 19 Q224 7 238 18 Q251 4 261 17 Q268 31 250 45",20)}
  {tube("M232 46 Q243 34 253 43",17)}{tube("M250 46 Q275 41 286 58 Q292 73 274 82",19)}{tube("M91 174 Q68 160 66 138 Q66 122 78 116",20)}
  {[[91,174,10],[161,169,10],[205,166,10],[219,88,9],[232,47,8],[250,46,8],[274,82,7],[96,222,7],[195,222,7]].map(v=>joint(...v))}
  <circle cx="278" cy="59" r="3" fill={p.dark}/><g fill={p.dark} opacity=".65"><circle cx="130" cy="157" r="5"/><circle cx="151" cy="181" r="4"/><circle cx="187" cy="158" r="5"/><circle cx="220" cy="122" r="4"/></g>
 </>;
 if(type==='flower')art=<>
  <ellipse cx="170" cy="231" rx="64" ry="8" fill="#241333" opacity=".12" filter={'url(#shadow-'+type+')'}/>
  {tube("M170 145 Q174 178 169 213",18)}{tube("M169 187 Q142 171 128 183",14)}{tube("M169 187 Q197 170 211 182",14)}
  {tube("M170 145 C143 130 118 116 128 91 C137 69 162 80 170 111 C178 80 203 69 213 91 C224 116 198 132 170 145",22)}
  {tube("M170 145 C146 163 119 153 124 131 C129 112 151 117 170 145",20)}{tube("M170 145 C194 163 221 153 216 131 C211 112 189 117 170 145",20)}
  {[[170,145,13],[128,91,8],[213,91,8],[124,131,8],[216,131,8],[169,213,6]].map(v=>joint(...v))}
  <circle cx="170" cy="145" r="10" fill="#ffe45e" stroke={p.dark} strokeWidth="3"/>
 </>;
 if(type==='sword')art=<>
  <ellipse cx="170" cy="232" rx="55" ry="8" fill="#241333" opacity=".12" filter={'url(#shadow-'+type+')'}/>
  {tube("M170 205 Q165 161 170 116 Q174 73 170 35",25)}{tube("M170 125 Q136 102 111 84 Q95 72 105 61 Q117 50 132 67 Q153 91 170 96",20)}
  {tube("M170 125 Q204 102 229 84 Q245 72 235 61 Q223 50 208 67 Q187 91 170 96",20)}{tube("M170 205 Q145 218 151 232 Q158 245 170 231 Q182 245 189 232 Q195 218 170 205",18)}
  {[[170,125,10],[170,205,9],[105,61,7],[235,61,7],[170,35,8]].map(v=>joint(...v))}
 </>;
 return <button type="button" className={'balloon-creature creature-'+type+' '+className+(popped?' creature-popped':'')} onClick={pop} aria-label={label||('Pop the balloon '+type)} key={burst}>
  {!popped?<svg viewBox="0 0 340 255" aria-hidden="true">{defs}{art}</svg>:<span className="creature-pop">POP!</span>}
 </button>;
}
function BalloonDog({className=''}){return <BalloonCreature type="dog" className={className} color="pink" label="Pop the pink balloon dog"/>;}

function MonsterPal({className=''}) {
  return <div className={`monster-pal ${className}`} aria-hidden="true">
    <svg viewBox="0 0 220 210">
      <defs>
        <linearGradient id="ghostGoo" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f2fff0"/><stop offset=".42" stopColor="#a9f1df"/><stop offset="1" stopColor="#65cbb9"/></linearGradient>
        <linearGradient id="ghostShine" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#fff" stopOpacity=".9"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      </defs>
      <ellipse cx="112" cy="196" rx="55" ry="8" fill="#241333" opacity=".13"/>
      <path d="M43 159C29 141 34 119 42 103 34 77 51 48 77 43 87 20 112 18 127 35 154 29 179 48 178 75 197 95 189 126 177 141 182 163 163 176 151 165 137 185 121 171 108 184 91 199 78 177 68 171 57 180 43 173 43 159Z" fill="url(#ghostGoo)" stroke="#241333" strokeWidth="7" strokeLinejoin="round"/>
      <path d="M70 49Q58 25 75 14Q94 25 91 42M142 38Q150 12 169 17Q176 35 158 51" fill="#a9f1df" stroke="#241333" strokeWidth="7" strokeLinejoin="round"/>
      <ellipse cx="87" cy="91" rx="17" ry="23" fill="#fff8e9" stroke="#241333" strokeWidth="5"/>
      <ellipse cx="143" cy="87" rx="14" ry="20" fill="#fff8e9" stroke="#241333" strokeWidth="5"/>
      <ellipse cx="92" cy="97" rx="6" ry="9" fill="#241333"/><ellipse cx="147" cy="92" rx="5" ry="8" fill="#241333"/>
      <path d="M104 126q14 13 29-2" fill="none" stroke="#241333" strokeWidth="6" strokeLinecap="round"/>
      <path d="M57 66q10-12 23-9M133 52q12-8 22 1" fill="none" stroke="url(#ghostShine)" strokeWidth="8" strokeLinecap="round"/>
      <path d="M54 153q-9 17-20 9m119 3q8 15 20 5" fill="none" stroke="#241333" strokeWidth="7" strokeLinecap="round"/>
      <circle cx="63" cy="117" r="4" fill="#65cbb9"/><circle cx="165" cy="116" r="4" fill="#65cbb9"/>
    </svg>
    <span>BOO, BUT MAKE IT NICE</span>
  </div>;
}
function Brochure() {
  const [open,setOpen]=useState(false);
  const [spread,setSpread]=useState(0);
  const [direction,setDirection]=useState('next');
  const [turning,setTurning]=useState(false);
  const pages=[
    [
      {tag:'01 / WHO WE ARE',title:<>A creative<br/><em>playground.</em></>,copy:'MOOD is a concept studio exploring the space where design, technology and imagination meet.',art:'✳',tone:'book-lilac'},
      {tag:'02 / WHAT WE BELIEVE',title:<>Feeling is<br/>the <em>starting point.</em></>,copy:'Good ideas should make you curious, make you smile, or make you see something familiar in a new way.',art:'✿',tone:'book-lime'}
    ],
    [
      {tag:'03 / WHAT WE CREATE',title:<>Worlds with<br/><em>personality.</em></>,copy:'Brand identities, playful websites, digital experiences, campaigns and experiments that invite people in.',art:'◎',tone:'book-coral'},
      {tag:'04 / HOW WE WORK',title:<>Think it.<br/><em>Make it real.</em></>,copy:'We explore the question, shape the idea, design the details, build the experience and keep making it better.',art:'↗',tone:'book-paper'}
    ],
    [
      {tag:'05 / THE MOOD UNIVERSE',title:<>A little weird.<br/><em>On purpose.</em></>,copy:'Meet curious characters, tactile interactions, unexpected colour and tiny details made to be discovered.',art:'☻',tone:'book-aqua'},
      {tag:'06 / WHO IT IS FOR',title:<>For the<br/><em>idea people.</em></>,copy:'For businesses with a story to tell, creators with a world to share, and anyone who thinks a little differently.',art:'✳',tone:'book-pink'}
    ],
    [
      {tag:'07 / YOUR TURN',title:<>Got an idea<br/><em>stirring?</em></>,copy:'Bring the half-formed thought, the big what-if or the beautifully strange brief. This is where we start imagining.',art:'↗',tone:'book-lime'},
      {tag:'BACK COVER',title:<>MAKE SOME<br/><em>MOOD.</em></>,copy:'An independent creative concept. Built with curiosity, colour and a little bit of chaos.',art:'M®',tone:'book-cover-back'}
    ]
  ];
  const turn=(dir)=>{
    if(turning)return;
    const target=Math.max(0,Math.min(pages.length-1,spread+(dir==='next'?1:-1)));
    if(target===spread)return;
    setDirection(dir);
    setTurning(true);
    window.setTimeout(()=>{setSpread(target);setTurning(false)},560);
  };
  const close=()=>{setOpen(false);setSpread(0);setDirection('next')};
  return <div className={`fieldbook-scene ${open?'fieldbook-open':''}`}>
    <div className="fieldbook-shadow"/>
    {!open ? <button className="fieldbook-closed" onClick={()=>setOpen(true)} aria-label="Open the MOOD field guide">
      <span className="fieldbook-cover-kicker">THE CREATIVE FIELD GUIDE · VOL. 01</span>
      <span className="fieldbook-cover-title">MOOD<em>®</em></span>
      <span className="fieldbook-cover-art">✳</span>
      <span className="fieldbook-cover-line">A LITTLE WEIRD. A LOT CREATIVE.</span>
      <span className="fieldbook-open-prompt">OPEN THE BOOK <ArrowUpRight size={17}/></span>
      <span className="fieldbook-cover-spine"/>
    </button> : <>
      <div className={`fieldbook-spread turn-${direction} ${turning ? "is-turning" : ""}`} key={spread}>
        <article className={`fieldbook-page fieldbook-page-left ${pages[spread][0].tone}`}>
          <span className="mono tiny">{pages[spread][0].tag}</span>
          <div className="fieldbook-page-art">{pages[spread][0].art}</div>
          <h3>{pages[spread][0].title}</h3>
          <p>{pages[spread][0].copy}</p>
          <span className="fieldbook-page-number mono">{String(spread*2+1).padStart(2,'0')}</span>
        </article>
        <article className={`fieldbook-page fieldbook-page-right ${pages[spread][1].tone}`}>
          <span className="mono tiny">{pages[spread][1].tag}</span>
          <div className="fieldbook-page-art">{pages[spread][1].art}</div>
          <h3>{pages[spread][1].title}</h3>
          <p>{pages[spread][1].copy}</p>
          <span className="fieldbook-page-number mono">{String(spread*2+2).padStart(2,'0')}</span>
        </article>
      </div>
      <div className="fieldbook-controls">
        <button onClick={()=>turn('prev')} disabled={spread===0||turning} aria-label="Turn to previous pages"><ArrowUpRight className="fieldbook-prev-icon"/></button>
        <span className="mono tiny">SPREAD {String(spread+1).padStart(2,'0')} / 04</span>
        <button onClick={()=>turn('next')} disabled={spread===pages.length-1||turning} aria-label="Turn to next pages"><ArrowUpRight/></button>
        <button className="fieldbook-close" onClick={close} aria-label="Close the book"><X size={16}/> CLOSE</button>
      </div>
    </>}
    <div className="fieldbook-hint"><span className="hint-dot"/>{open?'Turn the pages to explore. Close the book whenever you like.':'One cover. A whole little world inside. Click to open.'}</div>
  </div>;
}

function DitherBurst(){
  const canvasRef=useRef(null);
  useEffect(()=>{
    const canvas=canvasRef.current,host=canvas?.parentElement;
    if(!canvas||!host)return;
    const ctx=canvas.getContext('2d');
    const colors=['#737495','#A9B68C','#C7D0A2','#D7E5A0','#554638','#E7DDC6'];
    let particles=[],raf=0;
    const resize=()=>{const r=host.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);canvas.style.width=r.width+'px';canvas.style.height=r.height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);};
    const animate=()=>{raf=0;ctx.clearRect(0,0,canvas.width,canvas.height);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.055;p.vx*=.985;p.life--;ctx.globalAlpha=Math.min(1,p.life/18);ctx.fillStyle=p.color;ctx.fillRect(Math.round(p.x/p.size)*p.size,Math.round(p.y/p.size)*p.size,p.size,p.size);});ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(animate);};
    const burst=e=>{const r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(let i=0;i<54;i++){const angle=Math.random()*Math.PI*2,speed=1.2+Math.random()*5;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-1.2,size:2+Math.random()*5,life:34+Math.random()*28,color:colors[Math.floor(Math.random()*colors.length)]});}if(!raf)animate();};
    resize();host.addEventListener('pointerenter',burst);host.addEventListener('click',burst);window.addEventListener('resize',resize);
    return()=>{host.removeEventListener('pointerenter',burst);host.removeEventListener('click',burst);window.removeEventListener('resize',resize);if(raf)cancelAnimationFrame(raf);};
  },[]);
  return <canvas ref={canvasRef} className="dither-canvas" aria-hidden="true"/>;
}


const processSteps=[
 {n:'01',title:'Find the feeling',label:'LISTEN + DISCOVER',copy:'We start with the why. The people, the problem, the odd little detail that makes the idea worth chasing.',mark:'?',tone:'process-lilac'},
 {n:'02',title:'Make a little mess',label:'EXPLORE + IMAGINE',copy:'Sketches, references, wild directions and happy accidents. We explore before we settle.',mark:'✳',tone:'process-lime'},
 {n:'03',title:'Give it a shape',label:'DESIGN + DEFINE',copy:'The strongest idea gets a clear voice, a visual world and details that all belong together.',mark:'◈',tone:'process-pink'},
 {n:'04',title:'Bring it to life',label:'BUILD + PLAY',copy:'We turn the thinking into something real: a brand, a website or an experience people can actually use.',mark:'↗',tone:'process-coral'}
];
const moodFriends=[
 {name:'GLOOP',role:'THE IDEA SPARK',line:'Has twelve ideas before breakfast. At least three are surprisingly good.',color:'lime',face:'✳'},
 {name:'MISO',role:'THE DETAIL DETECTIVE',line:'Notices the tiny things. The spacing, the rhythm, the one pixel that feels off.',color:'pink',face:'☻'},
 {name:'BEEP',role:'THE HAPPY ACCIDENT',line:'Likes pushing buttons, testing the strange option and seeing what happens.',color:'lilac',face:'◉'}
];
function MoodUniverse(){
 const [active,setActive]=useState(0);
 const friend=moodFriends[active];
 return <section className="universe section-pad" id="universe">
  <div className="section-kicker mono"><span>07 / THE MOOD UNIVERSE</span><span>ODD LITTLE THINGS LIVE HERE <Asterisk size={16}/></span></div>
  <div className="universe-heading"><h2>Meet the<br/><em>mood-makers.</em></h2><p>A tiny cast of curious characters<br/>from our very own creative corner.</p></div>
  <div className="universe-stage">
   <div className="universe-character" aria-live="polite">
    <div className={`universe-orbit orbit-${active}`}><span className="universe-spark universe-spark-one">✳</span><span className="universe-spark universe-spark-two">✦</span>
     <div className={`universe-creature creature-${friend.color}`}><span className="creature-eyes">••</span><span className="creature-smile">⌣</span><span className="creature-feet">⌁　⌁</span></div>
    </div>
   </div>
   <div className="universe-info">
    <span className="mono tiny">{friend.role}</span>
    <h3>{friend.name}<span>®</span></h3>
    <p>{friend.line}</p>
    <div className="universe-picker" aria-label="Choose a MOOD character">
     {moodFriends.map((item,index)=><button key={item.name} className={active===index?'active':''} onClick={()=>setActive(index)} aria-pressed={active===index}><span>{String(index+1).padStart(2,'0')}</span>{item.name}<i>{item.face}</i></button>)}
    </div>
    <span className="mono tiny universe-footnote">ORIGINAL CHARACTERS. UNNECESSARILY BIG PERSONALITIES.</span>
   </div>
  </div>
  <div className="universe-bottom mono"><span>NO LORE TO MEMORISE. JUST GOOD ENERGY.</span><span>MORE STRANGE THINGS SOON ↗</span></div>
 </section>;
}


function CreatorSpace({ user, onSignOut }) {
  const [boards,setBoards]=useState(()=>{try{return JSON.parse(localStorage.getItem('mood-creator-boards')||'null')||[{id:'board-wild',title:'A little visual rebellion',description:'Colour, texture and ideas worth keeping.',items:[{id:'sample-1',kind:'note',text:'A visual world should feel like a place, not just a palette.',color:'#dfff78'},{id:'sample-2',kind:'swatch',color:'#7652ff',name:'Electric lilac'},{id:'sample-3',kind:'swatch',color:'#ff8bc9',name:'Bubblegum pink'},{id:'sample-4',kind:'note',text:'Start with a feeling. Then find the shapes, type and details that express it.',color:'#ded1ff'}]}]}catch{return []}});
  const [activeId,setActiveId]=useState('board-wild');
  const [newBoard,setNewBoard]=useState('');
  const [imageUrl,setImageUrl]=useState('');
  const [noteText,setNoteText]=useState('');
  const [inviteEmail,setInviteEmail]=useState('');
  const [invites,setInvites]=useState([]);
  const [briefOpen,setBriefOpen]=useState(false);
  const [brief,setBrief]=useState({name:'',type:'Brand identity',goal:'',audience:'',feeling:''});
  const [briefSent,setBriefSent]=useState(false);
  const [toast,setToast]=useState('');
  const [dragId,setDragId]=useState(null);
  const active=boards.find(b=>b.id===activeId)||boards[0];
  useEffect(()=>{try{localStorage.setItem('mood-creator-boards',JSON.stringify(boards))}catch{setToast('Storage is full. Try smaller image files.')}},[boards]);
  const notify=(message)=>{setToast(message);window.setTimeout(()=>setToast(''),2600)};
  const updateItems=(items)=>setBoards(prev=>prev.map(b=>b.id===active?.id?{...b,items}:b));
  const addBoard=(e)=>{e.preventDefault();const title=newBoard.trim();if(!title)return;const board={id:'board-'+Date.now(),title,description:'A fresh space for a new direction.',items:[]};setBoards(prev=>[board,...prev]);setActiveId(board.id);setNewBoard('');notify('Your new board is ready.')};
  const addItem=(item)=>{if(!active)return;updateItems([...(active.items||[]),{...item,id:'item-'+Date.now()+Math.random().toString(16).slice(2)}])};
  const addImageUrl=(e)=>{e.preventDefault();if(!imageUrl.trim())return;addItem({kind:'image',src:imageUrl.trim(),caption:'Visual reference'});setImageUrl('');notify('Image added to your board.')};
  const uploadFiles=(files)=>Array.from(files||[]).filter(file=>file.type.startsWith('image/')).forEach(file=>{const reader=new FileReader();reader.onload=()=>addItem({kind:'image',src:reader.result,caption:file.name});reader.readAsDataURL(file)});
  const addNote=(e)=>{e.preventDefault();if(!noteText.trim())return;addItem({kind:'note',text:noteText.trim(),color:'#fff0d9'});setNoteText('');notify('Note pinned to your board.')};
  const addSwatch=(color)=>addItem({kind:'swatch',color,name:'New colour'});
  const removeItem=(id)=>updateItems(active.items.filter(item=>item.id!==id));
  const reorder=(targetId)=>{if(!dragId||dragId===targetId)return;const items=[...active.items];const from=items.findIndex(i=>i.id===dragId),to=items.findIndex(i=>i.id===targetId);if(from<0||to<0)return;const [moved]=items.splice(from,1);items.splice(to,0,moved);updateItems(items);setDragId(null)};
  const invite=(e)=>{e.preventDefault();if(!inviteEmail.trim())return;setInvites(prev=>[...prev,inviteEmail.trim()]);setInviteEmail('');notify('Invite added to this demo team list.')};
  const share=async()=>{const url=window.location.href.split('#')[0]+'#creator-space/'+active?.id;try{await navigator.clipboard.writeText(url);notify('Board link copied. Connect a backend to enable real team access.')}catch{notify('Copy is unavailable in this browser.')}};
  const submitBrief=(e)=>{e.preventDefault();setBriefSent(true)};
  return <div className="creator-app" id="creator-space">
    <aside className="creator-sidebar">
      <button className="creator-brand" onClick={()=>setActiveId(boards[0]?.id)}><MoodLogo/><small>CREATOR SPACE</small></button>
      <div className="creator-side-label">WORKSPACE</div>
      <button className="creator-side-link active"><LayoutGrid size={17}/> My boards</button>
      <button className="creator-side-link" onClick={()=>setBriefOpen(true)}><Type size={17}/> Project brief</button>
      <div className="creator-side-label creator-boards-label">YOUR BOARDS <span>{boards.length}</span></div>
      <div className="creator-board-list">{boards.map(board=><button key={board.id} className={active?.id===board.id?'creator-board-link selected':'creator-board-link'} onClick={()=>setActiveId(board.id)}><span className="creator-board-dot"/> {board.title}</button>)}</div>
      <form className="creator-new-board" onSubmit={addBoard}><input aria-label="New board name" value={newBoard} onChange={e=>setNewBoard(e.target.value)} placeholder="Name a new board…"/><button aria-label="Create board" type="submit"><Plus size={17}/></button></form>
      <div className="creator-sidebar-bottom"><span className="creator-avatar">{(user.name||user.email||'C').slice(0,1).toUpperCase()}</span><div><strong>{user.name||'Creator'}</strong><small>{user.email}</small></div><button onClick={onSignOut} title="Sign out" aria-label="Sign out"><LogOut size={17}/></button></div>
    </aside>
    <main className="creator-main">
      <header className="creator-topbar"><div><span className="creator-eyebrow">YOUR PRIVATE CREATIVE CORNER</span><h1>Make room for <em>ideas.</em></h1></div><div className="creator-top-actions"><button className="creator-brief-button" onClick={()=>setBriefOpen(true)}>NEW PROJECT BRIEF <ArrowUpRight size={15}/></button><button className="creator-signout-mobile" onClick={onSignOut}><LogOut size={16}/></button></div></header>
      <section className="creator-welcome"><div><span className="creator-eyebrow">GOOD TO SEE YOU, {((user.name||'CREATOR').split(' ')[0]).toUpperCase()} ✳</span><h2>What's the <em>feeling</em> today?</h2><p>Collect references, pin down a direction and let the good ideas find each other.</p></div><div className="creator-welcome-mark">✳</div></section>
      <div className="creator-board-heading"><div><span className="creator-eyebrow">CURRENT CANVAS</span><h2>{active?.title||'Your first moodboard'}</h2><p>{active?.description||'Start collecting the pieces of an idea.'}</p></div><div className="creator-board-actions"><button onClick={share}><Share2 size={16}/> SHARE</button><button onClick={()=>window.print()}><Printer size={16}/> PRINT / PDF</button></div></div>
      <section className="creator-tools">
        <form className="creator-tool-form creator-image-form" onSubmit={addImageUrl}><LinkIconFallback/><input aria-label="Image URL" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="Paste an image URL…"/><button type="submit">ADD IMAGE</button></form>
        <label className="creator-upload"><ImagePlus size={17}/> UPLOAD IMAGES<input type="file" accept="image/*" multiple onChange={e=>uploadFiles(e.target.files)}/></label>
        <form className="creator-tool-form creator-note-form" onSubmit={addNote}><StickyNote size={17}/><input aria-label="Sticky note text" value={noteText} onChange={e=>setNoteText(e.target.value)} placeholder="Write a quick note…"/><button type="submit">PIN NOTE</button></form>
        <div className="creator-palette-tool"><Palette size={17}/><span>QUICK COLOUR</span>{['#d6ff00','#7652ff','#ff5d5d','#ff9bd2','#b7d4ff','#241333'].map(c=><button key={c} style={{background:c}} onClick={()=>addSwatch(c)} aria-label={'Add colour '+c}/>)}</div>
      </section>
      <div className="creator-canvas-meta"><span>{active?.items?.length||0} PIECES ON THIS BOARD</span><span>DRAG CARDS TO REARRANGE ↗</span></div>
      <section className="creator-canvas" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();uploadFiles(e.dataTransfer.files)}}>
        {active?.items?.length?active.items.map((item,index)=><article key={item.id} className={'creator-piece creator-piece-'+item.kind} draggable onDragStart={()=>setDragId(item.id)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.stopPropagation();reorder(item.id)}} onDragEnd={()=>setDragId(null)}>
          <button className="creator-piece-remove" onClick={()=>removeItem(item.id)} aria-label="Remove item"><Trash2 size={14}/></button>
          {item.kind==='image'?<><img src={item.src} alt={item.caption||'Moodboard reference'}/><span className="creator-piece-caption">{item.caption}</span></>:item.kind==='swatch'?<><div className="creator-swatch" style={{background:item.color}}/><span className="creator-piece-caption">{item.name||'Colour note'} · {item.color}</span></>:<div className="creator-sticky" style={{background:item.color||'#fff0d9'}}><span>✳ NOTE TO SELF</span><p>{item.text}</p></div>}
          <span className="creator-piece-index">{String(index+1).padStart(2,'0')}</span>
        </article>):<div className="creator-empty"><span>✳</span><h3>Your canvas is a blank page.</h3><p>Upload a few images, paste a reference link, pin a note or add a colour swatch to get the ideas moving.</p><label className="creator-empty-upload">ADD YOUR FIRST IMAGES<input type="file" accept="image/*" multiple onChange={e=>uploadFiles(e.target.files)}/></label></div>}
      </section>
      <section className="creator-team-strip"><div className="creator-team-icon"><Users size={21}/></div><div><strong>Good ideas get better together.</strong><p>Invite a teammate to review this direction. Team invitations are shown in this frontend demo.</p></div><form onSubmit={invite}><input type="email" required value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} placeholder="teammate@email.com"/><button type="submit">ADD TEAMMATE <Plus size={14}/></button></form></section>
      {invites.length>0&&<div className="creator-invite-list"><span>TEAM LIST</span>{invites.map(email=><span key={email}><Check size={13}/> {email}</span>)}</div>}
      {briefOpen&&<div className="creator-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget){setBriefOpen(false);setBriefSent(false)}}}><section className="creator-brief-modal" role="dialog" aria-modal="true" aria-labelledby="creator-brief-title"><button className="creator-modal-close" onClick={()=>{setBriefOpen(false);setBriefSent(false)}} aria-label="Close"><X/></button>{briefSent?<div className="creator-brief-success"><span>✳</span><h2>Brief <em>received.</em></h2><p>Your project brief has been submitted in this demo workspace. Connect storage or a team backend to share it across accounts.</p><button onClick={()=>{setBriefOpen(false);setBriefSent(false);setBrief({name:'',type:'Brand identity',goal:'',audience:'',feeling:''})}}>BACK TO THE BOARD</button></div>:<><span className="creator-eyebrow">LET'S GIVE THE IDEA A SHAPE</span><h2 id="creator-brief-title">Start with a <em>feeling.</em></h2><p>Tell us a little about what you're imagining.</p><form className="creator-brief-form" onSubmit={submitBrief}><label>PROJECT NAME<input required value={brief.name} onChange={e=>setBrief({...brief,name:e.target.value})} placeholder="A name for this idea"/></label><label>WHAT ARE YOU MAKING?<select value={brief.type} onChange={e=>setBrief({...brief,type:e.target.value})}><option>Brand identity</option><option>Website / digital experience</option><option>Campaign / content</option><option>Personal creative project</option><option>Something else</option></select></label><label>WHAT SHOULD IT DO?<textarea required value={brief.goal} onChange={e=>setBrief({...brief,goal:e.target.value})} placeholder="The idea, the problem, the big what-if…"/></label><div className="creator-brief-two"><label>WHO IS IT FOR?<input value={brief.audience} onChange={e=>setBrief({...brief,audience:e.target.value})} placeholder="The people you have in mind"/></label><label>WHAT SHOULD IT FEEL LIKE?<input value={brief.feeling} onChange={e=>setBrief({...brief,feeling:e.target.value})} placeholder="Bold, calm, curious…"/></label></div><button className="creator-submit-brief" type="submit">SUBMIT THE BRIEF <ArrowUpRight size={16}/></button></form></>}</section></div>}
      {toast&&<div className="creator-toast" role="status">{toast}</div>}
      <footer className="creator-footer"><span>MOOD® — MAKE ROOM FOR THE UNEXPECTED.</span><button onClick={onSignOut}>SIGN OUT <LogOut size={14}/></button></footer>
    </main>
  </div>;
}
function MoodLogo({className=''}){return <span className={`mood-logo ${className}`} aria-label="MOOD"><span className="mood-letter mood-m">m</span><span className="mood-letter mood-o mood-o-one">o</span><span className="mood-letter mood-o mood-o-two">o</span><span className="mood-letter mood-d">d</span><span className="mood-face-eyes" aria-hidden="true"/><span className="mood-face-smile" aria-hidden="true"/><span className="mood-logo-reg">®</span></span>;}
function LinkIconFallback(){return <span className="creator-link-symbol">↗</span>;}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [creatorUser, setCreatorUser] = useState(null);
  const [authForm, setAuthForm] = useState({name:'',email:'',password:''});
  const [authError, setAuthError] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? (window.scrollY / range) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const move = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const submitAuth = (e) => { e.preventDefault(); setAuthError(''); if(!authForm.email.trim() || !authForm.password.trim() || (authMode==='signup' && !authForm.name.trim())) { setAuthError('Please complete every required field.'); return; } setCreatorUser({name:authForm.name.trim()||authForm.email.split('@')[0],email:authForm.email.trim()}); setSignInOpen(false); setAuthForm({name:'',email:'',password:''}); };
  if(creatorUser) return <CreatorSpace user={creatorUser} onSignOut={()=>setCreatorUser(null)}/>;
  return <div className="site-shell">
    <div className="floating-balloon-layer" aria-label="Floating balloon decorations">
      <BalloonCreature type="flower" color="pink" className="fixed-balloon fixed-balloon-left" label="Pop the pink balloon flower"/>
      <BalloonCreature type="giraffe" color="yellow" className="fixed-balloon fixed-balloon-right" label="Pop the yellow balloon giraffe"/>
    </div>
    <div className="reading-progress" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
    <div className="grain" /><svg className="effect-defs" aria-hidden="true" focusable="false"><filter id="mood-liquid" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".012 .025" numOctaves="2" seed="8" result="warp"><animate attributeName="baseFrequency" dur="8s" values=".012 .025;.025 .012;.012 .025" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="warp" xChannelSelector="R" yChannelSelector="G" scale="18"/></filter></svg>
    <header className={scrolled ? 'header header-scrolled' : 'header'}>
      <a href="#top" className="wordmark" onClick={closeMenu}><MoodLogo/></a>
      <span className="header-note">INDEPENDENT CREATIVE STUDIO <i>✳</i> AVAILABLE FOR GOOD IDEAS</span>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#about" onClick={closeMenu}>ABOUT</a><a href="#work" onClick={closeMenu}>WORK</a><a href="#services" onClick={closeMenu}>CAPABILITIES</a><a href="#craft" onClick={closeMenu}>THE CRAFT</a><a href="#toolkit" onClick={closeMenu}>TOOLKIT</a><a href="#process" onClick={closeMenu}>PROCESS</a><a href="#universe" onClick={closeMenu}>UNIVERSE</a><a href="#faq" onClick={closeMenu}>FAQ</a><a href="#contact" onClick={closeMenu}>SAY HELLO <ArrowUpRight size={13}/></a>
      </nav>
      <button className="creator-entry" onClick={()=>{setAuthMode('signin');setSignInOpen(true)}}><span className="creator-entry-label">CREATOR SPACE</span><span className="creator-entry-signin">SIGN IN</span><ArrowUpRight size={14}/></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        
        <div className="hero-title-wrap">
          
          <h1 className="hero-title"><span className="title-line">MAKE SOME</span><span className="title-line title-second"><em>MOOD</em><span className="registered">®</span><span className="title-period">.</span></span></h1>
        </div>
        <div className="hero-sticker"><span>IDEAS</span><strong>WITH<br/>FEELING</strong><i>↘</i></div>
        <MonsterPal className="hero-monster" />
        
        <div className="hero-bottom">
          <p>We turn curious thoughts into<br/><em>things worth feeling.</em></p>
          <a className="round-link" href="#about"><ArrowDown size={20}/><span>SCROLL A LITTLE</span></a>
          <div className="hero-coordinate mono">26° / 80°<br/>GOOD VIBRATIONS</div>
        </div>
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="monster-city-strip" aria-hidden="true"><i/><i/><i/><i/><i/><span>MOOD CITY</span></div>
        <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
      </section>

      <section className="ticker" aria-label="Studio motto"><div className="ticker-track">{Array.from({length: 6}, (_, i) => <span key={i}>GOOD IDEAS FEEL LIKE SOMETHING <b>✳</b> GOOD IDEAS FEEL LIKE SOMETHING <b>✳</b></span>)}</div></section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker mono"><span>01 / THE INTRODUCTION</span><span>PLEASE, COME ON IN <Asterisk size={16}/></span></div>
        <div className="intro-grid">
          <div className="intro-heading"><span className="scribble">HELLO THERE!</span><h2>Not your<br/>usual <em>creative</em><br/>company.</h2></div>
          <div className="intro-copy"><p className="intro-lead">We're here for the <span>what ifs</span>, the why nots and the ideas that make you stop mid-scroll.</p><p>MOOD is an experimental creative concept exploring the meeting point of design, technology and imagination. A playground for visual identities, digital experiences and ideas with personality.</p><a className="text-link" href="#contact">A LITTLE MORE ABOUT US <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="intro-decoration"><span className="doodle-flower">✿</span><span className="doodle-caption mono">GROW WILD / STAY CURIOUS</span></div>
      </section>

      <section className="brochure-section">
        <div className="section-kicker mono"><span>02 / THE MOOD FIELD GUIDE</span><span>TURN A PAGE <Asterisk size={16}/></span></div>
        <div className="brochure-heading"><h2>One little book.<br/><em>A whole mood</em><br/>inside.</h2><p>A pocket-sized introduction<br/>to our creative universe.</p></div>
        <Brochure/>
        <div className="brochure-foot mono"><span>EIGHT PAGES. MANY FEELINGS.</span><span>TAKE YOUR TIME ↗</span></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker mono"><span>03 / A FEW GOOD THINGS</span><span>SELECTED EXPERIMENTS <Asterisk size={16}/></span></div>
        <div className="work-heading"><h2>Made with<br/><em>intention.</em></h2><p>A peek at the kind of<br/>things we love making.</p></div>
        <div className="project-grid">{projects.map((project, i) => <article className="project-card" key={project.n}>
          <div className={`project-art ${project.tone}`} aria-label={`${project.name} concept artwork`}>
            <span className="project-number mono">{project.n} / 03</span><span className="project-shape">{project.shape}</span><span className={`project-visual project-visual-${i}`}>{project.visual}</span><div className="slime-drip-layer" aria-hidden="true"><img className="slime-artwork" src="/slime-drip.svg" alt=""/></div><DitherBurst/><span className="project-open" aria-hidden="true"><ArrowUpRight/></span>
          </div>
          <div className="project-meta"><div><span className="mono tiny">{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p></div><span className="mono tiny">{project.year}</span></div>
          <details className="case-study">
            <summary><span className="mono tiny">EXPLORE THE CONCEPT</span><span className="case-study-toggle">+</span></summary>
            <div className="case-study-body">
              <div className="case-study-intro"><span className="mono tiny">THE BRIEF</span><p>{project.brief}</p></div>
              <div className="case-study-columns">
                <div><span className="mono tiny">CREATIVE DIRECTION</span><p>{project.direction}</p></div>
                <div><span className="mono tiny">WHAT IT INCLUDES</span><ul>{project.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div>
              </div>
              <div className="case-study-focus"><span className="mono tiny">THE DESIGN FOCUS</span><p>{project.focus}</p></div>
              <span className="case-study-disclaimer">SELF-INITIATED CONCEPT · NOT A COMMISSIONED CLIENT PROJECT</span>
            </div>
          </details>
        </article>)}</div>
        <div className="case-note"><span className="mono tiny">A NOTE ON THE WORK</span><p>These are self-initiated concept projects: a way to show how we think, shape a direction and bring a visual idea into a digital experience. The briefs are imagined; the design decisions and explorations are the work.</p></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-kicker mono"><span>04 / THE GOOD STUFF</span><span>WHAT WE BRING TO THE TABLE <Asterisk size={16}/></span></div>
        <div className="services-top"><h2>Many hats.<br/><em>One mood.</em></h2><div className="services-aside"><span className="services-flower">✳</span><p>Big-picture thinkers.<br/>Detail-obsessed makers.<br/>Professional idea people.</p></div></div>
        <div className="service-list">{services.map(([n, title, desc]) => <details className="service-item" key={n}><summary><span className="mono tiny">{n}</span><h3>{title}</h3><span className="service-plus"><Plus/></span></summary><p>{desc}</p></details>)}</div>
      </section>


      
      <section className="craft section-pad" id="craft">
        <div className="section-kicker mono"><span>05 / THE CRAFT BEHIND THE COLOUR</span><span>THOUGHTFUL BY DESIGN <Asterisk size={16}/></span></div>
        <div className="craft-heading"><h2>Playful on the<br/>outside. <em>Solid underneath.</em></h2><p>Good-looking is a start. A useful, considered experience is what makes the work hold up.</p></div>
        <div className="craft-grid">
          <article className="craft-card craft-ui"><span className="mono tiny">01 / EXPERIENCE</span><div className="craft-symbol">⌘</div><h3>UI + UX thinking</h3><p>Clear structure, useful journeys, readable layouts and interfaces that make sense before they try to surprise.</p><ul><li>Information architecture</li><li>Wireframes and page flows</li><li>Visual systems and responsive layouts</li></ul></article>
          <article className="craft-card craft-build"><span className="mono tiny">02 / IMPLEMENTATION</span><div className="craft-symbol">〈/〉</div><h3>Frontend development</h3><p>Turning design into working interfaces with care for the details people feel, even when they don't notice them.</p><ul><li>React and JavaScript</li><li>HTML, CSS and component systems</li><li>Responsive behaviour and interactions</li></ul></article>
          <article className="craft-card craft-detail"><span className="mono tiny">03 / QUALITY</span><div className="craft-symbol">✳</div><h3>Polish + performance</h3><p>Making sure the experience stays usable, quick and consistent beyond the first impressive screen.</p><ul><li>Accessibility-minded patterns</li><li>Performance and cross-device checks</li><li>Maintainable, reusable components</li></ul></article>
        </div>
        <div className="craft-foot"><span className="mono tiny">THE AIM</span><p>Distinctive enough to be remembered.<br/><em>Thoughtful enough to be used.</em></p></div>
      </section>

      <section className="toolkit section-pad" id="toolkit">
        <div className="section-kicker mono"><span>05.5 / THE MOOD TOOLKIT</span><span>TURN THE CARDS <Asterisk size={16}/></span></div>
        <div className="toolkit-heading"><h2>Good design has<br/><em>more than one layer.</em></h2><p>Tap a card. There's more to the work than what you see at first glance.</p></div>
        <div className="flip-grid">
          <details className="flip-card flip-lilac"><summary><div className="flip-inner"><div className="flip-face flip-front"><span className="mono tiny">01 / THE THINKING</span><span className="flip-icon">✳</span><h3>Start with<br/><em>the why.</em></h3><span className="flip-hint">FLIP TO EXPLORE ↗</span></div><div className="flip-face flip-back"><span className="mono tiny">THE FOUNDATION</span><h3>Purpose before pixels.</h3><p>Understand the audience, define the problem and give every creative decision a reason to exist.</p><ul><li>Audience and context</li><li>Goals and content priorities</li><li>Clear experience direction</li></ul><span className="flip-hint">TAP TO TURN BACK ↗</span></div></div></summary></details>
          <details className="flip-card flip-lime"><summary><div className="flip-inner"><div className="flip-face flip-front"><span className="mono tiny">02 / THE LOOK</span><span className="flip-icon">✿</span><h3>Build a visual<br/><em>language.</em></h3><span className="flip-hint">FLIP TO EXPLORE ↗</span></div><div className="flip-face flip-back"><span className="mono tiny">THE IDENTITY</span><h3>Make it recognisable.</h3><p>Bring consistency to the details so the brand feels like itself across screens, formats and moments.</p><ul><li>Typography and colour</li><li>Art direction and layout</li><li>Reusable visual patterns</li></ul><span className="flip-hint">TAP TO TURN BACK ↗</span></div></div></summary></details>
          <details className="flip-card flip-coral"><summary><div className="flip-inner"><div className="flip-face flip-front"><span className="mono tiny">03 / THE FEEL</span><span className="flip-icon">◎</span><h3>Add a little<br/><em>movement.</em></h3><span className="flip-hint">FLIP TO EXPLORE ↗</span></div><div className="flip-face flip-back"><span className="mono tiny">THE INTERACTION</span><h3>Invite people in.</h3><p>Use motion and feedback to make the interface feel responsive, intuitive and enjoyable—not distracting.</p><ul><li>Micro-interactions</li><li>Transitions and feedback</li><li>Accessible interaction states</li></ul><span className="flip-hint">TAP TO TURN BACK ↗</span></div></div></summary></details>
          <details className="flip-card flip-blue"><summary><div className="flip-inner"><div className="flip-face flip-front"><span className="mono tiny">04 / THE BUILD</span><span className="flip-icon">〈/〉</span><h3>Make it<br/><em>work beautifully.</em></h3><span className="flip-hint">FLIP TO EXPLORE ↗</span></div><div className="flip-face flip-back"><span className="mono tiny">THE DELIVERY</span><h3>Details that hold up.</h3><p>Build responsive, maintainable interfaces and check the experience across screen sizes and input methods.</p><ul><li>React and JavaScript</li><li>Responsive frontend</li><li>Quality and usability checks</li></ul><span className="flip-hint">TAP TO TURN BACK ↗</span></div></div></summary></details>
        </div>
        <p className="toolkit-note mono">THE BEST EXPERIENCES FEEL EFFORTLESS. THE THINKING BEHIND THEM ISN'T.</p>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-kicker mono"><span>06 / THE WAY WE WANDER</span><span>OUR CREATIVE PROCESS <Asterisk size={16}/></span></div>
        <div className="process-heading"><h2>From what if<br/>to <em>what's next.</em></h2><p>No mysterious agency jargon.<br/>Just a thoughtful way to make good ideas real.</p></div>
        <div className="process-grid">{processSteps.map(step=><article className={`process-card ${step.tone}`} key={step.n}>
          <div className="process-card-top"><span className="mono tiny">{step.n} / 04</span><span className="process-mark">{step.mark}</span></div>
          <div><span className="mono tiny">{step.label}</span><h3>{step.title}</h3><p>{step.copy}</p></div>
        </article>)}</div>
        <p className="process-note mono">THE STEPS CAN LOOP. THE BEST IDEAS USUALLY DO.</p>
      </section>

      <section className="manifesto">
        <div className="manifesto-top mono"><span>A FRIENDLY REMINDER</span><span>KEEP IT INTERESTING ✳</span></div>
        <p>Less same-same.<br/>More <em>something else.</em></p>
        <div className="manifesto-bottom"><span>MAKE ROOM FOR THE UNEXPECTED.</span><span>THAT'S WHERE THE GOOD STUFF LIVES ↗</span></div>
      </section>

      <MoodUniverse/>


      <section className="good-fit section-pad" id="good-fit">
        <div className="section-kicker mono"><span>08 / THE RIGHT KIND OF CURIOUS</span><span>WHO WE MAKE THINGS FOR <Asterisk size={16}/></span></div>
        <div className="fit-heading"><h2>Good ideas<br/>find <em>their people.</em></h2><p>MOOD is a creative concept for people and teams who want their next digital thing to feel a little less expected.</p></div>
        <div className="fit-grid">
          <article className="fit-card fit-business"><span className="mono tiny">FOR BUSINESSES + TEAMS</span><span className="fit-icon">↗</span><h3>Make your<br/>brand <em>feel alive.</em></h3><p>For teams shaping a new identity, refreshing a website or looking for a more distinctive way to show up.</p><a href="#contact">BRING US YOUR BIG IDEA <ArrowUpRight size={15}/></a></article>
          <article className="fit-card fit-creators"><span className="mono tiny">FOR CREATORS + INDIVIDUALS</span><span className="fit-icon">✳</span><h3>Give that idea<br/>a <em>place to live.</em></h3><p>For independent makers, artists and curious minds with a project that deserves its own little world.</p><a href="#contact">LET'S EXPLORE IT <ArrowUpRight size={15}/></a></article>
        </div>
      </section>
      <section className="faq section-pad" id="faq">
        <div className="section-kicker mono"><span>09 / FAIR QUESTIONS</span><span>NO MYSTERY HERE <Asterisk size={16}/></span></div>
        <div className="faq-layout"><div><h2>A few things<br/><em>you might wonder.</em></h2><p>Still curious? That's a good start.</p></div>
          <div className="faq-list">
            <details><summary>So, what exactly is MOOD?<Plus/></summary><p>MOOD is an experimental creative concept and digital playground. It explores how visual identity, design and frontend experiences can come together with a distinctive personality.</p></details>
            <details><summary>Is MOOD a traditional agency?<Plus/></summary><p>Not quite. Think of it as a concept studio: a place to explore creative directions, showcase experiments and demonstrate what thoughtful digital making can look like.</p></details>
            <details><summary>Who is this space for?<Plus/></summary><p>Both businesses and individual creators. Anyone with a story, a product or an idea that could use a more imaginative digital expression.</p></details>
            <details><summary>Are the projects real client work?<Plus/></summary><p>The selected experiments shown here are concept projects, clearly presented as explorations rather than client commissions.</p></details>
            <details><summary>Can I bring an idea to MOOD?<Plus/></summary><p>Absolutely. Use the contact section to start a conversation about the idea you have in mind.</p></details>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-kicker mono"><span>10 / YOUR TURN</span><span>DON'T BE A STRANGER <Asterisk size={16}/></span></div>
        <div className="contact-content"><span className="contact-eyebrow mono">GOT A FEELING ABOUT SOMETHING?</span><h2>Let's make<br/><em>some noise.</em></h2><a className="contact-button" href="#work">EXPLORE THE PLAYGROUND <ArrowUpRight/></a></div>
        <div className="contact-doodle contact-cat" aria-label="Smiling cat"><svg viewBox="0 0 220 200" role="img"><path d="M35 72 22 12 78 47Q110 31 142 47L198 12 185 75Q202 111 181 151 157 185 110 185 63 185 39 151 18 111 35 72Z" fill="#ffe45e" stroke="#241333" strokeWidth="8" strokeLinejoin="round"/><path d="M65 103q13-17 26 0M129 103q13-17 26 0" fill="none" stroke="#241333" strokeWidth="7" strokeLinecap="round"/><path d="M101 119q9 9 18 0-9 18-18 0Z" fill="#ff5b5b" stroke="#241333" strokeWidth="3"/><path d="M110 133q-13 17-27 4m27-4q13 17 27 4" fill="none" stroke="#241333" strokeWidth="6" strokeLinecap="round"/><path d="m35 122-25-7m27 23-26 5m174-21 25-7m-27 23 26 5" stroke="#241333" strokeWidth="5" strokeLinecap="round"/></svg></div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand"><a href="#top" className="footer-logo"><MoodLogo/></a><p>A little weird.<br/>A lot creative.</p><span className="mono tiny">INDEPENDENT BY NATURE.<br/>OPTIMISTIC BY DESIGN.</span></div>
        <div className="footer-column"><span className="mono tiny footer-label">TAKE A LOOK</span><a href="#about">The introduction</a><a href="#work">Selected experiments</a><a href="#services">What we do</a><a href="#craft">The craft behind it</a><a href="#toolkit">The MOOD toolkit</a><a href="#process">Our process</a></div>
        <div className="footer-column"><span className="mono tiny footer-label">THE MOOD WORLD</span><a href="#universe">Meet the mood-makers</a><a href="#good-fit">Who it's for</a><a href="#faq">Frequently asked</a><a href="#contact">Start a conversation</a></div>
        <div className="footer-note"><span className="mono tiny footer-label">A SMALL REMINDER</span><p>Good ideas don't have to look like everything else.</p><a className="footer-contact-link" href="#contact">GOT SOMETHING IN MIND? <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="footer-bottom"><span className="mono tiny">© {new Date().getFullYear()} MOOD — AN INDEPENDENT CREATIVE CONCEPT</span><span className="mono tiny">MADE WITH A LITTLE FEELING ✳</span><a href="#top" className="back-top">BACK TO TOP ↑</a></div>
    </footer>

    {signInOpen&&<div className="mood-auth-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSignInOpen(false)}}><section className="mood-auth-modal" role="dialog" aria-modal="true" aria-labelledby="mood-auth-title"><button className="mood-auth-close" onClick={()=>setSignInOpen(false)} aria-label="Close sign in"><X/></button><div className="mood-auth-mark">M<span>®</span></div><span className="mono tiny">A LITTLE SPACE FOR BIG IDEAS</span><h2 id="mood-auth-title">{authMode==='signin'?<>Your ideas deserve<br/><em>a space.</em></>:<>Come on in,<br/><em>creator.</em></>}</h2><p>{authMode==='signin'?'Sign in to return to your boards and creative experiments.':'Create a demo creator profile and start your first moodboard.'}</p><form onSubmit={submitAuth}>{authMode==='signup'&&<label>YOUR NAME<input required value={authForm.name} onChange={e=>setAuthForm({...authForm,name:e.target.value})} placeholder="What should we call you?"/></label>}<label>EMAIL ADDRESS<input required type="email" value={authForm.email} onChange={e=>setAuthForm({...authForm,email:e.target.value})} placeholder="you@example.com"/></label><label>PASSWORD<input required type="password" minLength="4" value={authForm.password} onChange={e=>setAuthForm({...authForm,password:e.target.value})} placeholder="At least 4 characters"/></label>{authError&&<span className="mood-auth-error">{authError}</span>}<button className="mood-auth-submit" type="submit">{authMode==='signin'?'ENTER MOOD':'CREATE MY SPACE'} <ArrowUpRight size={17}/></button></form><button className="mood-auth-switch" onClick={()=>{setAuthMode(authMode==='signin'?'signup':'signin');setAuthError('')}}>{authMode==='signin'?"New to MOOD? Create an account":"Already have a space? Sign in"}</button><span className="mood-auth-demo">FRONTEND DEMO · NO REAL ACCOUNT OR PASSWORD IS CREATED</span></section></div>}
    <div className="cursor-spark" style={{ left: cursor.x, top: cursor.y }} aria-hidden="true">✳</div>
  </div>;
}

export default App;