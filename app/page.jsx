// // 'use client'
// // import {useState} from 'react'
// // import Image from 'next/image'
// // import {motion,AnimatePresence,useReducedMotion,useScroll} from 'motion/react'
// // import Services,{ServiceIcon} from './Services'
// // import Resources from './Resources'
// // import Footer from './Footer'
// // const pillars=[
// //  ['presence','Image & Executive Presence','Personal branding, wardrobe guidance and business and international etiquette.'],
// //  ['emotion','Emotional Intelligence & Soft Skills','Communication, confidence, stress management and one-to-one coaching.'],
// //  ['workplace','Workplace Happiness','Team workshops and corporate culture programs for healthier workplaces.'],
// //  ['graphology','Graphology Insights','Explore handwriting and signature analysis as a reflective practice.']
// // ]
// // const outcomes=['Develop self-awareness and emotional regulation','Build empathy and social awareness','Improve communication and influence','Handle difficult conversations effectively','Strengthen leadership presence']
// // const benefits=['Leadership effectiveness','Conflict resolution','Communication clarity','Team collaboration','Employee retention']
// // const audiences=['Senior leaders & executives','Mid-level managers','People managers','First-time managers','Sales & client-facing teams','High-potential employees']
// // const clients=[['Arabian Industries','arabian.png'],['Godrej','Godrej_Logo.svg'],['Glenmark','glenmark.png'],['Larsen & Toubro','Larsen-&-Toubro-Logo.svg'],['Crompton Greaves','Crompton_Greaves_Logo.svg'],['Malabar','malabar.png'],['LG','LG_Electronics_Logo_(modern).svg'],['DNV','DNV_GL_logo.svg'],['Toshiba','Toshiba_logo.svg'],['Burns & McDonnell','burns.png'],['ONGC','ONGC_Logo.svg']]
// // const links=[['About','#about'],['Services','#services'],['Programs','#program'],['Clients','#clients']]
// // function Artwork({reduced}){return <div className="hero-illustration" aria-hidden="true"><svg viewBox="0 0 1440 350" preserveAspectRatio="none" fill="none"><defs><linearGradient id="waveColor"><stop stopColor="#ed9959"/><stop offset=".5" stopColor="#f8bc7d" stopOpacity=".15"/><stop offset="1" stopColor="#ed9959"/></linearGradient></defs>{Array.from({length:24},(_,i)=><motion.path key={i} d={'M -40 '+(35+i*9)+' C 150 '+(-45+i*9)+' 255 '+(210+i*7)+' 450 '+(240+i*4)+' S 940 '+(310+i*3)+' 1050 '+(180+i*6)+' S 1320 '+(-50+i*10)+' 1480 '+(45+i*9)} stroke="url(#waveColor)" strokeWidth="1.1" initial={reduced?false:{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}} transition={{duration:2,delay:.15+i*.035}}/>)}</svg></div>}

// // function Expertise({reduced}) {
// //  const [selected,setSelected]=useState(0)
// //  const [icon,title,desc]=pillars[selected]
// //  return <section id="expertise" className="expertise-section section">
// //  <div className="pillar-heading"><div><div className="eyebrow"><i/> CORE PILLARS</div><h2>Four areas of <em>growth.</em></h2></div><p>Explore the disciplines behind personal presence and healthier workplaces.</p></div>
// //  <div className="pillar-stage">
// //  <div className="pillar-tabs" aria-label="Core pillars">{pillars.map(([key,name],i)=><button key={key} aria-pressed={selected===i} onClick={()=>setSelected(i)}><small>0{i+1}</small><span>{name}</span><b aria-hidden="true">↗</b></button>)}</div>
// //  <AnimatePresence mode="wait"><motion.div key={icon} className="pillar-feature" initial={{opacity:0,x:reduced?0:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-12}} transition={{duration:reduced?0:.28}}>
// //  <div className="pillar-graphic" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><ServiceIcon type={icon}/></div>
// //  <div className="pillar-feature-copy"><small>PILLAR 0{selected+1} / 04</small><h3>{title}</h3><p>{desc}</p><a href="#services" className="text-action">Explore services ↗</a></div>
// //  </motion.div></AnimatePresence>
// //  </div></section>
// // }
// // export default function Home(){
// //  const reduced=useReducedMotion(),[menu,setMenu]=useState(false),[active,setActive]=useState(0)
// //  const {scrollYProgress}=useScroll()
// //  const reveal={initial:{opacity:0,y:reduced?0:24},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.12},transition:{duration:reduced?0:.65,ease:[.22,1,.36,1]}}
// //  return <><motion.div className="progress" style={{scaleX:scrollYProgress}}/><header className="site-header"><div className="header-inner"><a className="brand" href="#top"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={190} height={96} priority/></a><button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button><nav className={menu?'open':''}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}<a className="nav-cta" href="#booking" onClick={()=>setMenu(false)}>Book a call ↗</a></nav></div></header>
// //  <main id="top"><section className="hero hero-centered"><Artwork reduced={reduced}/><div className="hero-copy"><div className="eyebrow"><i/> INSPIRING HAPPINESS BY THRUPTHA</div><h1>{['Presence That Feels Authentic.','Leadership That Connects.'].map((line,i)=><span className="headline-line" key={line}><motion.span initial={reduced?false:{y:'100%'}} animate={{y:0}} transition={{duration:.85,delay:.12+i*.14,ease:[.22,1,.36,1]}}>{line}</motion.span></span>)}</h1><motion.div initial={reduced?false:{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.4}}><p>Image consulting, emotional intelligence coaching and workplace learning for professionals, leaders and teams.</p><div className="hero-actions"><a className="button primary" href="#booking">Book a discovery call ↗</a><a className="button secondary" href="#services">Explore services ↓</a></div></motion.div></div></section>
// //  <div className="topic-band"><div>1-on-1 coaching <b>✳</b> Corporate workshops <b>✳</b> Executive presence <b>✳</b> Emotional intelligence</div></div>
// //  <section className="about-section section" id="about"><motion.div className="about-image" {...reveal}><Image src="/coach-card-framed.jpg" alt="Inspiring Happiness by Thruptha coach profile" width={650} height={850} style={{width:'100%',height:'auto'}}/></motion.div><motion.div className="about-content" {...reveal}><div className="eyebrow"><i/> ABOUT THRUPTHA</div><h2>About <em>Thruptha.</em></h2><p>Thruptha MP supports individuals and organizations through emotional intelligence coaching, image management and professional development.</p><p>Her approach brings together self-awareness, communication and practical skills for the workplace.</p><div className="coach-signoff"><span className="signoff-icon"><ServiceIcon type="presence"/></span><div><strong>Thruptha MP</strong><small>Emotional Intelligence Coach</small></div></div><a className="text-action" href="#booking">Connect with Thruptha ↗</a></motion.div></section>
// //  <Expertise reduced={reduced}/><Services/>
// //  <section id="program" className="program-section section"><motion.div {...reveal}><div className="eyebrow"><i/> FEATURED PROGRAM</div><h2>Emotional intelligence <em>in action.</em></h2><p className="section-intro">A practical training program for employees and leaders.</p></motion.div><div className="program-body"><motion.div className="work-photo" {...reveal}><Image src="/workshop.jpg" alt="Illustrative workplace learning session" fill sizes="(max-width: 760px) 100vw, 45vw"/></motion.div><div className="program-tabs"><div className="tab-buttons">{['What you’ll learn','Why it matters'].map((t,i)=><button aria-pressed={active===i} key={t} onClick={()=>setActive(i)}>{t}</button>)}</div><motion.div key={active} initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} transition={{duration:.35}}><h3>{active===0?'Learning outcomes':'Benefits for organizations'}</h3><ul>{(active===0?outcomes:benefits).map((v,i)=><li key={v}><span>0{i+1}</span>{v}</li>)}</ul></motion.div></div></div><div className="audience-row"><strong>Who it’s for</strong><div className="chips">{audiences.map(a=><span key={a}>{a}</span>)}</div></div></section>
// //  <section className="clients-section section" id="clients"><motion.div {...reveal}><div className="eyebrow"><i/> CLIENTS</div><h2>Trusted for emotional <em>intelligence training.</em></h2></motion.div><div className="logo-marquee"><div className="logo-track">{[0,1].map(copy=><div className="logo-group" key={copy} aria-hidden={copy===1}>{clients.map(([name,file])=><div className="logo-tile" key={name}><img src={'/logos/'+file} alt={copy===0?name:''} loading="lazy"/></div>)}</div>)}</div></div></section><Resources/></main><Footer/></>
// // }
// 'use client'
// import { useRef, useState } from 'react'
// import Image from 'next/image'
// import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
// import Services, { ServiceIcon } from './Services'
// import ClientReviews from './ClientReviews'
// import Resources from './Resources'
// import Footer from './Footer'

// const pillars = [
//   ['presence', 'Image & Etiquette', 'Executive presence, personal branding, wardrobe & color alignment, and refined business and international etiquette tailored to your role.', 'Presence & Poise', null],
//   ['emotion', 'Emotional Intelligence', '1-on-1 coaching focused on calm communication, healthy boundaries, self-regulation, confidence building, and everyday stress resilience.', '1-on-1 Coaching', null],
//   ['workplace', 'Workplace Happiness', 'Interactive corporate workshops and leadership sessions designed to strengthen psychological safety, trust, collaboration, and team engagement.', 'Team Workshops', null],
//   ['graphology', 'Graphology Insights', 'Thoughtful handwriting and signature perspectives that open up fresh dialogue around communication style, self-awareness, and personal growth.', 'Reflective Practice', 'Scope note: Offered purely as a reflective self-awareness tool—not a medical or psychological diagnosis.']
// ]

// const outcomes = [
//   'Develop self-awareness and emotional regulation',
//   'Build empathy and social awareness',
//   'Improve communication and influence',
//   'Handle difficult conversations effectively',
//   'Strengthen leadership presence'
// ]

// const benefits = [
//   'Leadership effectiveness',
//   'Conflict resolution',
//   'Communication clarity',
//   'Team collaboration',
//   'Employee retention'
// ]

// const audiences = [
//   'Senior leaders & executives',
//   'Mid-level managers',
//   'People managers',
//   'First-time managers',
//   'Sales & client-facing teams',
//   'High-potential employees'
// ]

// const clients = [
//   ['Arabian Industries', 'arabian.png'],
//   ['Godrej', 'Godrej_Logo.svg'],
//   ['Glenmark', 'glenmark.png'],
//   ['Larsen & Toubro', 'Larsen-&-Toubro-Logo.svg'],
//   ['Crompton Greaves', 'Crompton_Greaves_Logo.svg'],
//   ['Malabar', 'malabar.png'],
//   ['LG', 'LG_Electronics_Logo_(modern).svg'],
//   ['DNV', 'DNV_GL_logo.svg'],
//   ['Toshiba', 'Toshiba_logo.svg'],
//   ['Burns & McDonnell', 'burns.png'],
//   ['ONGC', 'ONGC_Logo.svg']
// ]

// const links = [
//   ['About', '#about'],
//   ['Pillars', '#expertise'],
//   ['Services', '#services'],
//   ['Programs', '#program'],
//   ['Clients', '#clients']
// ]

// export default function Home() {
//   const reduced = useReducedMotion()
//   const heroRef = useRef(null)
//   const [menu, setMenu] = useState(false)
//   const [active, setActive] = useState(0)

//   const { scrollYProgress, scrollY } = useScroll()
//   const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

//   const warmOrbY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, 140])
//   const navyOrbY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, -90])
//   const heroCardY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, 48])

//   const reveal = {
//     initial: reduced ? false : { opacity: 0, y: 24 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true, amount: 0.14 },
//     transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
//   }

//   return (
//     <>
//       <motion.div className="progress" style={{ scaleX: smoothProgress }} />

//       <header className="site-header">
//         <div className="header-inner">
//           <a className="brand" href="#top">
//             <Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={190} height={96} priority />
//           </a>
//           <button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
//             {menu ? '×' : '☰'}
//           </button>
//           <nav className={menu ? 'open' : ''}>
//             {links.map(([label, href]) => (
//               <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
//             ))}
//             <a className="nav-cta" href="#booking" onClick={() => setMenu(false)}>Book a call ↗</a>
//           </nav>
//         </div>
//       </header>

//       <main id="top">
//         <section className="hero-mood" ref={heroRef}>
//           <motion.div
//             className="hero-orb hero-orb--warm"
//             aria-hidden="true"
//             style={{ y: warmOrbY }}
//             animate={reduced ? {} : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
//             transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
//           />
//           <motion.div
//             className="hero-orb hero-orb--navy"
//             aria-hidden="true"
//             style={{ y: navyOrbY }}
//             animate={reduced ? {} : { scale: [1, 1.06, 1], opacity: [0.65, 0.95, 0.65] }}
//             transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
//           />

//           <div className="hero-grid">
//             <div className="hero-copy">
//               <motion.div
//                 className="eyebrow"
//                 initial={reduced ? false : { opacity: 0, y: -12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//               >
//                 <i /> INSPIRING HAPPINESS BY THRUPTHA
//               </motion.div>
//               <h1>
//                 {['Presence That Feels Authentic.', 'Leadership That Connects.'].map((line, i) => (
//                   <span className="headline-line" key={line}>
//                     <motion.span
//                       initial={reduced ? false : { y: '112%', rotate: 1.5 }}
//                       animate={{ y: 0, rotate: 0 }}
//                       transition={{ duration: 0.82, delay: 0.12 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
//                     >
//                       {line}
//                     </motion.span>
//                   </span>
//                 ))}
//               </h1>
//               <motion.div
//                 initial={reduced ? false : { opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
//               >
//                 <p>Image consulting, emotional intelligence coaching and workplace learning for professionals, leaders and teams.</p>
//                 <div className="hero-actions">
//                   <motion.a className="button primary" href="#booking" whileHover={reduced ? {} : { scale: 1.02 }} whileTap={reduced ? {} : { scale: 0.98 }}>
//                     Book a discovery call ↗
//                   </motion.a>
//                   <motion.a className="button secondary" href="#expertise" whileHover={reduced ? {} : { scale: 1.02 }} whileTap={reduced ? {} : { scale: 0.98 }}>
//                     Explore pillars ↓
//                   </motion.a>
//                 </div>
//                 <div className="hero-scroll-cue" aria-hidden="true">
//                   <motion.span
//                     className="hero-scroll-line"
//                     animate={reduced ? {} : { scaleX: [0.45, 1, 0.45] }}
//                     transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
//                   />
//                   <span>Scroll to explore</span>
//                 </div>
//               </motion.div>
//             </div>

//             <motion.div
//               className="hero-panel"
//               style={{ y: heroCardY }}
//               initial={reduced ? false : { opacity: 0, y: 28, scale: 0.96 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               transition={{ duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
//             >
//               <div className="hero-panel-head">
//                 <span>Practice Overview</span>
//                 <div className="hero-ring-wrap" aria-hidden="true">
//                   <motion.svg
//                     className="hero-ring-svg"
//                     viewBox="0 0 60 60"
//                     fill="none"
//                     animate={reduced ? {} : { rotate: 360 }}
//                     transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
//                   >
//                     <circle cx="30" cy="30" r="24" stroke="currentColor" strokeWidth="2" strokeDasharray="10 8" />
//                   </motion.svg>
//                 </div>
//               </div>
//               {[
//                 ['4 Pillars', 'Image, EI, Workplace & Graphology'],
//                 ['30-Min Call', 'Online discovery session by email'],
//                 ['1-on-1 & Teams', 'Executive & corporate programs']
//               ].map(([stat, label], idx) => (
//                 <motion.div
//                   className="hero-stat"
//                   key={stat}
//                   initial={reduced ? false : { opacity: 0, x: 18 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.55, delay: 0.34 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
//                 >
//                   <strong>{stat}</strong>
//                   <span>{label}</span>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </div>
//         </section>

//         <div className="topic-band">
//           <div className="topic-track">
//             {[0, 1].map((copy) => (
//               <div className="topic-group" key={copy} aria-hidden={copy === 1}>
//                 <span>Presence & Poise</span><b>•</b>
//                 <span>1-on-1 Coaching</span><b>•</b>
//                 <span>Team Workshops</span><b>•</b>
//                 <span>Emotional Intelligence</span><b>•</b>
//               </div>
//             ))}
//           </div>
//         </div>

//         <section id="expertise" className="section section-canvas">
//           <motion.div className="pillar-header" {...reveal}>
//             <h2>Core Pillars of <em>Intentional Growth</em></h2>
//             <p>A balanced blend of outward presence and inward self-awareness—designed to help individuals lead with quiet confidence and organizations cultivate healthier cultures.</p>
//           </motion.div>

//           <div className="pillar-cards-grid">
//             {pillars.map(([icon, title, desc, tag, note], i) => (
//               <motion.article
//                 key={title}
//                 className="pillar-card"
//                 initial={reduced ? false : { opacity: 0, y: 26 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
//                 whileHover={reduced ? {} : { y: -6 }}
//               >
//                 <motion.div className="pillar-icon-box" whileHover={reduced ? {} : { rotate: -8, scale: 1.08 }}>
//                   <ServiceIcon type={icon} />
//                 </motion.div>
//                 <h3>{title}</h3>
//                 <p>{desc}</p>
//                 {note && <div className="scope-note">{note}</div>}
//                 <div className="pillar-card-footer">
//                   <span>{tag}</span>
//                   <span className="pillar-dot" aria-hidden="true" />
//                 </div>
//               </motion.article>
//             ))}
//           </div>
//         </section>

//         <section className="section section-white" id="about">
//           <div className="about-grid">
//             <motion.div className="about-frame" {...reveal}>
//               <Image src="/coach-card-framed.jpg" alt="Inspiring Happiness by Thruptha coach profile" width={650} height={850} />
//             </motion.div>
//             <motion.div {...reveal}>
//               <div className="eyebrow"><i /> ABOUT THRUPTHA</div>
//               <h2>About <em>Thruptha.</em></h2>
//               <div className="about-bio">
//                 <p>I believe that happy people build successful workplaces. My mission is to help individuals and teams feel more confident, connected, and engaged at work. As a Certified Workplace Happiness Consultant, I partner with organizations to enhance well-being, emotional intelligence, and productivity, fostering a positive work culture where people truly thrive.</p>
//                 <p>With a strong foundation in Soft Skills Training and Image Management, I empower professionals to communicate effectively, build self-confidence, and present their best selves, both inside and out. From personal branding and first impressions to grooming and interpersonal skills, my sessions are practical, engaging, and designed for real-world transformation.</p>
//                 <p>Adding a unique dimension to my work, I also use Graphology (Handwriting and Signature Analysis) to offer individuals perspectives on their personality traits, leadership style, and behavioural patterns as a reflective practice for self-awareness and growth.</p>
//               </div>
//               <div className="coach-signoff">
//                 <div className="pillar-icon-box" style={{ margin: 0 }}><ServiceIcon type="presence" /></div>
//                 <div><strong>Thruptha MP</strong><small>Emotional Intelligence Coach</small></div>
//               </div>
//               <div><a className="text-action" href="#booking">Connect with Thruptha ↗</a></div>
//             </motion.div>
//           </div>
//         </section>

//         <Services />

//         <section id="program" className="section section-navy">
//           <motion.div {...reveal}>
//             <div className="eyebrow"><i /> FEATURED PROGRAM</div>
//             <h2>Emotional intelligence <em>in action.</em></h2>
//             <p style={{ marginTop: 12, maxWidth: 580 }}>A practical training program for employees and leaders.</p>
//           </motion.div>

//           <div className="program-body">
//             <motion.div className="work-photo" {...reveal}>
//               <Image src="/workshop.jpg" alt="Illustrative workplace learning session" fill sizes="(max-width: 820px) 100vw, 55vw" />
//             </motion.div>

//             <motion.div className="program-tabs" {...reveal}>
//               <div className="tab-buttons">
//                 {['What you’ll learn', 'Why it matters'].map((t, i) => (
//                   <button aria-pressed={active === i} key={t} onClick={() => setActive(i)}>
//                     {active === i && <motion.span layoutId="programTabPill" className="tab-pill" transition={{ type: 'spring', stiffness: 360, damping: 30 }} />}
//                     <span>{t}</span>
//                   </button>
//                 ))}
//               </div>
//               <AnimatePresence mode="wait">
//                 <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
//                   <h3>{active === 0 ? 'Learning outcomes' : 'Benefits for organizations'}</h3>
//                   <ul>
//                     {(active === 0 ? outcomes : benefits).map((v, i) => (
//                       <motion.li key={v} initial={reduced ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
//                         <span>0{i + 1}</span>{v}
//                       </motion.li>
//                     ))}
//                   </ul>
//                 </motion.div>
//               </AnimatePresence>
//             </motion.div>
//           </div>

//           <motion.div className="audience-row" {...reveal}>
//             <strong>Who it’s for</strong>
//             <div className="chips">{audiences.map((a) => <span key={a}>{a}</span>)}</div>
//           </motion.div>
//         </section>

//         <section className="section section-canvas" id="clients">
//           <motion.div {...reveal}>
//             <div className="eyebrow"><i /> CLIENTS</div>
//             <h2>Trusted for emotional <em>intelligence training.</em></h2>
//           </motion.div>
//           <div className="logo-marquee">
//             <div className="logo-track">
//               {[0, 1].map((copy) => (
//                 <div className="logo-group" key={copy} aria-hidden={copy === 1}>
//                   {clients.map(([name, file]) => (
//                     <div className="logo-tile" key={name}>
//                       <img src={'/logos/' + file} alt={copy === 0 ? name : ''} loading="lazy" />
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <ClientReviews />
//         <ClientReviews />
//       </main>

//       <Footer />
//     </>
//   )
// }

'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate
} from 'motion/react'
import Services, { ServiceIcon } from './Services'
import Resources from './Resources'
import ClientReviews from './ClientReviews'
import Footer from './Footer'

const pillars = [
  ['presence', 'Image & Etiquette', 'Executive presence, personal branding, wardrobe & color alignment, and refined business and international etiquette tailored to your role.', 'Presence & Poise', null],
  ['emotion', 'Emotional Intelligence', '1-on-1 coaching focused on calm communication, healthy boundaries, self-regulation, confidence building, and everyday stress resilience.', '1-on-1 Coaching', null],
  ['workplace', 'Workplace Happiness', 'Interactive corporate workshops and leadership sessions designed to strengthen psychological safety, trust, collaboration, and team engagement.', 'Team Workshops', null],
  ['graphology', 'Graphology Insights', 'Thoughtful handwriting and signature perspectives that open up fresh dialogue around communication style, self-awareness, and personal growth.', 'Reflective Practice', 'Scope note: Offered purely as a reflective self-awareness tool—not a medical or psychological diagnosis.']
]

const outcomes = [
  'Develop self-awareness and emotional regulation',
  'Build empathy and social awareness',
  'Improve communication and influence',
  'Handle difficult conversations effectively',
  'Strengthen leadership presence'
]

const benefits = [
  'Leadership effectiveness',
  'Conflict resolution',
  'Communication clarity',
  'Team collaboration',
  'Employee retention'
]

const audiences = [
  'Senior leaders & executives',
  'Mid-level managers',
  'People managers',
  'First-time managers',
  'Sales & client-facing teams',
  'High-potential employees'
]

const clients = [
  ['Arabian Industries', 'arabian.png'],
  ['Godrej', 'Godrej_Logo.svg'],
  ['Glenmark', 'glenmark.png'],
  ['Larsen & Toubro', 'Larsen-&-Toubro-Logo.svg'],
  ['Crompton Greaves', 'Crompton_Greaves_Logo.svg'],
  ['Malabar', 'malabar.png'],
  ['LG', 'LG_Electronics_Logo_(modern).svg'],
  ['DNV', 'DNV_GL_logo.svg'],
  ['Toshiba', 'Toshiba_logo.svg'],
  ['Burns & McDonnell', 'burns.png'],
  ['ONGC', 'ONGC_Logo.svg']
]

const links = [
  ['About', '#about'],
  ['Pillars', '#expertise'],
  ['Services', '#services'],
  ['Programs', '#program'],
  ['Clients', '#clients']
]

export default function Home() {
  const reduced = useReducedMotion()
  const heroRef = useRef(null)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(0)

  const { scrollYProgress, scrollY } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  const warmOrbY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, 140])
  const navyOrbY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, -90])
  const heroCardY = useTransform(scrollY, [0, 700], reduced ? [0, 0] : [0, 48])

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(pointerY, [0, 1], reduced ? [0, 0] : [9, -9]), { stiffness: 220, damping: 24 })
  const rotateY = useSpring(useTransform(pointerX, [0, 1], reduced ? [0, 0] : [-10, 10]), { stiffness: 220, damping: 24 })
  const glareX = useTransform(pointerX, [0, 1], [0, 100])
  const glareY = useTransform(pointerY, [0, 1], [0, 100])
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.42), transparent 55%)`

  const handleCardMove = (e) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set((e.clientX - rect.left) / rect.width)
    pointerY.set((e.clientY - rect.top) / rect.height)
  }

  const handleCardLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  const reveal = {
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  }

  return (
    <>
      <motion.div className="progress" style={{ scaleX: smoothProgress }} />

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            <Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={190} height={96} priority />
          </a>
          <button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
            {menu ? '×' : '☰'}
          </button>
          <nav className={menu ? 'open' : ''}>
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>
            ))}
            <a className="nav-cta" href="#booking" onClick={() => setMenu(false)}>Book a call ↗</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-mood" ref={heroRef}>
          <motion.div
            className="hero-orb hero-orb--warm"
            aria-hidden="true"
            style={{ y: warmOrbY }}
            animate={reduced ? {} : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-orb hero-orb--navy"
            aria-hidden="true"
            style={{ y: navyOrbY }}
            animate={reduced ? {} : { scale: [1, 1.06, 1], opacity: [0.65, 0.95, 0.65] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="hero-grid">
            <div className="hero-copy">
              <motion.div
                className="eyebrow"
                initial={reduced ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <i /> INSPIRING HAPPINESS BY THRUPTHA
              </motion.div>
              <h1>
                {['Presence That Feels Authentic.', 'Leadership That Connects.'].map((line, i) => (
                  <span className="headline-line" key={line}>
                    <motion.span
                      initial={reduced ? false : { y: '112%', rotate: 1.5 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ duration: 0.82, delay: 0.12 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <p>Image consulting, emotional intelligence coaching and workplace learning for professionals, leaders and teams.</p>
                <div className="hero-actions">
                  <motion.a className="button primary" href="#booking" whileHover={reduced ? {} : { scale: 1.02 }} whileTap={reduced ? {} : { scale: 0.98 }}>
                    Book a discovery call ↗
                  </motion.a>
                  <motion.a className="button secondary" href="#expertise" whileHover={reduced ? {} : { scale: 1.02 }} whileTap={reduced ? {} : { scale: 0.98 }}>
                    Explore pillars ↓
                  </motion.a>
                </div>
                <div className="hero-scroll-cue" aria-hidden="true">
                  <motion.span
                    className="hero-scroll-line"
                    animate={reduced ? {} : { scaleX: [0.45, 1, 0.45] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <span>Scroll to explore</span>
                </div>
              </motion.div>
            </div>

            <div className="hero-visual-stage">
              <motion.div
                className="hero-media-card"
                style={{ y: heroCardY, rotateX, rotateY }}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                initial={reduced ? false : { opacity: 0, y: 28, scale: 0.96 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0], scale: 1 }}
                transition={{
                  opacity: { duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                }}
              >
                <motion.div className="hero-media-glare" style={{ background: glareBg }} aria-hidden="true" />
                <div className="hero-media-frame">
                  <Image
                    src="/thruptha-client-portrait.png"
                    alt="Thruptha MP portrait"
                    width={900}
                    height={900}
                    priority
                  />
                </div>
                <div className="hero-media-caption">
                  <strong>Thruptha MP</strong>
                  <span>Move cursor to tilt</span>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="hero-strip"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              ['4 Pillars', 'Image, EI, Workplace & Graphology'],
              ['30-Min Call', 'Online discovery session by email'],
              ['1-on-1 & Teams', 'Executive & corporate programs']
            ].map(([stat, label], idx) => (
              <motion.div
                className="hero-stat"
                key={stat}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.44 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                <strong>{stat}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <div className="topic-band">
          <div className="topic-track">
            {[0, 1].map((copy) => (
              <div className="topic-group" key={copy} aria-hidden={copy === 1}>
                <span>Presence & Poise</span><b>•</b>
                <span>1-on-1 Coaching</span><b>•</b>
                <span>Team Workshops</span><b>•</b>
                <span>Emotional Intelligence</span><b>•</b>
              </div>
            ))}
          </div>
        </div>

        <section id="expertise" className="section section-canvas">
          <motion.div className="pillar-header" {...reveal}>
            <h2>Core Pillars of <em>Intentional Growth</em></h2>
            <p>A balanced blend of outward presence and inward self-awareness—designed to help individuals lead with quiet confidence and organizations cultivate healthier cultures.</p>
          </motion.div>

          <div className="pillar-cards-grid">
            {pillars.map(([icon, title, desc, tag, note], i) => (
              <motion.article
                key={title}
                className="pillar-card"
                initial={reduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduced ? {} : { y: -6 }}
              >
                <motion.div className="pillar-icon-box" whileHover={reduced ? {} : { rotate: -8, scale: 1.08 }}>
                  <ServiceIcon type={icon} />
                </motion.div>
                <h3>{title}</h3>
                <p>{desc}</p>
                {note && <div className="scope-note">{note}</div>}
                <div className="pillar-card-footer">
                  <span>{tag}</span>
                  <span className="pillar-dot" aria-hidden="true" />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section section-white" id="about">
          <div className="about-grid">
            <motion.div className="about-frame" {...reveal}>
              <Image src="/coach-card-framed.jpg" alt="Inspiring Happiness by Thruptha coach profile" width={650} height={850} />
            </motion.div>
            <motion.div {...reveal}>
              <div className="eyebrow"><i /> ABOUT THRUPTHA</div>
              <h2>About <em>Thruptha.</em></h2>
              <p style={{ marginTop: 16 }}>I believe that happy people build successful workplaces. My mission is to help individuals and teams feel more confident, connected, and engaged at work. As a Certified Workplace Happiness Consultant, I partner with organizations to enhance well-being, emotional intelligence, and productivity, fostering a positive work culture where people truly thrive.</p>
              <p style={{ marginTop: 12 }}>With a strong foundation in Soft Skills Training and Image Management, I empower professionals to communicate effectively, build self-confidence, and present their best selves, both inside and out. From personal branding and first impressions to grooming and interpersonal skills, my sessions are practical, engaging, and designed for real-world transformation.</p>`n              <p style={{ marginTop: 12 }}>I also use Graphology (Handwriting and Signature Analysis) as a reflective practice to explore communication style, leadership aspirations, and behavioural patterns, supporting self-awareness and growth.</p>
              <div className="coach-signoff">
                <div className="pillar-icon-box" style={{ margin: 0 }}><ServiceIcon type="presence" /></div>
                <div><strong>Thruptha MP</strong><small>Emotional Intelligence Coach</small></div>
              </div>
              <div><a className="text-action" href="#booking">Connect with Thruptha ↗</a></div>
            </motion.div>
          </div>
        </section>

        <Services />

        <section id="program" className="section section-navy">
          <motion.div {...reveal}>
            <div className="eyebrow"><i /> FEATURED PROGRAM</div>
            <h2>Emotional intelligence <em>in action.</em></h2>
            <p style={{ marginTop: 12, maxWidth: 580 }}>A practical training program for employees and leaders.</p>
          </motion.div>

          <div className="program-body">
            <motion.div className="work-photo" {...reveal}>
              <Image src="/workshop.jpg" alt="Illustrative workplace learning session" fill sizes="(max-width: 820px) 100vw, 55vw" />
            </motion.div>

            <motion.div className="program-tabs" {...reveal}>
              <div className="tab-buttons">
                {['What you’ll learn', 'Why it matters'].map((t, i) => (
                  <button aria-pressed={active === i} key={t} onClick={() => setActive(i)}>
                    {active === i && <motion.span layoutId="programTabPill" className="tab-pill" transition={{ type: 'spring', stiffness: 360, damping: 30 }} />}
                    <span>{t}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                  <h3>{active === 0 ? 'Learning outcomes' : 'Benefits for organizations'}</h3>
                  <ul>
                    {(active === 0 ? outcomes : benefits).map((v, i) => (
                      <motion.li key={v} initial={reduced ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                        <span>0{i + 1}</span>{v}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div className="audience-row" {...reveal}>
            <strong>Who it’s for</strong>
            <div className="chips">{audiences.map((a) => <span key={a}>{a}</span>)}</div>
          </motion.div>
        </section>

        <section className="section section-canvas" id="clients">
          <motion.div {...reveal}>
            <div className="eyebrow"><i /> CLIENTS</div>
            <h2>Trusted for emotional <em>intelligence training.</em></h2>
          </motion.div>
          <div className="logo-marquee">
            <div className="logo-track">
              {[0, 1].map((copy) => (
                <div className="logo-group" key={copy} aria-hidden={copy === 1}>
                  {clients.map(([name, file]) => (
                    <div className="logo-tile" key={name}>
                      <img src={'/logos/' + file} alt={copy === 0 ? name : ''} loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <ClientReviews />
        <Resources />
      </main>

      <Footer />
    </>
  )
}


