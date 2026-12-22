import urllib.request
from pathlib import Path
from PIL import Image
from io import BytesIO
sites={'the-hindu':'thehindu.com','hindustan-times':'hindustantimes.com','financial-express':'financialexpress.com','deccan-chronicle':'deccanchronicle.com','times-of-india':'timesofindia.indiatimes.com','ndtv':'ndtv.com','firstpost':'firstpost.com'}
out=Path('public/media-icons');out.mkdir(exist_ok=True)
for name,domain in sites.items():
 try:
  req=urllib.request.Request('https://www.google.com/s2/favicons?domain='+domain+'&sz=128',headers={'User-Agent':'Mozilla/5.0'})
  data=urllib.request.urlopen(req,timeout=20).read()
  im=Image.open(BytesIO(data)).convert('RGBA');im.save(out/(name+'.png'));print(name,im.size)
 except Exception as e:print(name,e)
