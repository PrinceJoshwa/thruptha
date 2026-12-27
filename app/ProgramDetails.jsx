'use client'
import {useState} from 'react'
import {motion,useReducedMotion} from 'motion/react'
const topics=[
 {title:'Image & Executive Presence',items:['Personal branding and professional image','Wardrobe guidance and colour-cluster techniques','Business and international etiquette'],description:'Develop a considered professional presence across meetings, presentations and professional settings.'},
 {title:'Emotional Intelligence & Soft Skills',items:['Communication and confidence','Stress management and emotional regulation','One-to-one coaching and practical feedback'],description:'Build the habits that support clear communication, empathy and confident leadership.'},
 {title:'Workplace Happiness',items:['Team workshops','Corporate culture programs','Collaboration and workplace wellbeing'],description:'Help teams explore the everyday behaviours that support positive workplace relationships.'},
 {title:'Graphology Insights',items:['Handwriting reflection','Signature analysis for self-awareness','Ethical discussion of interpretation and limitations'],description:'Use handwriting as a reflective prompt. Graphology is not a validated method for assessing personality or making employment decisions.'}
]
const benefits=['Leadership effectiveness','Conflict resolution','Communication clarity','Team collaboration','Employee retention']
const learning=['Develop self-awareness and emotional regulation','Build empathy and social awareness','Improve communication and influence','Handle difficult conversations effectively','Strengthen leadership presence']
export default function ProgramDetails(){
 const [selected,setSelected]=useState(0)
 const reduced=useReducedMotion()
 return <>
 <section className="detail-section section" id="pillar-details"><div className="eyebrow">EXPLORE THE PILLARS</div><h2>What we <em>work on.</em></h2>
 <div className="detail-layout"><div className="detail-tabs" aria-label="Explore expertise">{topics.map((t,i)=><button key={t.title} aria-pressed={selected===i} className={selected===i?'active':''} onClick={()=>setSelected(i)}><span>0{i+1}</span>{t.title}<b>↗</b></button>)}</div>
 <motion.div key={selected} className="detail-panel" initial={{opacity:0,y:reduced?0:12}} animate={{opacity:1,y:0}} transition={{duration:.45}}><h3>{topics[selected].title}</h3><p>{topics[selected].description}</p><ul>{topics[selected].items.map(t=><li key={t}>{t}</li>)}</ul><a href="#booking">Discuss this pillar ↗</a></motion.div></div></section>
 <section className="ei-details section"><div className="eyebrow">EMOTIONAL INTELLIGENCE TRAINING</div><h2>Designed for <em>organizations.</em></h2><div className="ei-columns"><article><h3>Why it matters</h3><p>Emotional intelligence supports stronger relationships and more constructive responses at work. Training can help teams focus on these priorities.</p><ul>{benefits.map(t=><li key={t}>{t}</li>)}</ul></article><article><h3>What participants learn</h3><ul>{learning.map(t=><li key={t}>{t}</li>)}</ul></article><article><h3>Who should attend</h3><ul>{['Senior leaders and executives','Mid-level and people managers','First-time managers','Sales and client-facing teams','High-potential employees','Organizations focused on collaboration and workplace culture'].map(t=><li key={t}>{t}</li>)}</ul></article></div></section>
 <section className="paths section"><div className="eyebrow">LEARNING FORMATS</div><h2>Choose your <em>path.</em></h2><div className="path-grid"><article><span>01 / INDIVIDUAL</span><h3>One-to-one transformation</h3><p>Personal coaching for professional image, confidence, communication and leadership presence.</p><a href="#booking">Enquire about coaching ↗</a></article><article><span>02 / ORGANIZATIONS</span><h3>Corporate & team sessions</h3><p>Workshops and culture programs tailored to leaders, managers and client-facing teams.</p><a href="#booking">Enquire about a workshop ↗</a></article></div></section>
 </>
}
