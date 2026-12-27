// 'use client'
// import {useState} from 'react'
// import {motion,useReducedMotion} from 'motion/react'
// const shapes={
//  emotion:<><path d="M12 20S3 15 3 8.8C3 4 9 2.5 12 7c3-4.5 9-3 9 1.8C21 15 12 20 12 20Z"/><path d="M5 12h4l2-4 3 7 2-3h3"/></>,
//  happiness:<><circle cx="12" cy="12" r="9"/><path d="M8 14c1 3 7 3 8 0M8 9h.1M16 9h.1"/></>,
//  skills:<><path d="M3 5h13v9H8l-4 3v-3H3Z"/><path d="M17 9h4v10h-3l-3 3v-4H9"/></>,
//  image:<><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.5"/><path d="M5 17c1-4 7-4 8 0m2-7h3m-3 4h3"/></>,
//  graphology:<><path d="m4 17 12-12 3 3L7 20l-4 1Z M13 8l3 3M3 23h18"/></>,
//  presence:<><circle cx="12" cy="7" r="3"/><path d="M5 21v-3a7 7 0 0 1 14 0v3M8 15l4 4 4-4"/></>,
//  workplace:<><circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3M3 11a3 3 0 0 1 3-5m15 5a3 3 0 0 0-3-5M2 19v-3a4 4 0 0 1 3-4m17 7v-3a4 4 0 0 0-3-4"/></>
// }
// export function ServiceIcon({type}){return <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[type]}</svg>}
// const services=[
//  ['emotion','Emotional Intelligence Coaching','Build emotional awareness, manage stress and strengthen resilience through one-to-one coaching.'],
//  ['happiness','Happiness Coaching','Explore practical habits that support wellbeing and a more fulfilling everyday life.'],
//  ['skills','Soft Skill Training','Develop communication, confidence and collaboration through practical learning.'],
//  ['image','Image Management','Refine your professional image, personal branding, wardrobe and etiquette.'],
//  ['graphology','Graphology','Explore handwriting and signature analysis as a reflective self-awareness practice.']
// ]
// export default function Services(){
//  const [active,setActive]=useState(0)
//  const reduced=useReducedMotion()
//  const [icon,title,desc]=services[active]
//  return <section className="services-showcase section" id="services">
//  <motion.div className="services-heading" initial={{opacity:0,y:reduced?0:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.65}}>
//  <div className="eyebrow"><i/> SERVICES OFFERED</div><h2>Find your <em>focus.</em></h2><p>Explore the services available from Inspiring Happiness by Thruptha.</p></motion.div>
//  <div className="service-explorer"><div className="service-menu" aria-label="Explore services">{services.map(([key,name],i)=><button key={key} onClick={()=>setActive(i)} aria-pressed={active===i}><span className="service-num">0{i+1}</span><span>{name}</span><b aria-hidden="true">↗</b></button>)}</div>
//  <motion.div className="service-detail" key={icon} initial={{opacity:0,x:reduced?0:14}} animate={{opacity:1,x:0}} transition={{duration:.4,ease:[.22,1,.36,1]}}>
//  <div className="detail-art"><motion.div className="detail-icon" initial={{scale:reduced?1:.85,rotate:reduced?0:-8}} animate={{scale:1,rotate:0}} transition={{type:'spring',stiffness:180,damping:16}}><ServiceIcon type={icon}/></motion.div></div>
//  <div className="detail-copy"><small>0{active+1} / 05</small><h3>{title}</h3><p>{desc}</p><a href="#booking" className="text-action">Enquire about this service <span>↗</span></a></div></motion.div></div>
//  </section>
// }
'use client'
import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'

const shapes = {
  emotion: <><path d="M12 20S3 15 3 8.8C3 4 9 2.5 12 7c3-4.5 9-3 9 1.8C21 15 12 20 12 20Z" /><path d="M5 12h4l2-4 3 7 2-3h3" /></>,
  happiness: <><circle cx="12" cy="12" r="9" /><path d="M8 14c1 3 7 3 8 0M8 9h.1M16 9h.1" /></>,
  skills: <><path d="M3 5h13v9H8l-4 3v-3H3Z" /><path d="M17 9h4v10h-3l-3 3v-4H9" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2.5" /><path d="M5 17c1-4 7-4 8 0m2-7h3m-3 4h3" /></>,
  graphology: <><path d="m4 17 12-12 3 3L7 20l-4 1Z M13 8l3 3M3 23h18" /></>,
  presence: <><path d="M12 3l2.7 5.6L21 9.5l-4.5 4.4 1.1 6.2L12 17.2l-5.6 2.9 1.1-6.2L3 9.5l6.3-.9L12 3Z" /></>,
  workplace: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-3a6 6 0 0 1 12 0v3" /></>
}

export function ServiceIcon({ type }) {
  return (
    <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[type]}
    </svg>
  )
}

const services = [
  ['emotion', 'Emotional Intelligence Coaching', 'Build emotional awareness, manage stress and strengthen resilience through one-to-one coaching.'],
  ['happiness', 'Happiness Coaching', 'Explore practical habits that support wellbeing and a more fulfilling everyday life.'],
  ['skills', 'Soft Skill Training', 'Develop communication, confidence and collaboration through practical learning.'],
  ['image', 'Image Management', 'Refine your professional image, personal branding, wardrobe and etiquette.'],
  ['graphology', 'Graphology', 'Explore handwriting and signature analysis as a reflective self-awareness practice.']
]

export default function Services() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const [icon, title, desc] = services[active]

  return (
    <section className="section section-canvas" id="services">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="eyebrow"><i /> SERVICES OFFERED</div>
        <h2>Find your <em>focus.</em></h2>
      </motion.div>

      <div className="service-explorer">
        <div className="service-menu" aria-label="Explore services">
          {services.map(([key, name], i) => (
            <motion.button
              key={key}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              initial={reduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduced ? {} : { x: 4 }}
            >
              {active === i && <motion.span layoutId="servicePill" className="service-pill" transition={{ type: 'spring', stiffness: 360, damping: 32 }} />}
              <span className="service-num">0{i + 1}</span>
              <span>{name}</span>
              <b aria-hidden="true">↗</b>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="service-detail"
            key={icon}
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="detail-art">
              <div className="orbit" />
              <div className="orbit orbit-two" />
              <motion.div
                className="detail-icon"
                initial={reduced ? false : { scale: 0.75, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 230, damping: 16 }}
              >
                <ServiceIcon type={icon} />
              </motion.div>
            </div>
            <div className="detail-copy">
              <small>0{active + 1} / 05</small>
              <h3>{title}</h3>
              <p>{desc}</p>
              <a href="#booking" className="text-action">Enquire about this service ↗</a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}