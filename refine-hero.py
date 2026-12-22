from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
a=s.index(' <motion.div className="hero-panel"')
b=s.index('\n </section>',a)
s=s[:a]+''' <motion.div className="hero-panel" initial={{opacity:0,y:reduced?0:24}} animate={{opacity:1,y:0}} transition={{duration:1,delay:reduced?0:.2,ease:[.22,1,.36,1]}}>
 <div className="panel-heading"><span>INSPIRING HAPPINESS</span><span>EST. / THRUPTHA</span></div>
 <svg className="sun-art" viewBox="0 0 480 300" aria-hidden="true">
 <defs><clipPath id="sunClip"><path d="M0 0H480V205H0Z"/></clipPath><linearGradient id="sunFill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f9b563"/><stop offset="1" stopColor="#e66d2b"/></linearGradient></defs>
 <g clipPath="url(#sunClip)"><motion.circle cx="240" cy="161" r="77" fill="url(#sunFill)" initial={{y:reduced?0:80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:1.5,delay:reduced?0:.35,ease:[.22,1,.36,1]}}/></g>
 {Array.from({length:11},(_,i)=><motion.path key={i} d={'M '+(18+i*5)+' '+(205+i*5)+' Q 240 '+(190+i*7)+' '+(462-i*5)+' '+(205+i*5)} fill="none" stroke="#ed9a5a" strokeWidth="1" initial={{pathLength:reduced?1:0,opacity:0}} animate={{pathLength:1,opacity:.72-i*.035}} transition={{duration:1.4,delay:reduced?0:.55+i*.055,ease:'easeInOut'}}/>)}
 {Array.from({length:5},(_,i)=><motion.path key={i} d={'M '+(151-i*10)+' 173 A '+(89+i*10)+' '+(89+i*10)+' 0 0 1 '+(329+i*10)+' 173'} fill="none" stroke="#e59a61" strokeWidth=".8" initial={{pathLength:reduced?1:0}} animate={{pathLength:1}} transition={{duration:1.5,delay:reduced?0:.4+i*.12}}/>)}
 </svg>
 <div className="panel-main"><span>BY THRUPTHA</span><strong>Thruptha MP</strong></div>
 <div className="panel-foot"><span>EMOTIONAL INTELLIGENCE COACH</span><span>01 / 04</span></div>
 </motion.div>'''+s[b:]
p.write_text(s,encoding='utf8')
