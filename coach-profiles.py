from pathlib import Path
from PIL import Image
src=Path(r'C:\Users\maria\Downloads\Thruptha website moodboard (2).png')
im=Image.open(src).convert('RGB')
im.thumbnail((1100,1400))
im.save('public/coach-poster.jpg',quality=91)
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf-8-sig')
a=s.index('const photos=');b=s.index('export default function Resources')
s=s[:a]+"""const photos=[
 ['/profile-1.png','School counsellor','MA Psychology · Counselling and guidance','A school counsellor with training in child and adolescent counselling and career guidance. Her work focuses on guiding adolescents and encouraging community service.'],
 ['/profile-2.png','Sowmya Puttaraju','MPhil · PhD','A psychology practitioner and researcher who brings an inquisitive approach to human behaviour, group learning and individual psychotherapy.'],
 ['/profile-3.png','Life skills & EI trainer','Life skills · Emotional intelligence · Coaching','A trainer and coach working with individuals and organizations on life skills and emotional intelligence.'],
 ['/profile-4.png','Gini Padmanabhan','MSc Psychology · Certified CBT therapist','A behavioural counsellor and wellness and happiness coach with experience working with adolescents and families.'],
 ['/profile-5.png','Eshwar Sundaresan','Psychology · Play therapy · Bibliotherapy','An author and psychology practitioner whose interests include adolescent mental health and therapeutic approaches.'],
 ['/profile-6.png','Anu Krishna','NLP trainer · Coach · Author','A performance coach, NLP trainer, author and international speaker. Her programs draw on a range of personal development practices.'],
 ['/profile-7.png','Jennifer Tavares','MSc Psychology · Career counselling','Founder of Pledge Academy, with experience as a nurse, counsellor, special educator and trainer.']
]
"""+s[b:]
s=s.replace('photos.map(([src,label],i)=>','photos.map(([src,label,qualification,bio],i)=>')
s=s.replace('<span className="gallery-label"><span>{label}</span><b>↗</b></span>','<span className="profile-copy"><strong>{label}</strong><small>{qualification}</small><span>{bio}</span><em>View portrait ↗</em></span>')
s=s.replace('Portraits from the supplied moodboard. Select a portrait to view it larger.','Profile summaries transcribed from the supplied moodboard. Some titles are descriptive where names were unclear.')
s=s.replace('<section className="session-section section"','''<section className="session-section section"''')
p.write_text(s,encoding='utf8')
p=Path('app/page.jsx')
s=p.read_text(encoding='utf-8-sig')
s=s.replace("['About','#about'],","['About','#about'],['Coach','#coach'],")
s=s.replace('<ProgramDetails/><Resources/>','''<section className="coach-section section" id="coach"><motion.div {...reveal} className="coach-copy"><div className="eyebrow">MEET THE COACH</div><h2>Thruptha <em>MP.</em></h2><h3>Emotional Intelligence Coach</h3><p>Inspiring Happiness by Thruptha offers one-to-one sessions to help you master your emotions, manage stress and build resilience.</p><a className="btn" href="#booking">Book a discovery call ↗</a></motion.div><div className="coach-art"><Image src="/coach-poster.jpg" alt="Inspiring Happiness by Thruptha emotional intelligence coaching poster" width={1100} height={1357} sizes="(max-width: 760px) 90vw, 40vw"/></div></section><ProgramDetails/><Resources/>''')
p.write_text(s,encoding='utf8')
