from pathlib import Path
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf8')
s=s.replace("import Image from 'next/image'","import Image from 'next/image'\nimport Booking from './Booking'")
a=s.index('<section className="booking section"')
b=s.index('\n </>',a)
s=s[:a]+'<Booking/>'+s[b:]
p.write_text(s,encoding='utf8')
