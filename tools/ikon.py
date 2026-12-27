"""Açık lisanslı biyoloji çizimleri (bioicons).
 ara: python3 tools/ikon.py ara bacteri            -> yolları listeler (regex, İngilizce)
 gor: python3 tools/ikon.py gor yol1 yol2 ...      -> /tmp/ikon.png önizleme
 al : python3 tools/ikon.py al <yol> <ad>          -> public/img/ikon/<ad>.svg + lisans kaydı
"""
import sys,re,os,glob,json,shutil,subprocess
B='/home/claude/bio/static/icons/'; V='/home/claude/vetnot/'
c=sys.argv[1]
if c=='ara':
    r=re.compile(sys.argv[2],re.I)
    L=[p[len(B):] for p in glob.glob(B+'**/*.svg',recursive=True) if r.search(os.path.basename(p)) and '/cc-by-sa' not in p]
    for p in L[:60]: print(p, os.path.getsize(B+p)//1024,'KB')
    print(len(L),'sonuç')
elif c=='gor':
    from PIL import Image,ImageDraw
    import cairosvg,io
    P=sys.argv[2:]; S=Image.new('RGB',(260*min(5,len(P)),280*((len(P)+4)//5)),'white'); d=ImageDraw.Draw(S)
    for i,p in enumerate(P):
        try: im=Image.open(io.BytesIO(cairosvg.svg2png(url=B+p,output_width=250))).convert('RGBA'); im.thumbnail((250,250)); S.paste(im,((i%5)*260,(i//5)*280+18),im)
        except Exception as e: print(p,e)
        d.text(((i%5)*260+3,(i//5)*280+3),str(i+1)+' '+os.path.basename(p)[:36],fill='black')
    S.save('/tmp/ikon.png'); print('/tmp/ikon.png')
else:
    p,ad=sys.argv[2:4]; a=p.split('/')
    if os.path.getsize(B+p)>400*1024: sys.exit('çok büyük (>400KB), başka seç')
    shutil.copy(B+p,V+f'public/img/ikon/{ad}.svg')
    json.dump({'ad':ad,'dosya':a[-1],'lisans':a[0].upper(),'yazar':a[-2].replace('_',' ')},open(V+f'credits/{ad}.json','w'),ensure_ascii=False)
    print('tamam: ikon/'+ad+'.svg')
