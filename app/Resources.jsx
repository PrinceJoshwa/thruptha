// 'use client'
// import Image from 'next/image'
// import Booking from './Booking'
// import {motion,useReducedMotion} from 'motion/react'
// export default function Resources(){
//  const reduced=useReducedMotion()
//  return <>
//  <section className="resources section" id="resources"><div className="eyebrow">CREDENTIALS</div><h2>Training <em>credentials.</em></h2>
//  <div className="certificate-feature"><Image src="/certificate.jpg" alt="Certificate of completion for Thruptha MP, Certified Emotional Intelligence Trainer and Coach" width={1230} height={885}/><div><div className="eyebrow">CREDENTIALS</div><h3>Certified Emotional Intelligence Trainer and Coach</h3><p>Certificate of completion awarded to Thruptha MP.</p><a href="/certificate.jpg" target="_blank" rel="noreferrer">View certificate ↗</a></div></div>
//  <div className="resource-links">{[['Certificates','Request information about training certificates.'],['Media & press','Enquire about media coverage and PR publications.'],['Client portfolio','Request relevant workshop and coaching examples.']].map(([title,desc])=><a key={title} href={'mailto:support@thruptha.com?subject='+encodeURIComponent(title+' enquiry')}><strong>{title}</strong><span>{desc}</span><b>↗</b></a>)}</div></section>
//  <section className="session-section section" id="sessions"><div className="eyebrow">06 / SESSION PHOTOGRAPHY</div><h2>Learning <em>in practice.</em></h2><p className="resource-intro">A visual record of workshops, coaching and corporate learning sessions. Request the session archive for approved high-resolution photographs.</p><div className="session-strip"><div><Image src="/team.jpg" alt="Illustrative facilitated workshop" fill sizes="50vw"/><span>Team workshops</span></div><div><Image src="/workshop.jpg" alt="Illustrative collaborative session" fill sizes="50vw"/><span>Collaborative learning</span></div></div><p className="image-note">Illustrative workshop imagery. Contact us for the session archive.</p></section>
//  <section className="press section" id="press"><div className="eyebrow">MEDIA & REACH</div><h2>In the <em>media.</em></h2><p className="resource-intro">Media and publication enquiries for coverage, interviews and PR collaborations.</p><motion.div className="press-marquee" initial={{opacity:0,y:reduced?0:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
//  <div className="press-track">{[0,1].map(copy=><div className="press-group" key={copy} aria-hidden={copy===1}>{[
//  ['The Hindu','the-hindu','https://www.thehindu.com'],['Hindustan Times','hindustan-times','https://www.hindustantimes.com'],['Financial Express','financial-express','https://www.financialexpress.com'],['Deccan Chronicle','deccan-chronicle','https://www.deccanchronicle.com'],['The Times of India','times-of-india','https://timesofindia.indiatimes.com'],['NDTV','ndtv','https://www.ndtv.com'],['Firstpost','firstpost','https://www.firstpost.com']
//  ].map(([name,icon,url])=><motion.a key={icon} href={url} target="_blank" rel="noreferrer" tabIndex={copy===1?-1:0} title={name} aria-label={'Visit '+name} whileHover={reduced?{}:{y:-5,scale:1.04}} whileTap={reduced?{}:{scale:.96}}><span className="press-icon-inner"><Image src={'/media-icons/'+icon+'.png'} alt="" width={64} height={64}/></span><span className="press-tooltip">{name}</span></motion.a>)}</div>)}</div></motion.div>
//  <p className="image-note">Publication names appear in the supplied reference. Contact us for article links.</p></section><Booking/></>
// }
'use client'
import Image from 'next/image'
import Booking from './Booking'
import { motion, useReducedMotion } from 'motion/react'

export default function Resources() {
  const reduced = useReducedMotion()
  const reveal = {
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }
  }

  return (
    <>
      <section className="resources section" id="resources">
        <motion.div {...reveal}>
          <div className="eyebrow"><i /> CREDENTIALS</div>
          <h2>Training <em>credentials.</em></h2>
        </motion.div>

        <motion.div className="certificate-feature" {...reveal}>
          <Image
            src="/certificate.jpg"
            alt="Certificate of completion for Thruptha MP, Certified Emotional Intelligence Trainer and Coach"
            width={1230}
            height={885}
          />
          <div>
            <div className="eyebrow"><i /> CERTIFIED</div>
            <h3>Certified Emotional Intelligence Trainer and Coach</h3>
            <p>Certificate of completion awarded to Thruptha MP.</p>
            <a href="/certificate.jpg" target="_blank" rel="noreferrer" className="text-action">View certificate ↗</a>
          </div>
        </motion.div>

        <div className="resource-links">
          {[
            ['Certificates', 'Request information about training certificates.'],
            ['Media & press', 'Enquire about media coverage and PR publications.'],
            ['Client portfolio', 'Request relevant workshop and coaching examples.']
          ].map(([title, desc], i) => (
            <motion.a
              key={title}
              href={'mailto:support@thruptha.com?subject=' + encodeURIComponent(title + ' enquiry')}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              <strong>{title}</strong>
              <span>{desc}</span>
              <b>↗</b>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="session-section section" id="sessions">
        <motion.div {...reveal}>
          <div className="eyebrow"><i /> 06 / SESSION PHOTOGRAPHY</div>
          <h2>Learning <em>in practice.</em></h2>
          <p className="resource-intro">A visual record of workshops, coaching and corporate learning sessions. Request the session archive for approved high-resolution photographs.</p>
        </motion.div>

        <motion.div className="session-strip" {...reveal}>
          <div>
            <Image src="/team.jpg" alt="Illustrative facilitated workshop" fill sizes="(max-width: 900px) 100vw, 65vw" />
            <span>Team workshops</span>
          </div>
          <div>
            <Image src="/workshop.jpg" alt="Illustrative collaborative session" fill sizes="(max-width: 900px) 100vw, 35vw" />
            <span>Collaborative learning</span>
          </div>
        </motion.div>
        <p className="image-note">Illustrative workshop imagery. Contact us for the session archive.</p>
      </section>

      <section className="press section" id="press">
        <motion.div {...reveal}>
          <div className="eyebrow"><i /> MEDIA & REACH</div>
          <h2>In the <em>media.</em></h2>
          <p className="resource-intro">Media and publication enquiries for coverage, interviews and PR collaborations.</p>
        </motion.div>

        <motion.div className="press-marquee" {...reveal}>
          <div className="press-track">
            {[0, 1].map((copy) => (
              <div className="press-group" key={copy} aria-hidden={copy === 1}>
                {[
                  ['The Hindu', 'the-hindu', 'https://www.thehindu.com'],
                  ['Hindustan Times', 'hindustan-times', 'https://www.hindustantimes.com'],
                  ['Financial Express', 'financial-express', 'https://www.financialexpress.com'],
                  ['Deccan Chronicle', 'deccan-chronicle', 'https://www.deccanchronicle.com'],
                  ['The Times of India', 'times-of-india', 'https://timesofindia.indiatimes.com'],
                  ['NDTV', 'ndtv', 'https://www.ndtv.com'],
                  ['Firstpost', 'firstpost', 'https://www.firstpost.com']
                ].map(([name, icon, url]) => (
                  <motion.a
                    key={icon}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={copy === 1 ? -1 : 0}
                    title={name}
                    aria-label={'Visit ' + name}
                    whileHover={reduced ? {} : { y: -6, scale: 1.06 }}
                    whileTap={reduced ? {} : { scale: 0.96 }}
                  >
                    <span className="press-icon-inner">
                      <Image src={'/media-icons/' + icon + '.png'} alt="" width={64} height={64} />
                    </span>
                    <span className="press-tooltip">{name}</span>
                  </motion.a>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
        <p className="image-note">Publication names appear in the supplied reference. Contact us for article links.</p>
      </section>

      <Booking />
    </>
  )
}