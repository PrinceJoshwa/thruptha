from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
s=s.replace("import {useState} from 'react'","import {useState} from 'react'")
s=s.replace("import {motion,useReducedMotion,useScroll} from 'motion/react'","import {motion,AnimatePresence,useReducedMotion,useScroll} from 'motion/react'")
a=s.index('function Artwork(');b=s.index('export default function Home()',a)
s=s[:a]+"""function Artwork({reduced}){return <div className="hero-illustration" aria-hidden="true">
 <svg viewBox="0 0 1440 350" preserveAspectRatio="none" fill="none">
 <defs><linearGradient id="waveColor"><stop stopColor="#ed9959" stopOpacity=".8"/><stop offset=".5" stopColor="#f8bc7d" stopOpacity=".18"/><stop offset="1" stopColor="#ed9959" stopOpacity=".8"/></linearGradient></defs>
 {Array.from({length:24},(_,i)=><motion.path key={i} d={'M -40 '+(35+i*9)+' C 150 '+(-45+i*9)+' 255 '+(210+i*7)+' 450 '+(240+i*4)+' S 940 '+(310+i*3)+' 1050 '+(180+i*6)+' S 1320 '+(-50+i*10)+' 1480 '+(45+i*9)} stroke="url(#waveColor)" strokeWidth="1.1" initial={{pathLength:reduced?1:0,opacity:0}} animate={{pathLength:1,opacity:1}} transition={{duration:2,delay:reduced?0:.15+i*.035,ease:'easeInOut'}}/>)}
 </svg></div>}
function Expertise({reduced}){const [selected,setSelected]=useState(0);return <section id="expertise" className="expertise-section section">
 <div className="expertise-layout"><div className="expertise-intro"><div className="eyebrow"><i/> OUR EXPERTISE</div><h2>Four pillars of <em>growth.</em></h2><p>Explore how each area supports personal and professional development.</p></div>
 <div className="expertise-accordion">{pillars.map(([icon,title,desc],i)=><article className={'expertise-row '+(selected===i?'is-active':'')} key={icon}>
 <button aria-expanded={selected===i} aria-controls={'pillar-'+i} onClick={()=>setSelected(selected===i?-1:i)}><span className="expertise-row-icon"><ServiceIcon type={icon}/></span><span><small>0{i+1} / 04</small><strong>{title}</strong></span><b aria-hidden="true">{selected===i?'−':'+'}</b></button>
 <AnimatePresence initial={false}>{selected===i&&<motion.div id={'pillar-'+i} className="expertise-answer" initial={{height:reduced?'auto':0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:reduced?'auto':0,opacity:0}} transition={{duration:.35,ease:[.22,1,.36,1]}}><p>{desc}</p><a className="text-action" href="#booking">Enquire about this pillar ↗</a></motion.div>}</AnimatePresence></article>)}</div></div>
 </section>}
""" +s[b:]
s=s.replace('<section className="hero"><div className="hero-copy">','<section className="hero hero-centered"><Artwork reduced={reduced}/><div className="hero-copy">')
a=s.index(' <motion.div className="hero-visual"');b=s.index('</section>',a)
s=s[:a]+s[b:]
a=s.index(' <section id="expertise"');b=s.index(' <section id="program"',a)
s=s[:a]+' <Expertise reduced={reduced}/>\n'+s[b:]
p.write_text(s,encoding='utf8')
