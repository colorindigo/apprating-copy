# Знаки «запуск» для набора «Плитки» (карточка The app has just launched). Владелец 23.12 про прежнюю ракету: «убогая», «что ещё можно за запуск
# поставить не из ракет». Из шести он выбрал play — это iso-tiles-launch.svg; остальные — plane, sprout, flag, get, bars. Запуск: python3 launch.py
g=open('gen.py').read(); exec(g[:g.index("out={}")])
S2=2**-.5
def tile(pal='v',gap=13):
    p=Pic(pal); n=len(FT)
    for i in range(n):
        last=i==n-1; p.ext([sq(44,21)],(0,0,i*gap),X,Y,Z,6.5,fade=FT[i],**(dict(top=(.46,.2),side=(0,.22)) if last else PALE))
    return p,(n-1)*gap+6.5
W1=dict(top=(1.2,.97),side=(.62,.82)); W2=dict(top=(.9,.76),side=(.45,.62)); DK=dict(top=(.3,.12),side=(0,.15))
def put(p,z,parts,A,B,m,dx,dy,sy=1):
    key=lambda q:sum(dot(add(add((0,0,0),A,u),B,v),VIEW) for u,v in q[0][0])/len(q[0][0])
    for loops,h,st in sorted(parts,key=key): p.ext([[(x*m+dx,y*m*sy+dy) for x,y in l] for l in loops],(0,0,z),A,B,Z,h,**st)
AX=(X,NY); UP=((S2,-S2,0),(-S2,-S2,0))
V={}
def mk(n,parts,ax,m,dx,dy,sy=1): p,z=tile(); put(p,z,parts,ax[0],ax[1],m,dx,dy,sy); V[n]=p
FLx=(NY,NX); V={}
one=lambda l,h=5.5,st=W1:([l],h,st)
# play
mk('play',[one(rnd([(-25,-33),(37,0),(-25,33)],10),7)],FLx,.8,0,0)
# бумажный самолётик: два крыла, сгиб между ними, нижнее темнее
mk('plane',[one(rnd([(-44,10),(42,40),(-13,-5)],[4,3,3]),6.5),one(rnd([(43,37),(8,-46),(-9,-9)],[3,4,3]),6.5,W2)],AX,.66,-4,-4)
# росток: стебель и два листа
def leaf(w,h):
    a=bez((0,0),(0,h*.62),(w*.36,h),(w,h),12); b=bez((w,h),(w,h*.38),(w*.64,0),(0,0),12); return a+b[1:-1]
stem=rnd([(-4.5,-42),(4.5,-42),(4.5,6),(-4.5,6)],[4,4,1,1])
mk('sprout',[one(stem,5.5,W2),one([(x+3,y-4) for x,y in leaf(36,40)],6.5),one([(-x-3,y-16) for x,y in reversed(leaf(31,33))],6.5)],UP,.54,0,-2,1.42)
# флаг стоит на плитке: древко и полотнище в вертикальной плоскости
p,z=tile(); O=(-13,2,z); disc(p,(-13,3,z+.2),X,Y,10,.12,.3)
fl=bez((3,43),(12,48),(22,37),(36,42),12)+bez((36,20),(22,15),(12,26),(3,21),12)
p.ext([rnd([(-2.6,0),(2.6,0),(2.6,46),(-2.6,46)],[1,1,2.5,2.5])],O,X,Z,Y,5,top=(.92,.8),side=(.5,.66)); p.ext([rnd(fl,[2]+[0]*11+[4,4]+[0]*11+[2])],add(O,Y,.5),X,Z,Y,4,top=(1.2,.92),side=(.6,.8)); V['flag']=p
# первая установка: стрелка в лоток
ar=rnd([(-7,40),(7,40),(7,8),(24,8),(0,-20),(-24,8),(-7,8)],[4,4,2,4,4,4,2]); tray=rnd([(-34,-16),(-24,-16),(-24,-30),(24,-30),(24,-16),(34,-16),(34,-41),(-34,-41)],[3,3,2,2,3,3,9,9])
mk('get',[one(ar,6.5),one(tray,6.5,W2)],UP,.58,0,-1,1.5)
# растущие столбики: стоят на плитке
p,z=tile(); 
for i,(h,st) in enumerate(((8,dict(top=(.92,.82),side=(.5,.66))),(18,dict(top=(1.05,.92),side=(.55,.74))),(30,dict(top=(1.2,1),side=(.6,.82))))):
    p.ext([[(u-15+i*20,v+7) for u,v in sq(8,3)]],(0,0,z),NX if 0 else X,Y,Z,h,**st)
V['bars']=p
import json
ref=tile()[0].b
for q,p in V.items(): open('ln-'+q+'.svg','w').write(p.svg(h=150 if q in ('bars','flag') else 116))
json.dump({q:round((ref[1]-p.b[1])*94/(p.b[2]-p.b[0]),2) for q,p in V.items()},open('ln.json','w'))
