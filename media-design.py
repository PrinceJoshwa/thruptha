from pathlib import Path
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf-8')
a=s.index('<div className="press-list">')
b=s.index('<p className="image-note">',a)
s=s[:a]+'''<div className="press-icons">{[
 ['The Hindu','the-hindu','https://www.thehindu.com'],
 ['Hindustan Times','hindustan-times','https://www.hindustantimes.com'],
 ['Financial Express','financial-express','https://www.financialexpress.com'],
 ['Deccan Chronicle','deccan-chronicle','https://www.deccanchronicle.com'],
 ['The Times of India','times-of-india','https://timesofindia.indiatimes.com'],
 ['NDTV','ndtv','https://www.ndtv.com'],
 ['Firstpost','firstpost','https://www.firstpost.com']
 ].map(([name,icon,url],i)=><motion.a key={icon} href={url} target="_blank" rel="noreferrer" title={name} aria-label={'Visit '+name} initial={{opacity:0,y:reduced?0:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.55,delay:reduced?0:i*.07}} whileHover={reduced?{}:{y:-5}}><Image src={'/media-icons/'+icon+'.png'} alt="" width={64} height={64}/></motion.a>)}</div>'''+s[b:]
p.write_text(s,encoding='utf8')
