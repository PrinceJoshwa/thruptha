from pathlib import Path
p=Path('app/page.jsx')
s=p.read_text(encoding='utf8')
start=s.index('<div className="client-logo-panel">')
end=s.index('</div></motion.section>',start)+len('</div>')
s=s[:start]+'''<div className="logo-marquee" aria-label="Client companies"><div className="logo-track">{[0,1].map(copy=><div key={copy} className="logo-group" aria-hidden={copy===1}>{[
 ['Arabian Industries','arabian.png'],['Godrej','Godrej_Logo.svg'],['Glenmark','glenmark.png'],['Larsen & Toubro','Larsen-&-Toubro-Logo.svg'],['Crompton Greaves','Crompton_Greaves_Logo.svg'],['Malabar','malabar.png'],['LG','LG_Electronics_Logo_(modern).svg'],['DNV','DNV_GL_logo.svg'],['Toshiba','Toshiba_logo.svg'],['Burns & McDonnell','burns.png'],['ONGC','ONGC_Logo.svg']
 ].map(([name,file])=><div className="logo-tile" key={name}><img src={'/logos/'+file} alt={copy===0?name:''} loading="lazy"/></div>)}</div>)}</div></div>'''+s[end:]
p.write_text(s,encoding='utf8')
