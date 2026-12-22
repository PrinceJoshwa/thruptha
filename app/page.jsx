'use client'
import {useState} from 'react'
import Image from 'next/image'
import Resources from './Resources'
import ProgramDetails from './ProgramDetails'
import {motion,useReducedMotion,useScroll} from 'motion/react'
const pillars=[
 ['01','Image & Executive Presence','Personal branding, wardrobe and colour-cluster techniques, professional image, and business and international etiquette.','◈'],
 ['02','Emotional Intelligence & Soft Skills','Communication, confidence, stress management and one-to-one coaching.','♡'],
 ['03','Workplace Happiness','Team workshops and corporate culture programs for healthier workplaces.','☼'],
 ['04','Graphology Insights','Handwriting and signature analysis as an ethical, reflective self-awareness practice. Results are not a scientific personality assessment.','✎']
]
const outcomes=['Develop self-awareness and emotional regulation','Build empathy and social awareness','Improve communication and influence','Handle difficult conversations effectively','Strengthen leadership presence']
const audiences=['Senior leaders & executives','Mid-level managers','People managers','First-time managers','Sales & client-facing teams','High-potential employees']
const clients=['Arabian Industries','Godrej','Glenmark','Larsen & Toubro','Malabar','LG Soft India','DNV','Toshiba','Burns & McDonnell','ONGC']
const nav=[['About','#about'],['Our expertise','#expertise'],['Programs','#program'],['Resources','#resources']]
export default function Home(){
 const [open,setOpen]=useState(false),[active,setActive]=useState(1)
 const reduced=useReducedMotion()
 const {scrollYProgress}=useScroll()
 const reveal={initial:{opacity:0,y:reduced?0:38},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.12},transition:{duration:.8,ease:[.22,1,.36,1]}}
 return <><motion.div className="progress" style={{scaleX:scrollYProgress}}/>
 <header><a className="brand" href="#top"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={150} height={76} className="brand-logo"/></a><button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button><nav className={open?'open':''}>{nav.map(([n,h])=><a key={h} href={h} onClick={()=>setOpen(false)}>{n}</a>)}<a className="nav-cta" href="#booking" onClick={()=>setOpen(false)}>Book a call ↗</a></nav></header>
 <main id="top"><section className="hero"><div className="hero-left"><motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8}} className="kicker"><span className="line"/> INSPIRING HAPPINESS BY THRUPTHA</motion.div>
 <h1>{['Presence That Feels Authentic.','Leadership That Connects.'].map((t,i)=><span className="line-wrap" key={t}><motion.span initial={{y:reduced?0:'110%'}} animate={{y:0}} transition={{duration:.9,delay:reduced?0:.12+i*.13,ease:[.22,1,.36,1]}} className={i===1?'italic':''}>{t}</motion.span></span>)}</h1>
 <motion.p initial={{opacity:0,y:reduced?0:15}} animate={{opacity:1,y:0}} transition={{delay:.65,duration:.8}}>Emotional intelligence coaching, happiness coaching and image management for individuals and organizations.</motion.p>
 <motion.div className="actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.85}}><a className="btn" href="#booking">Book a discovery call <span>↗</span></a><a className="under" href="#expertise">Explore expertise ↓</a></motion.div></div>
 <motion.div className="hero-panel" initial={{opacity:0,y:reduced?0:24}} animate={{opacity:1,y:0}} transition={{duration:1,delay:reduced?0:.2,ease:[.22,1,.36,1]}}>
 <div className="panel-heading"><span>INSPIRING HAPPINESS</span><span>EST. / THRUPTHA</span></div>
 <svg className="sun-art" viewBox="0 0 480 300" aria-hidden="true">
 <defs><clipPath id="sunClip"><path d="M0 0H480V205H0Z"/></clipPath><linearGradient id="sunFill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f9b563"/><stop offset="1" stopColor="#e66d2b"/></linearGradient></defs>
 <g clipPath="url(#sunClip)"><motion.circle cx="240" cy="161" r="77" fill="url(#sunFill)" initial={{y:reduced?0:80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1.5,delay:reduced?0:.35,ease:[.22,1,.36,1]}}/></g>
 {Array.from({length:11},(_,i)=><motion.path key={i} d={'M '+(18+i*5)+' '+(205+i*5)+' Q 240 '+(190+i*7)+' '+(462-i*5)+' '+(205+i*5)} fill="none" stroke="#ed9a5a" strokeWidth="1" initial={{pathLength:reduced?1:0,opacity:0}} animate={{pathLength:1,opacity:.72-i*.035}} transition={{duration:1.4,delay:reduced?0:.55+i*.055,ease:'easeInOut'}}/>)}
 {Array.from({length:5},(_,i)=><motion.path key={i} d={'M '+(151-i*10)+' 173 A '+(89+i*10)+' '+(89+i*10)+' 0 0 1 '+(329+i*10)+' 173'} fill="none" stroke="#e59a61" strokeWidth=".8" initial={{pathLength:reduced?1:0}} animate={{pathLength:1}} transition={{duration:1.5,delay:reduced?0:.4+i*.12}}/>)}
 </svg>
 <div className="panel-main"><span>BY THRUPTHA</span><strong>Thruptha MP</strong></div>
 <div className="panel-foot"><span>EMOTIONAL INTELLIGENCE COACH</span><span>01 / 04</span></div>
 </motion.div>
 </section>
 <div className="ticker"><motion.div animate={reduced?{}:{x:['0%','-50%']}} transition={{duration:32,repeat:Infinity,ease:'linear'}}>{Array.from({length:4},(_,i)=><span key={i}>Executive Presence <b>✳</b> Emotional Intelligence <b>✳</b> Workplace Happiness <b>✳</b> Graphology Insights <b>✳</b> </span>)}</motion.div></div>
 <section id="about" className="about section">
 <motion.div className="about-art" initial={{opacity:0,x:reduced?0:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}} transition={{duration:1,ease:[.22,1,.36,1]}}>
 <Image src="/coach-poster.jpg" alt="Inspiring Happiness by Thruptha, emotional intelligence coach" width={1100} height={1357} sizes="(max-width: 760px) 80vw, 35vw"/>
 </motion.div>
 <motion.div className="about-copy" {...reveal}><div className="eyebrow">01 / ABOUT THRUPTHA</div><h2>Human insight.<br/><em>Professional impact.</em></h2><p>Thruptha creates practical learning experiences that bring together executive presence, emotional intelligence and workplace wellbeing. Our approach helps people build confidence, communicate clearly and connect with purpose.</p><a className="under" href="#booking">Book a discovery call ↗</a></motion.div>
 </section>
 <section className="expertise section" id="expertise"><motion.div {...reveal}><div className="eyebrow">02 / OUR EXPERTISE</div><h2>Four pillars of <em>growth.</em></h2></motion.div>
 <div className="pillar-grid">{pillars.map(([n,t,d,icon],i)=><motion.article {...reveal} transition={{duration:.65,delay:reduced?0:i*.07}} key={n} className={'pillar p'+i}><div className="pillar-top"><span>{n} / 04</span><b>{icon}</b></div><h3>{t}</h3><p>{d}</p><a href="#booking">Enquire about this pillar ↗</a></motion.article>)}</div></section>
 <section className="program section" id="program"><motion.div {...reveal} className="program-head"><div className="eyebrow">03 / FEATURED PROGRAM</div><h2>Emotional intelligence <em>in action.</em></h2><p>A practical training program for employees and leaders.</p></motion.div>
 <div className="program-body"><div className="work-photo"><Image src="/workshop.jpg" alt="Colleagues collaborating in a workshop" fill sizes="(max-width: 760px) 100vw, 45vw"/><span>LEARN TOGETHER ↗</span></div><div className="tabs"><div className="tab-buttons"><button className={active===0?'selected':''} onClick={()=>setActive(0)}>Why it matters</button><button className={active===1?'selected':''} onClick={()=>setActive(1)}>What you’ll learn</button></div><motion.div key={active} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.4}}><h3>{active===1?'Learning outcomes':'Why organizations choose EI'}</h3><ul>{(active===1?outcomes:['Leadership effectiveness','Conflict resolution','Communication clarity','Team collaboration','Employee retention']).map((v,i)=><li key={v}><span>0{i+1}</span>{v}</li>)}</ul></motion.div></div></div></section>
 <motion.section {...reveal} className="audience section"><div><div className="eyebrow">WHO IT’S FOR</div><h2>Built for your <em>people.</em></h2></div><div className="chips">{audiences.map(a=><span key={a}>{a}</span>)}</div></motion.section>
 <motion.section {...reveal} className="clients section"><div className="eyebrow">04 / CLIENTS</div><h2>Trusted for emotional <em>intelligence training.</em></h2><div className="logo-marquee" aria-label="Client companies"><div className="logo-track">{[0,1].map(copy=><div key={copy} className="logo-group" aria-hidden={copy===1}>{[
 ['Arabian Industries','arabian.png'],['Godrej','Godrej_Logo.svg'],['Glenmark','glenmark.png'],['Larsen & Toubro','Larsen-&-Toubro-Logo.svg'],['Crompton Greaves','Crompton_Greaves_Logo.svg'],['Malabar','malabar.png'],['LG','LG_Electronics_Logo_(modern).svg'],['DNV','DNV_GL_logo.svg'],['Toshiba','Toshiba_logo.svg'],['Burns & McDonnell','burns.png'],['ONGC','ONGC_Logo.svg']
 ].map(([name,file])=><div className="logo-tile" key={name}><img src={'/logos/'+file} alt={copy===0?name:''} loading="lazy"/></div>)}</div>)}</div></div></motion.section>
 <ProgramDetails/><Resources/><motion.section {...reveal} className="contact section" id="contact"><div className="eyebrow">START A CONVERSATION</div><h2>Let’s build your <em>presence.</em></h2><p>Book a 30-minute discovery call for coaching or corporate workshops.</p><a className="btn" href="mailto:support@thruptha.com?subject=Discovery%20call%20enquiry">Email to book a call ↗</a></motion.section>
 </main><footer><a className="brand" href="#top"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={150} height={76} className="brand-logo"/></a><span>© Thruptha</span><a href="#top">Back to top ↑</a></footer></>
}




