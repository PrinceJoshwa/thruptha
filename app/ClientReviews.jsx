 'use client'
import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const reviews = [
  { name: 'Ambika Chilveri', text: 'Truptha has been nothing short of an angel in my life! ❤️ Although I’ve known her for a relatively short time, she has supported me through some of my toughest moments with so much warmth, patience, and understanding. Her emotional intelligence, angel guidance, and verbal clearance sessions have helped me gain immense clarity and navigate my emotions better. What I admire most is her ability to make herself available whenever I need her, always guiding me with the care of a sister from another mother. I’m genuinely grateful for her presence, wisdom, and support in my healing journey. Some people are truly blessings in disguise, and Truptha is one of them. Highly recommended! ❤️' },
  { name: 'Chethana', text: 'I had a great experience with the one-on-one emotional intelligence coaching by Thruptha. The sessions were personalized and highly insightful, helping me better understand and manage my emotions. What stood out most was how Thruptha takes you back to the basics, building a strong foundation before moving deeper. Her warm and empathetic approach creates a safe space for reflection while offering practical, real-life strategies. I highly recommend this coaching for anyone looking to grow in self-awareness and emotional resilience.' },
  { name: 'Mukesh K Iyer', text: "I cannot recommend Thruptha enough! I’ve known her for some time, and her passion for helping people find their 'best selves' is contagious. She is a powerhouse when it comes to Image Management and Communication Skills. She helped me understand the nuances of International Etiquette and Emotional Intelligence in a way that felt practical, not just theoretical. From Resume Writing to Stress Management, she covers it all with such grace and expertise. If you're a professional looking to level up your Personal Branding or a company needing a Corporate Trainer who actually delivers, Thruptha is your person!" },
  { name: 'Rajna TR', text: 'I had attended an image management presentation conducted by Truptha and it was very insightful. Most of the things mentioned were something we already knew about but application wise in our daily life negligible and it was refreshing to see it presented and laid out well and actually made you think more about how we coordinate and dress up. I was quite impressed by the cluster techniques mentioned. Apart from this I have had a graphology session to work it her which I must say was mind blowing. Gave a totally new insight into my life and how I looked at things and made me reckon things that was buried deep. Altogether life changed for the better I must say! Definitely help build my confidence and faith in myself!' }
]

export default function ClientReviews() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const move = (step) => setActive(current => (current + step + reviews.length) % reviews.length)
  const current = reviews[active]
  return <section className="section section-canvas reviews-section" id="reviews">
    <div className="eyebrow"><i /> CLIENT EXPERIENCES</div>
    <h2>Client <em>reviews.</em></h2>
    <motion.div className="review-composition" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : .55, ease: [0.22, 1, 0.36, 1] }}>
      <div className="review-event-photo">
        <Image src="/review-event.jpeg" alt="Portrait at the Dubai Rising Falcon event" width={400} height={400} />
      </div>
      <div className="review-quote-panel">
        <div className="review-quote-mark" aria-hidden="true">“</div>
        <div aria-live="polite" aria-atomic="true" className="review-quote-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={reduced ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? {} : { opacity: 0, x: -8 }} transition={{ duration: reduced ? 0 : .22 }}>
              <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote><p>{current.text}</p><footer>{current.name}</footer></blockquote>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="review-navigation">
          <div className="review-pages" aria-label="Choose a review">{reviews.map((review, index) =>
            <button key={review.name} className={index === active ? 'selected' : ''} aria-label={'Review by ' + review.name} aria-pressed={index === active} onClick={() => setActive(index)} />
          )}</div>
          <div className="review-arrows"><button onClick={() => move(-1)} aria-label="Previous review">←</button><button onClick={() => move(1)} aria-label="Next review">→</button></div>
        </div>
      </div>
    </motion.div>
  </section>
}
