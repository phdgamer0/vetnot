"""Slayt kapsamı: her slayttaki sözcük köklerinin ne kadarı derste geçiyor? python3 tools/kapsam.py <kaynak> <ders> [bas son]"""
import re,sys,glob
src,ders=sys.argv[1:3]; a,b=(int(x) for x in sys.argv[3:5]) if len(sys.argv)>4 else (1,9999)
low=lambda s:s.replace('İ','i').replace('I','ı').lower().replace('ı','i').replace('â','a').replace('î','i').replace('­','')
W=lambda s:re.findall(r'[a-zçğöşü0-9]+',low(s))
T=' '.join(open(f).read() for f in glob.glob(f'content/{ders}/*.*')+glob.glob(f'src/widgets/{ders}/*.tsx'))
K=set(); [K.add(w[:5]) for w in W(T)]
D=set('olarak olan icin veya ile gibi daha cok bir bunlar sonra kadar onun olur eder edilir'.split())
t=open(f'/home/claude/src/{src}.txt').read(); n=0
for m in re.finditer(r'(?ms)^\[(\d+)\] (.*?)(?=^\[\d+\] |\Z)',t):
    p=int(m[1]); w={x[:5] for x in W(m[2]) if len(x)>4 and x not in D}
    if not(a<=p<=b) or len(w)<5: continue
    y=[x for x in w if x not in K]; r=1-len(y)/len(w)
    if r<.6: n+=1; print(p,f'%{r*100:.0f}',m[2][:60].replace('\n',' '),'|',' '.join(sorted(y))[:110])
print('zayıf slayt:',n)
