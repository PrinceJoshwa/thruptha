from PIL import Image,ImageDraw,ImageFont
import glob
im=Image.open(glob.glob(r'C:\Users\maria\AppData\Local\Temp\codex-clipboard-9d0cae01*.png')[0]).convert('RGB')
im=im.resize((1540,1144))
d=ImageDraw.Draw(im)
for x in range(0,770,20):
 d.line((x*2,0,x*2,1144),fill=(180,210,240),width=1)
 d.text((x*2+2,4),str(x),fill='red')
for y in range(0,572,20):
 d.line((0,y*2,1540,y*2),fill=(180,210,240),width=1)
 d.text((2,y*2+2),str(y),fill='red')
im.save('crop-guide.png')
