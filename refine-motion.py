from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf-8-sig')
s=s.replace("['Presence That Feels','Authentic.','Leadership That','Connects.']","['Presence That Feels Authentic.','Leadership That Connects.']")
s=s.replace("i===1||i===3?'italic':''","i===1?'italic':''")
s=s.replace('<div className="panel-rule"/>','''<svg className="panel-art" viewBox="0 0 500 500" aria-hidden="true">
 {Array.from({length:15},(_,i)=><motion.ellipse key={i} cx="250" cy="250" rx={70+i*10} ry={150+i*5} transform={'rotate('+(i*3-28)+' 250 250)'} fill="none" stroke="#e99b61" strokeWidth=".8" initial={{pathLength:reduced?1:0,opacity:0}} animate={{pathLength:1,opacity:.65}} transition={{duration:1.8,delay:reduced?0:.25+i*.055,ease:'easeInOut'}}/>)}
 </svg><div className="panel-rule"/>''')
s=s.replace('<div className="panel-main"><span>INSPIRING HAPPINESS BY</span>','<div className="panel-main"><span>INSPIRING HAPPINESS BY</span>')
p.write_text(s,encoding='utf8')
