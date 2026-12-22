'use client'
import {useState} from 'react'
import Image from 'next/image'
import Booking from './Booking'
import {motion,useReducedMotion} from 'motion/react'
const photos=[
 ['/portrait-clean-1.png','School counsellor','MA Psychology · Counselling and guidance','A school counsellor with training in child and adolescent counselling and career guidance. Her work focuses on guiding adolescents and encouraging community service.'],
 ['/portrait-clean-2.png','Sowmya Puttaraju','MPhil · PhD','A psychology practitioner and researcher who brings an inquisitive approach to human behaviour, group learning and individual psychotherapy.'],
 ['/portrait-clean-3.png','Life skills & EI trainer','Life skills · Emotional intelligence · Coaching','A trainer and coach working with individuals and organizations on life skills and emotional intelligence.'],
 ['/portrait-clean-4.png','Gini Padmanabhan','MSc Psychology · Certified CBT therapist','A behavioural counsellor and wellness and happiness coach with experience working with adolescents and families.'],
 ['/portrait-clean-5.png','Eshwar Sundaresan','Psychology · Play therapy · Bibliotherapy','An author and psychology practitioner whose interests include adolescent mental health and therapeutic approaches.'],
 ['/portrait-clean-6.png','Anu Krishna','NLP trainer · Coach · Author','A performance coach, NLP trainer, author and international speaker. Her programs draw on a range of personal development practices.'],
 ['/portrait-clean-7.png','Jennifer Tavares','MSc Psychology · Career counselling','Founder of Pledge Academy, with experience as a nurse, counsellor, special educator and trainer.']
]
export default function Resources(){
 const [selected,setSelected]=useState(null)
 const [date,setDate]=useState(''),[time,setTime]=useState(''),[name,setName]=useState('')
 const reduced=useReducedMotion()
 const mail='mailto:support@thruptha.com?cc=Teaminspiringhappiness%40gmail.com&subject='+encodeURIComponent('30-minute discovery call')+'&body='+encodeURIComponent('Hello Thruptha,\n\nI would like to book a 30-minute discovery call.\nName: '+name+'\nPreferred date: '+date+'\nPreferred time and time zone: '+time+'\n\nPlease confirm availability. Thank you.')
 return <>
 <section className="resources section" id="resources"><div className="eyebrow">05 / HALL OF FAME</div><h2>Hall of <em>Fame.</em></h2><p className="resource-intro">Explore the professional profiles shared in the Thruptha moodboard.</p>
 <div className="gallery">{photos.map(([src,label,qualification,bio],i)=><motion.button key={src} className="gallery-item" onClick={()=>setSelected(i)} whileHover={reduced?{}:{y:-5}}><span className="gallery-image"><Image src={src} alt={label} fill sizes="(max-width: 700px) 100vw, 33vw"/></span><span className="profile-copy"><strong>{label}</strong><small>{qualification}</small><span>{bio}</span><em>View portrait ↗</em></span></motion.button>)}</div>
 <p className="image-note">Profile summaries transcribed from the supplied moodboard. Some titles are descriptive where names were unclear.</p>
 <div className="certificate-feature"><Image src="/certificate.jpg" alt="Certificate of completion for Thruptha MP, Certified Emotional Intelligence Trainer and Coach" width={1230} height={885}/><div><div className="eyebrow">CREDENTIALS</div><h3>Certified Emotional Intelligence Trainer and Coach</h3><p>Certificate of completion awarded to Thruptha MP.</p><a href="/certificate.jpg" target="_blank" rel="noreferrer">View certificate ↗</a></div></div><div className="resource-links">{[['Certificates','Request information about training certificates.'],['Media & press','Enquire about media coverage and PR publications.'],['Client portfolio','Request relevant workshop and coaching examples.']].map(([title,desc])=><a key={title} href={'mailto:support@thruptha.com?subject='+encodeURIComponent(title+' enquiry')}><strong>{title}</strong><span>{desc}</span><b>↗</b></a>)}</div>
 {selected!==null&&<div className="gallery-overlay" role="dialog" aria-modal="true" aria-label={photos[selected][1]} onClick={()=>setSelected(null)} onKeyDown={e=>{if(e.key==='Escape')setSelected(null)}}><div className="gallery-dialog" onClick={e=>e.stopPropagation()}><button autoFocus className="close-gallery" onClick={()=>setSelected(null)} aria-label="Close gallery">×</button><div className="dialog-image"><Image src={photos[selected][0]} alt={photos[selected][1]} fill sizes="80vw"/></div><div className="dialog-controls"><button onClick={()=>setSelected((selected+photos.length-1)%photos.length)}>← Previous</button><span>{photos[selected][1]}</span><button onClick={()=>setSelected((selected+1)%photos.length)}>Next →</button></div></div></div>}
 </section>
 <section className="session-section section" id="sessions"><div className="eyebrow">06 / SESSION PHOTOGRAPHY</div><h2>Learning <em>in practice.</em></h2><p className="resource-intro">A visual record of workshops, coaching and corporate learning sessions. Request the session archive for approved high-resolution photographs.</p><div className="session-strip"><div><Image src="/team.jpg" alt="Illustrative facilitated workshop" fill sizes="50vw"/><span>Team workshops</span></div><div><Image src="/workshop.jpg" alt="Illustrative collaborative session" fill sizes="50vw"/><span>Collaborative learning</span></div></div><p className="image-note">Illustrative workshop imagery. Contact us for the session archive.</p></section><section className="press section" id="press"><div className="eyebrow">MEDIA & REACH</div><h2>In the <em>media.</em></h2><p className="resource-intro">Media and publication enquiries for coverage, interviews and PR collaborations.</p><motion.div className="press-marquee" initial={{opacity:0,y:reduced?0:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
 <div className="press-track">{[0,1].map(copy=><div className="press-group" key={copy} aria-hidden={copy===1}>{[
 ['The Hindu','the-hindu','https://www.thehindu.com'],
 ['Hindustan Times','hindustan-times','https://www.hindustantimes.com'],
 ['Financial Express','financial-express','https://www.financialexpress.com'],
 ['Deccan Chronicle','deccan-chronicle','https://www.deccanchronicle.com'],
 ['The Times of India','times-of-india','https://timesofindia.indiatimes.com'],
 ['NDTV','ndtv','https://www.ndtv.com'],
 ['Firstpost','firstpost','https://www.firstpost.com']
 ].map(([name,icon,url],i)=><motion.a key={icon} href={url} target="_blank" rel="noreferrer" tabIndex={copy===1?-1:0} title={name} aria-label={'Visit '+name} whileHover={reduced?{}:{y:-5,scale:1.04}} whileTap={reduced?{}:{scale:.96}} transition={{type:'spring',stiffness:300,damping:20}}><span className="press-icon-inner"><Image src={'/media-icons/'+icon+'.png'} alt="" width={64} height={64}/></span><span className="press-tooltip">{name}</span></motion.a>)}</div>)}</div>
 </motion.div><p className="image-note">Publication names appear in the supplied reference. Contact us for article links.</p></section><Booking/>
 </>
}


