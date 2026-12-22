from pathlib import Path
p=Path('app/ProgramDetails.jsx')
s=p.read_text(encoding='utf-8-sig')
s=s.replace('<section className="paths section">','''<section className="services-list section"><div className="eyebrow">SERVICES OFFERED</div><h2>Coaching for <em>everyday life.</em></h2><div className="service-list">{[['Emotional Intelligence Coaching','Master emotions, manage stress and build resilience through one-to-one sessions.'],['Happiness Coaching','Explore habits that support wellbeing and a more fulfilling daily life.'],['Soft Skill Training','Practice communication, confidence and collaboration.'],['Image Management','Develop your professional image, wardrobe and etiquette.'],['Graphology','Reflect on handwriting and signatures in a non-diagnostic setting.']].map(([title,desc],i)=><details key={title}><summary><span>0{i+1}</span>{title}<b>+</b></summary><p>{desc}</p><a href="#booking">Enquire about this service ↗</a></details>)}</div></section>
 <section className="paths section">''')
p.write_text(s,encoding='utf8')
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf-8-sig')
s=s.replace('<section className="booking section"','''<section className="press section" id="press"><div className="eyebrow">MEDIA & REACH</div><h2>In the <em>media.</em></h2><p className="resource-intro">Media and publication enquiries for coverage, interviews and PR collaborations.</p><div className="press-list">{['The Hindu','Hindustan Times','Financial Express','Deccan Chronicle','The Times of India','NDTV','Firstpost'].map(n=><span key={n}>{n}</span>)}</div><p className="image-note">Publication names appear in the supplied reference. Contact us for article links.</p></section><section className="booking section"''')
s=s.replace('<a href="mailto:support@thruptha.com">support@thruptha.com ↗</a>','''<a href="mailto:support@thruptha.com">support@thruptha.com ↗</a><br/><a href="mailto:teaminspiringhappiness@gmail.com">teaminspiringhappiness@gmail.com ↗</a><br/><a href="tel:+919900182509">+91 99001 82509 ↗</a>''')
s=s.replace('A practical training program for employees and leaders.','A practical training program for employees and leaders.')
p.write_text(s,encoding='utf8')
