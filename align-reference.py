from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf-8-sig')
a=s.index(' <motion.div className="hero-photo"')
b=s.index('\n </section>',a)
s=s[:a]+''' <motion.div className="hero-panel" initial={{opacity:0,y:reduced?0:18}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:reduced?0:.25,ease:[.22,1,.36,1]}}>
 <div className="panel-rule"/><div className="panel-main"><span>INSPIRING HAPPINESS BY</span><strong>Thruptha MP</strong><i/></div>
 <div className="panel-foot"><span>EMOTIONAL INTELLIGENCE COACH</span><span>01 / 04</span></div>
 </motion.div>'''+s[b:]
s=s.replace("['Presence that','feels authentic.','Leadership that','connects.']","['Presence That Feels','Authentic.','Leadership That','Connects.']")
p.write_text(s,encoding='utf8')
