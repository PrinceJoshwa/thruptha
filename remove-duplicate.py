from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
a=s.index(' <section className="coach-section section"')
b=s.index('<ProgramDetails/>',a)
s=s[:a]+' '+s[b:]
s=s.replace("['Coach','#coach'],","")
s=s.replace('<a className="under" href="#coach">Meet the coach ↗</a>','<a className="under" href="#booking">Book a discovery call ↗</a>')
p.write_text(s,encoding='utf8')
