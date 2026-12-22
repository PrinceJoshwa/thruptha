from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
s=s.replace("import ProgramDetails from './ProgramDetails'","import ProgramDetails from './ProgramDetails'\nimport Footer from './Footer'")
a=s.index('<motion.section {...reveal} className="contact section"')
b=s.index('</>\n}',a)
s=s[:a]+'''</main><Footer/>'''+s[b:]
p.write_text(s,encoding='utf8')
