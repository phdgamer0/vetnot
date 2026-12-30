"""Anatomi fotoğraflarında nokta ve çerçeve konumları.
 goster : python3 tools/nokta.py goster 241            -> slayttaki görseller, numara/ok ucu/çerçeve konumları (yüzde) ve /tmp/nokta-241.png önizleme
 kirp   : python3 tools/nokta.py kirp 241_4 x0 y0 x1 y1 [slayt] -> görsel fig.py ile bu yüzdelerle kırpılırsa yeni konumlar
 dene   : python3 tools/nokta.py dene content/anatomi/04-x.md   -> dosyadaki etiketli/farklar bloklarını (ve yanındaki sorular.yaml ile verilen .yaml dosyalarındaki g/n sorularını) fotoğraf üstüne çizer: /tmp/nokta-04-x-1.png ...
"""
import sys,json,re,os,math
from PIL import Image,ImageDraw,ImageFont
import yaml
R='/home/claude/'; V=R+'vetnot/'; F=lambda n: ImageFont.load_default(n)
def ciz(d,W,H,x,y,ad,renk='#ffb224',boy=20):
    X,Y=x*W/100,y*H/100; r=max(7,W*.011); d.ellipse((X-r-1,Y-r-1,X+r+1,Y+r+1),outline='black',width=5); d.ellipse((X-r,Y-r,X+r,Y+r),outline=renk,width=3)
    b=d.textbbox((0,0),ad,font=F(boy)); w,h=b[2]-b[0],b[3]-b[1]; tx,ty=X+r+3,Y-h/2-3
    if tx+w+6>W: tx=X-r-w-9
    d.rectangle((tx-2,ty,tx+w+4,ty+h+8),fill='black'); d.text((tx+1,ty+1),ad,fill=renk,font=F(boy))
c=sys.argv[1]
if c=='goster':
    J=json.load(open(R+'src/ana_etiket.json'))
    for no in sys.argv[2:]:
        t=open(R+'src/ana_etiket.txt').read(); m=re.search(r'(?ms)^\[%s\] .*?(?=^\[\d+\] |\Z)'%no,t); print(m[0] if m else 'yok')
        L=[g for g in J[no] if g['px'][0]>=150]; ims=[]
        for g in L:
            im=Image.open(f"{R}raw/ana/{g['dosya']}.png").convert('RGB'); k=min(620/im.width,620/im.height); im=im.resize((round(im.width*k),round(im.height*k))); d=ImageDraw.Draw(im); W,H=im.size; ok={o['yazi'] for o in g['ok']+g['cizgi']}
            for o in g['ok']+[z for z in g['cizgi'] if z.get('yazi')]: ciz(d,W,H,o['x'],o['y'],o['yazi'] or '?','#ff6b5e')
            for o in g['yazi']:
                if o['yazi'] not in ok: ciz(d,W,H,o['x'],o['y'],o['yazi'][:26],'#6fe3ff')
            for q in g['cerceve']: d.rectangle((q[0]*W/100,q[1]*H/100,(q[0]+q[2])*W/100,(q[1]+q[3])*H/100),outline='#7dff6b',width=3)
            d.rectangle((0,0,8+9*len(g['dosya'])+90,20),fill='yellow'); d.text((3,2),f"{g['dosya']} {g['px'][0]}x{g['px'][1]}",fill='black',font=F(16)); ims.append(im)
        if ims:
            S=Image.new('RGB',(sum(i.width+8 for i in ims),max(i.height for i in ims)),'#777'); x=0
            for i in ims: S.paste(i,(x,0)); x+=i.width+8
            S.save(f'/tmp/nokta-{no}.png'); print(f'/tmp/nokta-{no}.png  (kırmızı: ok ucu, mavi: doğrudan yazı, yeşil: çerçeve)')
elif c=='kirp':
    ad=sys.argv[2]; a,b,e,f=(float(v) for v in sys.argv[3:7]); J=json.load(open(R+'src/ana_etiket.json')); K=lambda x,y:(round((x-a)/(e-a)*100,1),round((y-b)/(f-b)*100,1))
    for no,L in J.items():
        if len(sys.argv)>7 and no!=sys.argv[7]: continue
        for g in L:
            if g['dosya']!=ad: continue
            print(f'[{no}]'); [print('  ok ucu',o['yazi'],K(o['x'],o['y'])) for o in g['ok']]; [print('  yazı',o['yazi'],K(o['x'],o['y'])) for o in g['yazi']]
            [print('  çerçeve',[*K(q[0],q[1]),round(q[2]/(e-a)*100,1),round(q[3]/(f-b)*100,1)]) for q in g['cerceve']]
else:
    for yol in sys.argv[2:]:
        s=open(yol).read(); P=[]
        def ekle(bas,g,N=(),C=()):
            y=V+'public/img/'+g
            if not os.path.exists(y): print('YOK',g); return
            im=Image.open(y).convert('RGB'); k=min(700/im.width,700/im.height); im=im.resize((round(im.width*k),round(im.height*k))); d=ImageDraw.Draw(im); W,H=im.size
            for x,yy,ad in N: ciz(d,W,H,x,yy,ad)
            for q in C: d.rectangle((q[0]*W/100,q[1]*H/100,(q[0]+q[2])*W/100,(q[1]+q[3])*H/100),outline='#ffb224',width=3)
            T=Image.new('RGB',(max(W,260),H+26),'white'); T.paste(im,(0,26)); ImageDraw.Draw(T).text((3,3),bas[:int(max(W,260)/8.2)],fill='black',font=F(16)); P.append(T)
        if yol.endswith('.md'):
            for tur,ham in re.findall(r'(?ms)^```(etiketli|farklar)\s*\n(.*?)^```',s):
                b=yaml.safe_load(ham)
                if tur=='etiketli' and b.get('gorsel'): ekle(b.get('baslik',''),b['gorsel'],[(n['x'],n['y'],f"{i+1} {n['ad']}") for i,n in enumerate(b['noktalar'])])
                if tur=='farklar':
                    for f in b['farklar']:
                        for i,g in enumerate(f.get('gorseller') or []):
                            q=(f.get('cerceve') or [None]*9)[i]; q=[] if not q else [q] if not isinstance(q[0],list) else q
                            if g: ekle(f"{f['ad']}: {b['turler'][i]}",g,(),q)
        else:
            d=yaml.safe_load(s); Q=[q for v in d.values() for q in v] if isinstance(d,dict) else [q for x in d for q in x.get('sorular',[])]
            for q in Q:
                if q.get('g'):
                    n=q.get('n') or []; n=[n] if n and not isinstance(n[0],list) else n; cv=q['o'][q['c']] if 'o' in q else q.get('c')
                    ekle(f"{q['s'][:46]} = {str(cv)[:40]}",q['g'],[(p[0],p[1],str(p[2]) if len(p)>2 else '') for p in n])
        ad=os.path.basename(yol).replace('.sorular.yaml','-soru').replace('.md','').replace('.yaml','')
        for j in range(0,len(P),6):
            L=P[j:j+6]; ro=[L[:3],L[3:]]; w=max(sum(i.width+8 for i in r) for r in ro if r); h=sum(max(i.height for i in r)+8 for r in ro if r); S=Image.new('RGB',(w,h),'#777'); y=0
            for r in ro:
                x=0
                for i in r: S.paste(i,(x,y)); x+=i.width+8
                if r: y+=max(i.height for i in r)+8
            o=f'/tmp/nokta-{ad}-{j//6+1}.png'; S.save(o); print(o)
        if not P: print('fotoğraflı blok yok')
