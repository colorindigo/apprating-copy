from iso import *
FL=dict(A=NY,B=NX); FR=dict(A=X,B=NY)
R1,Rw=one_rocket()
BELL=rnd([(-12,-12),(22,-36),(30,-36),(30,36),(22,36),(-12,12)],[3,9,5,5,9,3]); GRIP=rnd([(-38,-12),(-17,-12),(-17,12),(-38,12)],[10,2,2,10]); HAN=rnd([(-33,-16),(-18,-16),(-10,-42),(-25,-42)],[2,2,6,6])
HORN=[[GRIP],[HAN],[BELL],[arc2(6,0,38,6.5,34)]]
def level(p,shapes,O,ax,t,**k):
    c=lambda s:dot(add(ax['A'],ax['B'],0),VIEW)*sum(u for u,_ in s[0])/len(s[0])+dot(ax['B'],VIEW)*sum(v for _,v in s[0])/len(s[0])
    for s in sorted(shapes,key=c): p.ext(s,O,ax['A'],ax['B'],Z,t,**k)
FADE=[.74,.58,.4,.2,0]
SOLID=dict(top=(.6,.28),side=(0,.25)); PALE=dict(top=(.78,.6),side=(.35,.55))
def sheets(pal,shapes,ax,step=(0,0,11),n=5):
    p=Pic(pal); T=dict(top=(1,.9),side=(.45,.65)) if pal=='w' else SOLID
    for i in range(n): last=i==n-1; level(p,shapes,tuple(c*i for c in step),ax,7 if last else 3,fade=FADE[i],**(T if last else PALE))
    return p
# стопка плиток уходит вниз: каждая следующая ближе к цвету карточки, нижняя с ним почти сливается
FT=[.97,.89,.77,.61,.42,.22,0]
def tiles(pal,shapes,ax,gap=13):
    p=Pic(pal); w=pal=='w'; n=len(FT)
    for i in range(n):
        last=i==n-1; k=dict(top=(1,.92),side=(.45,.7)) if w and last else dict(top=(.46,.2),side=(0,.22)) if last else PALE
        p.ext([sq(44,21)],(0,0,i*gap),X,Y,Z,6.5,fade=FT[i],**k)
    p.pal='v'; level(p,shapes,(0,0,(n-1)*gap+6.5),ax,5.5,**(dict(top=(.46,.2),side=(0,.2)) if w else dict(top=(1.2,.97),side=(.62,.82))))
    return p
def ripples(p,rs):
    for a,w,fd in rs: p.path([[P((x,y,0)) for x,y in sq(a,a*.48)],[P((x,y,0)) for x,y in sq(a-w,(a-w)*.48)]],xh(p.tone(.72,fd)))
def podium(p,lv=((31,8),(23,7))):
    z=0
    for i,(a,h) in enumerate(lv): p.ext([sq(a,a*.48)],(0,0,z),X,Y,Z,h,top=(1,.84) if i else (.9,.74),side=(.4,.62) if i else (.28,.5)); z+=h
    return z
CYL=[(0,.12),(.3,.3),(.62,.62),(.8,.5),(1,.28)]
def solid(pal,kind):
    p=Pic(pal); ripples(p,[(47.5,4.6,.66),(40,4,.42)]); z=podium(p); w=pal=='w'
    if w: CY=[(0,.5),(.3,.72),(.62,1),(.8,.92),(1,.7)]
    else: CY=CYL
    if kind=='star': p.ext([star(42,.54,9,0)],(-5,-7,z+32),X,Z,Y,14,top=(.66,.34),side=(.1,.02))
    if kind=='rocket':
        c=(0,0,z+16); fz=lambda a: rnd([(9,14),(27,-6),(27,-20),(9,-8)],[2,7,3,2])
        disc(p,(0,0,z+.2),X,Y,13,.45,.6); lathe(p,(0,0,z+3),Z,X,Y,[(0,3),(13,9)],[(0,.75),(.6,1),(1,.8)])
        for A,N in ((NX,Y),(NY,X)): p.ext([fz(0)],add(c,N,-2),A,Z,N,4,top=(.3,.12),side=(0,.15))
        prof=[(0,11),(6,14.5),(18,16),(30,15),(42,11.5),(52,6.5),(59,1.5)]; lathe(p,c,Z,X,Y,prof,CY)
        lathe(p,c,Z,X,Y,[(43,11.2),(52,6.5),(59,1.5)],[(0,0),(.3,.12),(.62,.36),(1,.08)])
        for A,N in ((X,Y),(Y,X)): p.ext([[(u*.92,v) for u,v in fz(0)]],add(c,N,-2),A,Z,N,4,top=(.36,.14),side=(0,.18))
        o=add(add(c,Z,27),(1,1,0),10.6); A=(-.7071,.7071,0); disc(p,o,A,Z,7.6,1.2,.92); disc(p,o,A,Z,5,.1,.4)
    if kind=='horn':
        O=(-9,0,z+31); p.ext([rnd([(-7,-24),(5,-24),(3,0),(-9,0)],[4,4,1,1])],add(O,(0,-4,0)),X,Z,Y,8,top=(.75,.55) if w else (.3,.14),side=(.4,.6) if w else (0,.2))
        lathe(p,O,X,Y,Z,[(-22,9),(-19,11.5),(-6,11.5)],[(0,1),(.35,.86),(1,.5)] if w else [(0,.6),(.35,.4),(1,.05)])
        lathe(p,O,X,Y,Z,[(-6,11.5),(4,14),(18,23),(26,30)],[(0,1.1),(.35,.95),(1,.55)] if w else [(0,.72),(.35,.5),(1,.1)])
        m=add(O,X,26); disc(p,m,Y,Z,30,1.1,.9); disc(p,m,Y,Z,25.5,.0,.42); disc(p,add(O,X,16),Y,Z,9,1,.8)
    return p
ST=[[star(40,.53,9)]]; RK=[[R1,Rw]]; k=lambda sh,m,dx=0,dy=0:[[scale(l,m,dx,dy) for l in s] for s in sh]
out={}
for pal in 'vw':
    out['sheets-horn-'+pal]=sheets(pal,[[one_horn()],[arc2(8,0,46,8,33)]],FL); out['sheets-star-'+pal]=sheets(pal,k(ST,.86),FR,step=(9,-1,-5)); out['sheets-rocket-'+pal]=sheets(pal,RK,FR)
    out['tiles-horn-'+pal]=tiles(pal,k([[one_horn()],[arc2(8,0,46,8,33)]],.7,-3,1),FL); out['tiles-star-'+pal]=tiles(pal,k(ST,.8,0,-1.5),FR); out['tiles-rocket-'+pal]=tiles(pal,k(RK,.7,0,-2),FR)
    for q in ('horn','star','rocket'): out['solid-'+q+'-'+pal]=solid(pal,q)
for q,p in out.items(): open(q+'.svg','w').write(p.svg(h=116) if q.startswith('tiles') else p.svg())
rows=''
for st in ('sheets','solid','tiles'):
    rows+='<div>'+''.join(f'<span style="background:{"#8c54e5" if pal=="w" else "#f6f3fb"}"><img src="{st}-{q}-{pal}.svg" width="230"><img src="{st}-{q}-{pal}.svg" width="88"></span>' for q,pal in (('horn','w'),('star','v'),('rocket','v')))+'</div>'
open('t.html','w').write('<style>body{margin:0;padding:16px;font:14px sans-serif}div{display:flex;gap:12px;margin-bottom:12px}span{border-radius:32px;padding:20px;display:flex;align-items:flex-end;gap:16px}img{display:block}</style>'+rows)
print({q:len(open(q+'.svg').read()) for q in out if q.endswith('v')})
