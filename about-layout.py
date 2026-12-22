from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf-8-sig')
a=s.index(' <motion.section {...reveal} id="about"')
b=s.index('\n <section className="expertise',a)
s=s[:a]+''' <section id="about" className="about section">
 <motion.div className="about-art" initial={{opacity:0,x:reduced?0:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.2}} transition={{duration:1,ease:[.22,1,.36,1]}}>
 <Image src="/coach-poster.jpg" alt="Inspiring Happiness by Thruptha, emotional intelligence coach" width={1100} height={1357} sizes="(max-width: 760px) 80vw, 35vw"/>
 </motion.div>
 <motion.div className="about-copy" {...reveal}><div className="eyebrow">01 / ABOUT THRUPTHA</div><h2>Human insight.<br/><em>Professional impact.</em></h2><p>Thruptha creates practical learning experiences that bring together executive presence, emotional intelligence and workplace wellbeing. Our approach helps people build confidence, communicate clearly and connect with purpose.</p><a className="under" href="#coach">Meet the coach ↗</a></motion.div>
 </section>'''+s[b:]
p.write_text(s,encoding='utf8')
