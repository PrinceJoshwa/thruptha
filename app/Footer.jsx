// 'use client'
// import Image from 'next/image'
// import {motion,useReducedMotion} from 'motion/react'
// export default function Footer(){
//  const reduced=useReducedMotion()
//  return <footer className="site-footer" id="contact">
//  <motion.div className="footer-callout" initial={{opacity:0,y:reduced?0:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.7}}>
//  <div><div className="footer-kicker">START A CONVERSATION</div><h2>Ready to <em>connect?</em></h2><p>Explore coaching, workshops and corporate learning with Thruptha.</p></div>
//  <a className="footer-cta" href="#booking">Book a discovery call <span>↗</span></a>
//  </motion.div>
//  <div className="footer-main">
//  <div className="footer-brand"><a href="#top"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={190} height={96}/></a><p>Emotional intelligence coaching, image management and professional development.</p></div>
//  <div className="footer-links"><h3>Explore</h3><a href="#about">About Thruptha</a><a href="#expertise">Our expertise</a><a href="#program">Programs</a><a href="#services">Services offered</a><a href="#resources">Credentials</a><a href="#press">Media</a></div>
//  <div className="footer-links"><h3>Get in touch</h3><a href="mailto:support@thruptha.com">support@thruptha.com</a><a href="mailto:teaminspiringhappiness@gmail.com">teaminspiringhappiness@gmail.com</a><a href="tel:+919900182509">+91 99001 82509</a></div>
//  </div>
//  <div className="footer-bottom"><span>© Thruptha. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
//  </footer>
// }
'use client'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'

export default function Footer() {
  const reduced = useReducedMotion()

  return (
    <footer className="site-footer" id="contact">
      <motion.div
        className="footer-callout"
        initial={reduced ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <div className="footer-kicker">START A CONVERSATION</div>
          <h2>Ready to <em>connect?</em></h2>
          <p>Explore coaching, workshops and corporate learning with Thruptha.</p>
        </div>
        <motion.a
          className="footer-cta"
          href="#booking"
          whileHover={reduced ? {} : { scale: 1.03, y: -2 }}
          whileTap={reduced ? {} : { scale: 0.98 }}
        >
          Book a discovery call <span>↗</span>
        </motion.a>
      </motion.div>

      <motion.div
        className="footer-main"
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer-brand">
          <a href="#top"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={190} height={96} /></a>
          <p>Emotional intelligence coaching, image management and professional development.</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#about">About Thruptha</a>
          <a href="#expertise">Our expertise</a>
          <a href="#program">Programs</a>
          <a href="#services">Services offered</a>
          <a href="#resources">Credentials</a>
          <a href="#press">Media</a>
        </div>
        <div className="footer-links">
          <h3>Get in touch</h3>
          <a href="mailto:support@thruptha.com">support@thruptha.com</a>
          <a href="mailto:teaminspiringhappiness@gmail.com">teaminspiringhappiness@gmail.com</a>
          <a href="tel:+919900182509">+91 99001 82509</a>
        </div>
      </motion.div>

      <div className="footer-bottom">
        <span>© Thruptha. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}