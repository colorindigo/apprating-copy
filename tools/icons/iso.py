# Изометрические иконки Use cases: три стиля по три иконки, для светлой карточки и для фиолетовой
import math,sys
C=math.cos(math.radians(30))
def add(a,b,k=1): return tuple(p+q*k for p,q in zip(a,b))
def dot(a,b): return sum(p*q for p,q in zip(a,b))
def P(p): x,y,z=p; return ((x-y)*C,(x+y)*.5-z)
VIEW=(1,1,1); X=(1,0,0);Y=(0,1,0);Z=(0,0,1);NX=(-1,0,0);NY=(0,-1,0)
hx=lambda s:tuple(int(s[i:i+2],16) for i in (1,3,5)); xh=lambda c:'#%02x%02x%02x'%tuple(max(0,min(255,round(v))) for v in c)
mix=lambda a,b,t:tuple(p+(q-p)*t for p,q in zip(a,b))
# тон 0 — самый тёмный бок, 1 — самый светлый верх
RAMP={'v':[(0,hx('#6a34cc')),(.3,hx('#8c54e5')),(.55,hx('#a678ee')),(.8,hx('#c9abf8')),(1,hx('#e6d8fd'))],
      'w':[(0,hx('#b48af0')),(.3,hx('#cbacf6')),(.55,hx('#e2d0fb')),(.8,hx('#f4ecfe')),(1,hx('#ffffff'))]}
BG={'v':hx('#f6f3fb'),'w':hx('#8c54e5')}   # цвет карточек Use cases на сайте
class Pic:
    def __init__(s,pal): s.pal=pal; s.o=[]; s.d=[]; s.n=0; s.b=[9e9,9e9,-9e9,-9e9]
    def tone(s,t,fade=0):
        r=RAMP[s.pal]; t=max(0,min(1,t))
        for (a,ca),(b,cb) in zip(r,r[1:]):
            if t<=b: c=mix(ca,cb,(t-a)/(b-a)); break
        return mix(c,BG[s.pal],fade)
    def grad(s,c1,c2,x1,y1,x2,y2,a1=1,a2=1):
        s.n+=1; i='g%d'%s.n
        s.d.append(f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"><stop stop-color="{xh(c1)}"'+(f' stop-opacity="{a1}"' if a1<1 else '')+f'/><stop offset="1" stop-color="{xh(c2)}"'+(f' stop-opacity="{a2}"' if a2<1 else '')+'/></linearGradient>'); return f'url(#{i})'
    def path(s,loops,fill,op=1,seam=False,track=True):
        d=''
        for l in loops:
            if track:
                for x,y in l: s.b=[min(s.b[0],x),min(s.b[1],y),max(s.b[2],x),max(s.b[3],y)]
            d+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in l)+'Z'
        s.o.append(f'<path fill-rule="evenodd" fill="{fill}"'+(f' opacity="{op}"' if op<1 else '')+(f' stroke="{fill}" stroke-width=".5" stroke-linejoin="round"' if seam else '')+f' d="{d}"/>')
    # выдавить плоскую фигуру: петли в координатах (u,v), O — начало, A,B — оси, N — куда выдавить
    def ext(s,loops,O,A,B,N,d,top=(.8,.55),side=(0,.3),fade=0,op=1):
        Q=[[add(add(O,A,u),B,v) for u,v in l] for l in loops]; sgn=1 if dot(cross(A,B),N)>0 else -1
        e=P(tuple(N)); el=math.hypot(*e); nx,ny=-e[1]/el,e[0]/el   # поперёк выдавливания: вдоль него тон бока постоянный
        if op<1: s.o.append(f'<g opacity="{op}">')
        runs=[]
        for l,q in zip(loops,Q):
            ar=sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(l,l[1:]+l[:1])); o=1 if ar>0 else -1
            if l is not loops[0]: o=-o
            E=[]
            for i in range(len(l)):
                j=(i+1)%len(l); du,dv=l[j][0]-l[i][0],l[j][1]-l[i][1]; L=math.hypot(du,dv)
                if L<1e-6: continue
                m=add(tuple(a*dv/L*o for a in A),B,-du/L*o)
                E.append((dot(m,VIEW)>1e-3,q[i],q[j],L,side[0]+(side[1]-side[0])*max(0,min(1,.5+.5*(m[0]-m[1])))+.8*max(0,m[2])**1.5))
            k0=next((i for i in range(len(E)) if not E[i-1][0] and E[i][0]),0 if E and E[0][0] else None)
            if k0 is None: continue
            E=E[k0:]+E[:k0]; cur=[]
            for w in E+[(False,)]:
                if w[0]: cur.append(w)
                elif cur: runs.append(cur); cur=[]
        runs.sort(key=lambda r:sum(dot(w[1],VIEW) for w in r)/len(r))
        for r in runs:
            pts=[r[0][1]]+[w[2] for w in r]; lo=[P(p) for p in pts]; hi=[P(add(p,N,d)) for p in pts]; U=lambda p:p[0]*nx+p[1]*ny
            st=[]
            for w in r:
                u1,u2=U(P(w[1])),U(P(w[2])); st+=[(u1,w[4]),(u2,w[4])] if w[3]>3 else [((u1+u2)/2,w[4])]
            u0,u1=U(lo[0]),U(lo[-1])
            if u1<u0: st=[(2*u0-u,t) for u,t in st]; dr=-1
            else: dr=1
            w=abs(u1-u0) or 1
            if max(t for _,t in st)-min(t for _,t in st)<.02 or w<.4: f=xh(s.tone(st[0][1],fade))
            else:
                keep=[st[0]]
                for i in range(1,len(st)-1):
                    if abs(st[i][1]-keep[-1][1])>.03 or abs(st[i+1][1]-st[i][1])>.03: keep.append(st[i])
                keep.append(st[-1]); s.n+=1; f=f'url(#g{s.n})'; ox,oy=nx*u0,ny*u0
                s.d.append(f'<linearGradient id="g{s.n}" gradientUnits="userSpaceOnUse" x1="{ox:.1f}" y1="{oy:.1f}" x2="{ox+nx*w*dr:.1f}" y2="{oy+ny*w*dr:.1f}">'+''.join(f'<stop offset="{max(0,min(1,(u-u0)/w)):.3f}" stop-color="{xh(s.tone(t,fade))}"/>' for u,t in keep)+'</linearGradient>')
            s.path([lo+hi[::-1]],f,seam=True)
        F=[[P(add(p,N,d)) for p in q] for q in Q]; xs=[p[0] for p in F[0]]; ys=[p[1] for p in F[0]]
        s.path(F,s.grad(s.tone(top[0],fade),s.tone(top[1],fade),min(xs),min(ys),max(xs),max(ys)))
        if op<1: s.o.append('</g>')
    # h — высота поля, если рисунок выше, чем шире: масштаб тогда по ширине, рисунок прижат к верху
    def svg(s,box=96,pad=1,h=0):
        x0,y0,x1,y1=s.b; k=(box-2*pad)/(x1-x0 if h else max(x1-x0,y1-y0)); tx=box/2-(x0+x1)/2*k; ty=pad-y0*k if h else box-pad-y1*k if (y1-y0)<(x1-x0) else box/2-(y0+y1)/2*k
        if h and (y1-y0)*k+2*pad>h: print('выше поля:',round((y1-y0)*k+2*pad,1))
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {box} {h or box}"><defs>'+''.join(s.d)+f'</defs><g transform="translate({tx:.2f} {ty:.2f}) scale({k:.4f})">'+''.join(s.o)+'</g></svg>'
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def rnd(pts,r,n=6):
    out=[]; N=len(pts); R=r if isinstance(r,(list,tuple)) else [r]*N
    for i,p in enumerate(pts):
        a,b=pts[i-1],pts[(i+1)%N]; la,lb=math.dist(a,p),math.dist(b,p); k=min(R[i],la*.49,lb*.49)
        if k<.01: out.append(p); continue
        s=(p[0]+(a[0]-p[0])*k/la,p[1]+(a[1]-p[1])*k/la); e=(p[0]+(b[0]-p[0])*k/lb,p[1]+(b[1]-p[1])*k/lb)
        for j in range(n+1):
            t=j/n; w=((1-t)**2,2*t*(1-t),t*t); out.append((s[0]*w[0]+p[0]*w[1]+e[0]*w[2],s[1]*w[0]+p[1]*w[1]+e[1]*w[2]))
    return out
def bez(p0,p1,p2,p3,n=10): return [tuple((1-t)**3*a+3*t*(1-t)**2*b+3*t*t*(1-t)*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for t in [i/n for i in range(n+1)]]
def circ(cx,cy,r,n=28): return [(cx+r*math.cos(2*math.pi*i/n),cy+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def star(R=40,ratio=.52,r=9,cy=0): return rnd([((R if i%2==0 else R*ratio)*math.sin(i*math.pi/5),cy+(R if i%2==0 else R*ratio)*math.cos(i*math.pi/5)) for i in range(10)],[r if i%2==0 else r*.5 for i in range(10)])
def sq(a,r): return rnd([(-a,-a),(a,-a),(a,a),(-a,a)],r,10)
def scale(l,k,dx=0,dy=0): return [(x*k+dx,y*k+dy) for x,y in l]
# ракета: корпус с окном, крылья отдельно
def rocket():
    R=bez((0,46),(11,38),(17,24),(17,8)); body=R+[(13,-26)]+[(-13,-26)]+[(-x,y) for x,y in reversed(R)][:-1]
    body=rnd(body,[0]*len(R)+[4,4]+[0]*(len(R)-1))
    fin=rnd([(15,-2),(31,-20),(31,-38),(13,-24)],[2,6,4,2]); return body,circ(0,12,7),fin,[(-x,y) for x,y in reversed(fin)],rnd([(-7,-30),(7,-30),(0,-48)],[3,3,3])
def one_rocket():   # сплошной силуэт с окном
    R=bez((0,48),(11,40),(17,26),(17,8)); h=R+[(33,-14),(33,-36),(14,-27),(8,-27)]
    return rnd(h+[(-x,y) for x,y in reversed(h)][:-1],[0]*len(R)+[7,5,3,1]+[1,3,5,7]+[0]*(len(R)-1)),circ(0,13,7.5)
def horn():
    bell=rnd([(-14,-13),(30,-38),(38,-38),(38,38),(30,38),(-14,13)],[3,8,5,5,8,3]); grip=rnd([(-40,-13),(-18,-13),(-18,13),(-40,13)],[9,2,2,9]); han=rnd([(-34,-16),(-20,-16),(-14,-42),(-28,-42)],[2,2,5,5]); return bell,grip,han
def one_horn(): return rnd([(-40,-13),(-32,-14),(-27,-38),(-13,-38),(-13,-15),(26,-37),(36,-37),(36,37),(26,37),(-12,14),(-40,13)],[8,1,5,5,2,8,6,6,8,6,8])

def hull(pts):
    pts=sorted(set((round(x,3),round(y,3)) for x,y in pts)); 
    def half(ps):
        h=[]
        for p in ps:
            while len(h)>1 and (h[-1][0]-h[-2][0])*(p[1]-h[-2][1])-(h[-1][1]-h[-2][1])*(p[0]-h[-2][0])<=0: h.pop()
            h.append(p)
        return h
    a=half(pts); b=half(pts[::-1]); return a[:-1]+b[:-1]
def ring3(O,A,B,r,n=48): return [P(add(add(O,A,r*math.cos(2*math.pi*i/n)),B,r*math.sin(2*math.pi*i/n))) for i in range(n)]
# тело вращения вокруг оси N: профиль [(вдоль оси, радиус)], тон поперёк оси — stops
def lathe(p,O,N,A,B,prof,stops,fade=0,op=1):
    H=hull([q for h,r in prof for q in ring3(add(O,N,h),A,B,r)]); e=P(N); L=math.hypot(*e); nx,ny=-e[1]/L,e[0]/L
    if nx<0: nx,ny=-nx,-ny
    U=[x*nx+y*ny for x,y in H]; u0,u1=min(U),max(U); c=P(O); k=c[0]*nx+c[1]*ny; p.n+=1
    x0,y0=c[0]+nx*(u0-k),c[1]+ny*(u0-k); x1,y1=c[0]+nx*(u1-k),c[1]+ny*(u1-k)
    p.d.append(f'<linearGradient id="g{p.n}" gradientUnits="userSpaceOnUse" x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}">'+''.join(f'<stop offset="{o}" stop-color="{xh(p.tone(t,fade))}"/>' for o,t in stops)+'</linearGradient>'); p.path([H],f'url(#g{p.n})',op)
def disc(p,O,A,B,r,t1,t2,fade=0,hole=0,op=1):
    q=ring3(O,A,B,r); ys=[y for _,y in q]; xs=[x for x,_ in q]; f=p.grad(p.tone(t1,fade),p.tone(t2,fade),min(xs),min(ys),max(xs),max(ys)); p.path([q]+([ring3(O,A,B,hole)] if hole else []),f,op)
def arc2(cx,cy,r,w,half,n=14):
    a=[math.radians(-half+2*half*i/n) for i in range(n+1)]; o=[(cx+r*math.cos(t),cy+r*math.sin(t)) for t in a]; i=[(cx+(r-w)*math.cos(t),cy+(r-w)*math.sin(t)) for t in reversed(a)]; return o+i
