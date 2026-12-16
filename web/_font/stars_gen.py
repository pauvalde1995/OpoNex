import math,random
STARS={
'ossa':({'Dubhe':(11.062,61.75,1.8),'Merak':(11.031,56.38,2.4),'Phecda':(11.897,53.69,2.4),'Megrez':(12.257,57.03,3.3),'Alioth':(12.900,55.96,1.8),'Mizar':(13.399,54.93,2.2),'Alkaid':(13.792,49.31,1.9)},
  [('Dubhe','Merak'),('Merak','Phecda'),('Phecda','Megrez'),('Megrez','Dubhe'),('Megrez','Alioth'),('Alioth','Mizar'),('Mizar','Alkaid')]),
'cassiopea':({'Caph':(0.153,59.15,2.3),'Schedar':(0.675,56.54,2.2),'Gamma':(0.945,60.72,2.5),'Ruchbah':(1.430,60.24,2.7),'Segin':(1.907,63.67,3.4)},
  [('Caph','Schedar'),('Schedar','Gamma'),('Gamma','Ruchbah'),('Ruchbah','Segin')]),
'orio':({'Betelgeuse':(5.919,7.41,0.5),'Bellatrix':(5.418,6.35,1.6),'Meissa':(5.585,9.93,3.4),'Mintaka':(5.533,-0.30,2.2),'Alnilam':(5.603,-1.20,1.7),'Alnitak':(5.679,-1.94,1.8),'Saiph':(5.796,-9.67,2.1),'Rigel':(5.242,-8.20,0.1)},
  [('Betelgeuse','Meissa'),('Meissa','Bellatrix'),('Betelgeuse','Alnitak'),('Bellatrix','Mintaka'),('Mintaka','Alnilam'),('Alnilam','Alnitak'),('Alnitak','Saiph'),('Mintaka','Rigel')]),
'cigne':({'Deneb':(20.690,45.28,1.3),'Sadr':(20.370,40.26,2.2),'Gienah':(20.770,33.97,2.5),'Delta':(19.750,45.13,2.9),'Albireo':(19.512,27.96,3.1)},
  [('Deneb','Sadr'),('Sadr','Albireo'),('Delta','Sadr'),('Sadr','Gienah')]),
}
def build(W,H,place,hole,cls,seed):
    random.seed(seed); out=[]
    for i in range(int(W*H/11000)):
        x=random.uniform(0,W); y=random.uniform(0,H)
        pass
        r=random.choice([.6,.7,.8,.9,1,1.2,1.5]); o=round(random.uniform(.15,.6),2)
        d=random.uniform(0,3.2)
        anim=f'appear 1.6s ease-out {d:.1f}s both' + (f', twinkle 3.6s ease-in-out {d+2+random.uniform(0,3):.1f}s infinite' if random.random()<.1 else '')
        out.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#FFFFFF" fill-opacity="{o}" style="animation:{anim}"></circle>')
    for name,(X,Y,size,rot) in place.items():
        st,lines=STARS[name]
        ra0=sum(v[0] for v in st.values())/len(st); de0=sum(v[1] for v in st.values())/len(st)
        pts={k:(-(v[0]-ra0)*15*math.cos(math.radians(de0)), -(v[1]-de0)) for k,v in st.items()}
        a=math.radians(rot); pts={k:(x*math.cos(a)-y*math.sin(a), x*math.sin(a)+y*math.cos(a)) for k,(x,y) in pts.items()}
        xs=[p[0] for p in pts.values()]; ys=[p[1] for p in pts.values()]
        sc=size/max(max(xs)-min(xs),max(ys)-min(ys))
        P={k:(X+(x-min(xs))*sc, Y+(y-min(ys))*sc) for k,(x,y) in pts.items()}
        out.append(f'<g class="cst">')
        for a_,b_ in lines:
            (x1,y1),(x2,y2)=P[a_],P[b_]; out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" style="animation:appear 2.4s ease-out {random.uniform(2.6,4):.1f}s both"></line>')
        for k,(x,y) in P.items():
            m=st[k][2]; r=round(max(1.4,3.6-0.6*m),2); o=round(min(1,1.02-0.12*m),2)
            d=random.uniform(.6,2.4)
            anim=f'appear 1.6s ease-out {d:.1f}s both' + (f', twinkle 3.6s ease-in-out {d+2+random.uniform(0,3):.1f}s infinite' if m<1.9 else '')
            out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="#FFFFFF" fill-opacity="{o}" style="animation:{anim}"></circle>')
        out.append('</g>')
    return f'<svg class="stars {cls}" aria-hidden="true" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style="position: absolute; inset: 0; z-index: 0; pointer-events: none">'+''.join(out)+'</svg>'
land=build(1600,1000,{'ossa':(90,90,380,-12),'cassiopea':(1180,110,300,8),'orio':(150,600,300,0),'cigne':(1150,560,320,-20)},(480,220,1120,760),'st-l',11)
port=build(800,1700,{'cassiopea':(470,90,230,8),'ossa':(60,170,300,-12),'orio':(70,1230,230,0),'cigne':(460,1270,250,-20)},(80,420,720,1150),'st-p',5)
p='web/project/Main.dc.html'; s=open(p).read()
a=s.index('<svg class="stars'); b=s.index('</svg>',a)+6
if s[b:].lstrip().startswith('<svg class="stars'):
    b=s.index('</svg>',b)+6
s=s[:a]+land+port+s[b:]
if '.st-p{display:none}' not in s:
    s=s.replace('.stars .cst line{','.st-p{display:none}@media (max-aspect-ratio:3/4){.st-l{display:none}.st-p{display:block}}\n.stars .cst line{',1)
open(p,'w').write(s)
