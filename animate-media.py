from pathlib import Path
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf8')
a=s.index('<div className="press-icons">')
b=s.index('<p className="image-note">',a)
s=s[:a]+'''<motion.div className="press-marquee" initial={{opacity:0,y:reduced?0:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.8,ease:[.22,1,.36,1]}}>
 <div className="press-track">{[0,1].map(copy=><div className="press-group" key={copy} aria-hidden={copy===1}>{[
 ['The Hindu','the-hindu','https://www.thehindu.com'],
 ['Hindustan Times','hindustan-times','https://www.hindustantimes.com'],
 ['Financial Express','financial-express','https://www.financialexpress.com'],
 ['Deccan Chronicle','deccan-chronicle','https://www.deccanchronicle.com'],
 ['The Times of India','times-of-india','https://timesofindia.indiatimes.com'],
 ['NDTV','ndtv','https://www.ndtv.com'],
 ['Firstpost','firstpost','https://www.firstpost.com']
 ].map(([name,icon,url],i)=><motion.a key={icon} href={url} target="_blank" rel="noreferrer" tabIndex={copy===1?-1:0} title={name} aria-label={'Visit '+name} whileHover={reduced?{}:{y:-5,scale:1.04}} whileTap={reduced?{}:{scale:.96}} transition={{type:'spring',stiffness:300,damping:20}}><span className="press-icon-inner"><Image src={'/media-icons/'+icon+'.png'} alt="" width={64} height={64}/></span><span className="press-tooltip">{name}</span></motion.a>)}</div>)}</div>
 </motion.div>'''+s[b:]
p.write_text(s,encoding='utf8')
