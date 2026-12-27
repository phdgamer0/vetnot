"""Slayt görselini siteye al.
 raw : python3 tools/fig.py raw <biy|fiz|vir|mik|lab> <060_2> <ders> <ad> [x0 y0 x1 y1 yüzde]
 page: python3 tools/fig.py page <biy|..> <slayt no> <ders> <ad> [x0 y0 x1 y1 yüzde]
"""
import sys
from PIL import Image
R='/home/claude/'
m,src,k,ders,ad=sys.argv[1:6]; box=[float(x) for x in sys.argv[6:10]]
if m=='raw': im=Image.open(f'{R}raw/{src}/{k}.png').convert('RGB')
else:
    import pypdfium2 as p
    pg=p.PdfDocument(f'{R}src/{src}.pdf')[int(k)-1]; im=pg.render(scale=1800/pg.get_width()).to_pil().convert('RGB')
if box: w,h=im.size; im=im.crop((int(w*box[0]/100),int(h*box[1]/100),int(w*box[2]/100),int(h*box[3]/100)))
if im.width>1280: im=im.resize((1280,round(im.height*1280/im.width)),Image.LANCZOS)
o=f'{R}vetnot/public/img/{ders}/{ad}.webp'; im.save(o,quality=84,method=6); print(o,im.size)
