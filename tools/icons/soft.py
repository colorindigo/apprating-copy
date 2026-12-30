# «Плитки» с тонкими слоями: владелец 29.12 — «тоньше линии у иконок и нежнее переход».
# Слоёв больше, каждый тоньше; цвет от верхней плитки к карточке идёт непрерывно, без скачка после первой.
# Запуск: python3 soft.py <куда> [слоёв шаг толщина]   → iso-tiles-ads.svg, -rating.svg, -launch.svg и те же с -on
import sys,os
out=sys.argv[1]; N,GAP,TH=[float(v) for v in (sys.argv[2:5] or (13,6.4,2))]; N=int(N)
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'gen.py')).read(); exec(src[:src.index("out={}")])
def soft(pal,shapes,ax,cap=3.6):
    p=Pic(pal); w=pal=='w'; hi=dict(top=(1,.92),side=(.5,.74)) if w else dict(top=(.46,.2),side=(.06,.26)); lo=dict(top=(.9,.78),side=(.62,.76)) if w else dict(top=(.8,.66),side=(.5,.62))
    for i in range(N):
        t=i/(N-1); last=i==N-1; m=t**2.2; f=0 if last else 1-(.03+.87*t**1.7)      # m — насыщенность, f — насколько слой растворён в карточке
        k={q:tuple(a+(b-a)*m for a,b in zip(lo[q],hi[q])) for q in hi}
        p.ext([sq(44,21)],(0,0,i*GAP),X,Y,Z,TH*1.5 if last else TH,fade=f,**k)
    p.pal='v'; level(p,shapes,(0,0,(N-1)*GAP+TH*1.5),ax,cap,**(dict(top=(.46,.2),side=(0,.2)) if w else dict(top=(1.2,.97),side=(.66,.84))))
    return p
k=lambda sh,m,dx=0,dy=0:[[scale(l,m,dx,dy) for l in s] for s in sh]
SH={'ads':(k([[one_horn()],[arc2(8,0,46,8,33)]],.7,-3,1),FL),'rating':(k([[star(40,.53,9)]],.8,0,-1.5),FR),'launch':(k([[rnd([(-25,-33),(37,0),(-25,33)],10)]],.8),FL)}
V={q+on:soft(pal,*a) for q,a in SH.items() for on,pal in (('','v'),('-on','w'))}   # -on — белая, для фиолетовой карточки под курсором
os.makedirs(out,exist_ok=True)
for q,p in V.items(): open(os.path.join(out,'iso-tiles-'+q+'.svg'),'w').write(p.svg(h=116))
print(out,{q:round(os.path.getsize(os.path.join(out,'iso-tiles-'+q+'.svg'))/1024,1) for q in V})
