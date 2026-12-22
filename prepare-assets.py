from PIL import Image
from pathlib import Path
out=Path('public'); out.mkdir(exist_ok=True)
d=Path(r'C:\Users\maria\Downloads')
logo=Image.open(d/'Thruptha website moodboard (1).png').convert('RGB')
logo.crop((510,930,1840,1600)).resize((798,402)).save(out/'brand.png')
poster=Image.open(d/'Thruptha website moodboard (2).png').convert('RGB')
poster.crop((675,860,1230,1415)).save(out/'thruptha-portrait.jpg',quality=95)
cert=Image.open(d/'Thruptha website moodboard.png').convert('RGB')
cert.crop((270,265,2320,1740)).resize((1230,885)).save(out/'certificate.jpg',quality=92)
import glob
src=Image.open(glob.glob(r'C:\Users\maria\AppData\Local\Temp\codex-clipboard-6266ff1f*.png')[0])
src.crop((399,350,1120,469)).save(out/'client-logos.png')
profiles=Image.open(glob.glob(r'C:\Users\maria\AppData\Local\Temp\codex-clipboard-9d0cae01*.png')[0])
for i,box in enumerate([(410,73,488,151),(179,206,261,287),(447,201,504,283),(174,328,244,408),(447,318,538,405),(176,428,255,533),(437,439,537,535)]):
 profiles.crop(box).save(out/f'profile-{i+1}.png')
