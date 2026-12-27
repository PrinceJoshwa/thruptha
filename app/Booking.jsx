// 'use client'
// import {useState} from 'react'
// import {motion,useReducedMotion} from 'motion/react'
// export default function Booking(){
//  const [name,setName]=useState(''),[date,setDate]=useState(''),[time,setTime]=useState(''),[zone,setZone]=useState('IST')
//  const reduced=useReducedMotion()
//  const mail='mailto:support@thruptha.com?cc=teaminspiringhappiness%40gmail.com&subject='+encodeURIComponent('30-minute discovery call')+'&body='+encodeURIComponent('Hello Thruptha,\n\nI would like to request a discovery call.\nName: '+name+'\nPreferred date: '+date+'\nPreferred time: '+time+' '+zone+'\n\nPlease confirm availability. Thank you.')
//  return <section className="booking-v2" id="booking"><motion.div className="booking-story" initial={{opacity:0,y:reduced?0:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.75}}>
//  <div className="booking-kicker"><span/> DISCOVERY CALL</div>
//  <h2>Let’s find a <em>time.</em></h2>
//  <p>Tell us when you’re free for a conversation about coaching, workshops or corporate programs.</p>
//  <div className="booking-facts"><div><span className="fact-icon">◷</span><span><b>30 minutes</b><small>Introductory conversation</small></span></div><div><span className="fact-icon">↗</span><span><b>Online call</b><small>Time confirmed by email</small></span></div></div>
//  <div className="booking-contact"><a href="mailto:support@thruptha.com">support@thruptha.com ↗</a><a href="tel:+919900182509">+91 99001 82509 ↗</a></div>
//  </motion.div>
//  <motion.div className="booking-card" initial={{opacity:0,y:reduced?0:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.8,delay:reduced?0:.12}}>
//  <div className="booking-card-head"><span className="booking-calendar-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h3m3 0h3m-9 3h3"/></svg></span><div><small>BOOK A CONVERSATION</small><h3>Request a call</h3></div></div>
//  {process.env.NEXT_PUBLIC_CALENDLY_URL ? <a className="booking-submit" href={process.env.NEXT_PUBLIC_CALENDLY_URL} target="_blank" rel="noreferrer">Choose a time on Calendly ↗</a> :
//  <form onSubmit={e=>{e.preventDefault();window.location.href=mail}}>
//  <label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" autoComplete="name"/></label>
//  <div className="booking-fields"><label>Preferred date<input required type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label>Preferred time<input required type="time" value={time} onChange={e=>setTime(e.target.value)}/></label></div>
//  <label>Time zone<select value={zone} onChange={e=>setZone(e.target.value)}>{['IST','GST','UTC','SGT','GMT','EST','PST','AEST'].map(z=><option key={z}>{z}</option>)}</select></label>
//  <button className="booking-submit" type="submit">Request a 30-minute call <span>↗</span></button>
//  <small className="booking-note">Your email app will open to send the request. We’ll confirm availability by email.</small>
//  </form>}
//  </motion.div></section>
// }
'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export default function Booking() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [zone, setZone] = useState('IST')
  const reduced = useReducedMotion()

  const mail =
    'mailto:support@thruptha.com?cc=teaminspiringhappiness%40gmail.com&subject=' +
    encodeURIComponent('30-minute discovery call') +
    '&body=' +
    encodeURIComponent(
      'Hello Thruptha,\n\nI would like to request a discovery call.\nName: ' +
        name +
        '\nPreferred date: ' +
        date +
        '\nPreferred time: ' +
        time +
        ' ' +
        zone +
        '\n\nPlease confirm availability. Thank you.'
    )

  return (
    <section className="booking-v2" id="booking">
      <motion.div
        className="booking-story"
        initial={reduced ? false : { opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="booking-kicker"><span /> DISCOVERY CALL</div>
        <h2>Let’s find a <em>time.</em></h2>
        <p style={{ marginTop: 14 }}>Tell us when you’re free for a conversation about coaching, workshops or corporate programs.</p>
        <div className="booking-facts">
          <motion.div whileHover={reduced ? {} : { y: -3 }}>
            <span className="fact-icon">◷</span>
            <span><b>30 minutes</b><small>Introductory conversation</small></span>
          </motion.div>
          <motion.div whileHover={reduced ? {} : { y: -3 }}>
            <span className="fact-icon">↗</span>
            <span><b>Online call</b><small>Time confirmed by email</small></span>
          </motion.div>
        </div>
        <div className="booking-contact">
          <a href="mailto:support@thruptha.com">support@thruptha.com ↗</a>
          <a href="tel:+919900182509">+91 99001 82509 ↗</a>
        </div>
      </motion.div>

      <motion.div
        className="booking-card"
        initial={reduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, delay: reduced ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="booking-card-head">
          <motion.span
            className="booking-calendar-icon"
            animate={reduced ? {} : { rotate: [0, -5, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7 3v4m10-4v4M3 10h18M8 14h3m3 0h3m-9 3h3" />
            </svg>
          </motion.span>
          <div>
            <small>BOOK A CONVERSATION</small>
            <h3>Request a call</h3>
          </div>
        </div>

        {process.env.NEXT_PUBLIC_CALENDLY_URL ? (
          <a className="booking-submit" href={process.env.NEXT_PUBLIC_CALENDLY_URL} target="_blank" rel="noreferrer">
            Choose a time on Calendly <span>↗</span>
          </a>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); window.location.href = mail }}>
            <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" autoComplete="name" /></label>
            <div className="booking-fields">
              <label>Preferred date<input required type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
              <label>Preferred time<input required type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
            </div>
            <label>Time zone<select value={zone} onChange={(e) => setZone(e.target.value)}>{['IST', 'GST', 'UTC', 'SGT', 'GMT', 'EST', 'PST', 'AEST'].map((z) => <option key={z}>{z}</option>)}</select></label>
            <motion.button className="booking-submit" type="submit" whileHover={reduced ? {} : { scale: 1.01 }} whileTap={reduced ? {} : { scale: 0.98 }}>
              Request a 30-minute call <span>↗</span>
            </motion.button>
            <small className="booking-note">Your email app will open to send the request. We’ll confirm availability by email.</small>
          </form>
        )}
      </motion.div>
    </section>
  )
}