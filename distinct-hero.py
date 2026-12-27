from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
a=s.index('function Artwork('); b=s.index('export default function Home()',a)
s=s[:a]+"""function Artwork({reduced}){return <div className="coach-visual">
 <svg className="visual-lines" viewBox="0 0 500 500" aria-hidden="true">{Array.from({length:12},(_,i)=><motion.circle key={i} cx="250" cy="250" r={95+i*12} fill="none" stroke="#e99559" strokeWidth="1" initial={{pathLength:reduced?1:0,opacity:0}} animate={{pathLength:1,opacity:.45}} transition={{duration:1.8,delay:reduced?0:i*.045}}/>)}</svg>
 <motion.div className="poster-frame" initial={{opacity:0,y:reduced?0:30,rotate:reduced?0:2}} animate={{opacity:1,y:0,rotate:0}} transition={{duration:1,ease:[.22,1,.36,1]}}>
 <Image src="/coach-card-reference.jpg" alt="Thruptha MP, emotional intelligence coach, Inspiring Happiness" width={1100} height={1357} priority sizes="(max-width: 800px) 65vw 30vw"/>
 </motion.div></div>}
""" +s[b:]
s=s.replace('className="hero-visual"','className="hero-visual"')
s=s.replace('<h1>{[\'Presence That Feels Authentic.\',\'Leadership That Connects.\']','<h1>{[\'Presence that feels authentic.\',\'Leadership that connects.\']')
s=s.replace('<Image src="/coach-card-reference.jpg" alt="Thruptha MP, emotional intelligence coach, Inspiring Happiness" width={1100} height={1357} sizes="(max-width: 760px) 85vw, 35vw"/>','''<div className="about-brand-art"><Image src="/brand.png" alt="Inspiring Happiness by Thruptha" width={798} height={402} sizes="(max-width: 760px) 85vw, 35vw"/><span>COACHING · TRAINING · WELLBEING</span></div>''')
s=s.replace('<section id="expertise" className="expertise-section section">','<section id="expertise" className="expertise-section section">')
p.write_text(s,encoding='utf8')
