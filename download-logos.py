import hashlib,urllib.request
from pathlib import Path
names=['Godrej Logo.svg','Toshiba logo.svg','Larsen-&-Toubro-Logo.svg','Glenmark Pharmaceuticals Logo.svg','DNV logo.svg','ONGC Logo.svg','LG Electronics logo.svg','Crompton Greaves Logo.svg','Malabar Gold and Diamonds logo.svg','Burns & McDonnell logo.svg','Arabian Industries logo.svg']
out=Path('public/logos');out.mkdir(exist_ok=True)
for name in names:
 f=name.replace(' ','_'); h=hashlib.md5(f.encode()).hexdigest()
 url='https://upload.wikimedia.org/wikipedia/commons/'+h[0]+'/'+h[:2]+'/'+urllib.parse.quote(f)
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'ThrupthaHomepage/1.0'})
  data=urllib.request.urlopen(req,timeout=15).read()
  if b'<svg' not in data[:1500]: raise ValueError('not svg')
  (out/f).write_bytes(data)
  print('OK',f)
 except Exception as e: print('SKIP',f,str(e))
