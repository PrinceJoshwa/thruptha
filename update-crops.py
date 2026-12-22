from pathlib import Path
from shutil import copyfile
for i in range(1,8):
 copyfile(f'public/profile-{i}.png',f'public/portrait-clean-{i}.png')
p=Path('app/Resources.jsx')
s=p.read_text(encoding='utf8').replace('/profile-','/portrait-clean-')
p.write_text(s,encoding='utf8')
