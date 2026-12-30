"""Slayt görselini siteye al.
 raw : python3 tools/fig.py raw <ana|biy|fiz|vir|mik|lab> <060_2> <ders> <ad> [x0 y0 x1 y1 yüzde]
 page: python3 tools/fig.py page <biy|..> <slayt no> <ders> <ad> [x0 y0 x1 y1 yüzde]
 Dosya varsa durur; üstüne yazmak için sona --yenile ekle.
"""
import os, sys
from PIL import Image
R='/home/claude/'
A=[x for x in sys.argv[1:] if x!='--yenile']
m,src,k,ders,ad=A[:5]; box=[float(x) for x in A[5:9]]
o=f'{R}vetnot/public/img/{ders}/{ad}.webp'
if os.path.exists(o) and '--yenile' not in sys.argv: sys.exit(f'{o} zaten var. Üstüne yazmak için sona --yenile ekle.')
if m=='raw': im=Image.open(f'{R}raw/{src}/{k}.png').convert('RGB')
else:
    import pypdfium2 as p
    pg=p.PdfDocument(f'{R}src/{src}.pdf')[int(k)-1]; im=pg.render(scale=1800/pg.get_width()).to_pil().convert('RGB')
if box: w,h=im.size; im=im.crop((int(w*box[0]/100),int(h*box[1]/100),int(w*box[2]/100),int(h*box[3]/100)))
if im.width>1280: im=im.resize((1280,round(im.height*1280/im.width)),Image.LANCZOS)
im.save(o,quality=84,method=6); print(o,im.size)
