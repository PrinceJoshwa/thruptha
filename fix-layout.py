from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8').replace('</div>)}</div></div></div></section>','</div>)}</div></div></section>')
p.write_text(s,encoding='utf8')
