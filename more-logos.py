import hashlib,urllib.request,urllib.parse,time
from pathlib import Path
from PIL import Image
out=Path('public/logos')
names=['ONGC Logo.svg','DNV GL logo.svg','LG Electronics Logo (modern).svg']
for name in names:
 f=name.replace(' ','_'); h=hashlib.md5(f.encode()).hexdigest()
 url='https://upload.wikimedia.org/wikipedia/commons/'+h[0]+'/'+h[:2]+'/'+urllib.parse.quote(f)
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'ThrupthaHomepage/1.0'})
  data=urllib.request.urlopen(req,timeout=20).read()
  if b'<svg' not in data[:1500]: raise ValueError('not svg')
  (out/f).write_bytes(data);print('OK',f)
 except Exception as e: print('SKIP',f,e)
 time.sleep(2)
im=Image.open('public/client-logos.png')
for name,box in {'arabian':(0,0,92,52),'glenmark':(119,0,214,52),'malabar':(0,62,94,119),'burns':(495,62,590,119)}.items():
 im.crop(box).save(out/(name+'.png'))
