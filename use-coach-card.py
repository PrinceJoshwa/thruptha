from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8').replace('/coach-poster.jpg','/coach-card-reference.jpg')
p.write_text(s,encoding='utf8')
