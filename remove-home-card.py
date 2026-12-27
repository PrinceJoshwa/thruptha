from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
a=s.index('function Artwork(');b=s.index('export default function Home()',a)
s=s[:a]+"""function Artwork({reduced}){return <div className="hero-illustration" aria-hidden="true">
 <svg viewBox="0 0 500 440" fill="none">
 <defs><linearGradient id="orb" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffd39a"/><stop offset="1" stopColor="#e77232"/></linearGradient><clipPath id="orbClip"><rect width="500" height="283"/></clipPath></defs>
 <g clipPath="url(#orbClip)"><motion.circle cx="250" cy="226" r="93" fill="url(#orb)" initial={{y:reduced?0:60,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1.3,delay:reduced?0:.15,ease:[.22,1,.36,1]}}/></g>
 {Array.from({length:9},(_,i)=><motion.path key={'arc'+i} d={'M '+(146-i*11)+' 225 A '+(104+i*11)+' '+(104+i*11)+' 0 0 1 '+(354+i*11)+' 225'} stroke="#f2a46a" strokeOpacity={.85-i*.045} strokeWidth="1.1" initial={{pathLength:reduced?1:0}} animate={{pathLength:1}} transition={{duration:1.5,delay:reduced?0:.15+i*.055}}/>)}
 {Array.from({length:14},(_,i)=><motion.path key={'wave'+i} d={'M '+(12+i*5)+' '+(283+i*6)+' Q 250 '+(253+i*9)+' '+(488-i*5)+' '+(283+i*6)} stroke="#f2a46a" strokeOpacity={.9-i*.045} strokeWidth="1.2" initial={{pathLength:reduced?1:0}} animate={{pathLength:1}} transition={{duration:1.4,delay:reduced?0:.4+i*.04}}/>)}
 </svg>
 </div>}
""" +s[b:]
p.write_text(s,encoding='utf8')
