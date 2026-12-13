import os
def S(b,c1='#F7F0E4',c2='#E9D8BA'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><radialGradient id="b" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></radialGradient></defs><rect width="600" height="600" fill="url(#b)"/><ellipse cx="300" cy="520" rx="190" ry="16" fill="#81562F" opacity=".14"/>{b}</svg>'
G='#C99B52'
def dress(c,t=G):
    return f'<circle cx="300" cy="150" r="46" fill="{G}"/><path d="M235 200 L365 200 L450 500 L150 500Z" fill="{c}"/><path d="M270 200 L300 250 L330 200Z" fill="{t}"/><rect x="150" y="470" width="300" height="14" fill="{t}"/><rect x="160" y="440" width="280" height="4" fill="{t}" opacity=".7"/><path d="M235 205 L170 330 L200 345 L255 250Z M365 205 L430 330 L400 345 L345 250Z" fill="{c}"/>'
def crown(c):
    j=''.join(f'<circle cx="{x}" cy="{y}" r="9" fill="#7B352D"/>' for x,y in[(300,300),(240,350),(360,350)])
    return f'<path d="M160 420 L160 250 L230 330 L300 190 L370 330 L440 250 L440 420Z" fill="{c}"/><rect x="160" y="400" width="280" height="40" rx="6" fill="#A97A30"/>{j}<circle cx="300" cy="185" r="12" fill="{c}"/>'
def mala():
    import math
    b=''.join(f'<circle cx="{300+150*math.cos(a*math.pi/14):.1f}" cy="{260+150*math.sin(a*math.pi/14):.1f}" r="17" fill="#FBF7EE" stroke="#cfc3ad" stroke-width="2"/>' for a in range(28))
    return b+'<circle cx="300" cy="425" r="20" fill="#C99B52"/><path d="M300 445 L285 520 M300 445 L315 520 M300 445 L300 525" stroke="#C99B52" stroke-width="5"/>'
def throne(c):
    return f'<path d="M180 400 L180 240 Q300 130 420 240 L420 400Z" fill="{c}" opacity=".9"/><rect x="150" y="390" width="300" height="46" rx="8" fill="{G}"/><rect x="170" y="436" width="22" height="70" fill="{c}"/><rect x="408" y="436" width="22" height="70" fill="{c}"/><circle cx="300" cy="230" r="22" fill="{G}"/>'
def logs():
    l=''.join(f'<g transform="rotate({r} 300 {y})"><rect x="130" y="{y-28}" width="340" height="56" rx="10" fill="#8a5a33"/><ellipse cx="470" cy="{y}" rx="14" ry="28" fill="#c79a66"/><ellipse cx="470" cy="{y}" rx="7" ry="15" fill="#a8764a"/></g>' for r,y in[(-6,420),(5,350),(-3,280)])
    return l
def kapoor():
    cubes=''.join(f'<rect x="{x}" y="{y}" width="46" height="46" rx="6" fill="#fff" stroke="#d9d2c4" stroke-width="2"/>' for x,y in[(235,330),(300,330),(268,285),(205,300),(335,290)])
    return f'<ellipse cx="300" cy="420" rx="190" ry="48" fill="#A97A30"/><ellipse cx="300" cy="405" rx="170" ry="36" fill="#E2B45F"/>{cubes}'
def dhoop(c):
    s=''.join(f'<rect x="{x}" y="120" width="8" height="300" rx="4" fill="#6b4a2c" transform="rotate({r} {x} 420)"/>' for x,r in[(250,-10),(280,-4),(310,2),(340,8)])
    return f'{s}<rect x="190" y="400" width="220" height="110" rx="8" fill="{c}"/><rect x="190" y="430" width="220" height="10" fill="{G}"/><rect x="190" y="470" width="220" height="4" fill="{G}"/>'
items={
 'p1':dress('#B3261E'),'p2':dress('#E4B422','#7B352D'),'p3':crown('#E2B45F'),'p4':mala(),
 'p5':throne('#8A5A1C'),'p6':logs(),'p7':kapoor(),'p8':dhoop('#7B352D'),
 'cat-clothing':dress('#7B352D'),'cat-shringar':crown('#C99B52')+'',
 'cat-accessories':throne('#81562F'),'cat-puja':dhoop('#81562F'),'cat-havan':logs()}
for k,v in items.items():
    open(f'assets/img/{k}.svg','w').write(S(v))
open('assets/favicon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#F7F0E4"/><path d="M32 8c8 12 9 20 0 28-9-8-8-16 0-28z" fill="#C99B52"/><path d="M12 38h40c-2 12-10 18-20 18s-18-6-20-18z" fill="#81562F"/></svg>')
print('ok')
