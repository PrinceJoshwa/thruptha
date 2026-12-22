from PIL import Image
from pathlib import Path
import glob
im=Image.open(glob.glob(r'C:\Users\maria\AppData\Local\Temp\codex-clipboard-9d0cae01*.png')[0]).convert('RGB')
boxes=[(411,73,488,151),(179,206,261,287),(431,202,484,268),(173,328,259,406),(446,318,529,400),(175,428,261,514),(437,439,538,535)]
for i,box in enumerate(boxes):
 im.crop(box).save(Path('public')/f'profile-{i+1}.png')
