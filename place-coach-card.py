from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
a=s.index('<div className="about-brand-art">');b=s.index('</div>',a)+len('</div>')
s=s[:a]+'''<Image src="/coach-card-framed.jpg" alt="Inspiring Happiness by Thruptha — Thruptha MP, Emotional Intelligence Coach, one-to-one sessions" width={950} height={1260} sizes="(max-width: 800px) 80vw 35vw"/>'''+s[b:]
p.write_text(s,encoding='utf8')
