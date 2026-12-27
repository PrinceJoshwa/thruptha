from pathlib import Path
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf8')
a=s.index('const photos='); b=s.index(' <div className="certificate-feature">',a)
s=s[:a]+"""export default function Resources(){
 const reduced=useReducedMotion()
 return <>
 <section className="resources section" id="resources"><div className="eyebrow">CREDENTIALS</div><h2>Training <em>credentials.</em></h2>
"""+s[b:]
a=s.index(' {selected!==null&&'); b=s.index('\n </section>',a)
s=s[:a]+s[b:]
s=s.replace("import {useState} from 'react'\n",'')
p.write_text(s,encoding='utf8')
p=Path('app/ProgramDetails.jsx')
s=p.read_text(encoding='utf8')
a=s.index(' <section className="services-list section">'); b=s.index(' <section className="paths section">',a)
s=s[:a]+s[b:]
p.write_text(s,encoding='utf8')
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
s=s.replace("import Footer from './Footer'","import Footer from './Footer'\nimport Services,{ServiceIcon} from './Services'")
s=s.replace('<ProgramDetails/><Resources/>','<Services/><ProgramDetails/><Resources/>')
s=s.replace('<div className="pillar-top"><span>{n} / 04</span><b>{icon}</b></div>','<div className="pillar-top"><span>{n} / 04</span><b><ServiceIcon type={[\'presence\',\'emotion\',\'workplace\',\'graphology\'][i]}/></b></div>')
s=s.replace("['Resources','#resources']","['Services','#services'],['Credentials','#resources']")
p.write_text(s,encoding='utf8')
p=Path('app/Footer.jsx')
s=p.read_text(encoding='utf8').replace('<a href="#resources">Hall of Fame</a>','<a href="#services">Services offered</a><a href="#resources">Credentials</a>')
p.write_text(s,encoding='utf8')
