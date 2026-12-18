"""Check both solution routes from physical balances, quadrature and enumeration."""
import json
import math
import subprocess
import mpmath as mp

script = """
import S from './server/catalog.mjs'
console.log(JSON.stringify(Object.fromEntries(S.capstones.map(c=>[c.id.slice(7),
Array.from({length:25},(_,n)=>S.practice.generate(c.id,n).paths.map(path=>path.map(s=>Number(s.answer))))]))))
"""
bank = json.loads(subprocess.check_output(['node','--input-type=module','-e',script]))
assert len(bank)==8
for n in range(25):
    a,b = 2+n%5,7+n//5
    def verify(name,first,left,right,result):
        for path,mid in zip(bank[name][n],[left,right],strict=True):
            for actual,expected in zip(path,[first,*mid,result],strict=True):
                assert math.isclose(actual,float(expected),rel_tol=1e-10,abs_tol=1e-10),(n,name,actual,expected)
    verify("dose",2,[b,1],[1/a,b],mp.quad(lambda t:b/(t+a)/(t+a+1),[0,mp.inf]))
    y = mp.quad(lambda t:b*t*mp.exp(-a*(1-t)),[0,1])
    verify("ramp",b/a,[b/a,b/a**2],[b/a,b/a**2],b/a-y)
    x,y = 1,0
    for i in range(3):
        x,y = (a*x+y)/b,(x+a*y)/b
        if i==1: second=[x,y]
    verify("mix",(a+1)/b,[(a-1)/b,.5],second,x)
    c = a/complex(1,1)
    d = b/complex(1,2)
    samples=[(c*mp.exp(1j*t)).real+(d*mp.exp(2j*t)).imag for t in [2*mp.pi*i/32 for i in range(32)]]
    verify("filter",0,[abs(c/a)**2,abs(d/b)**2],[c.real,d.real],sum(x**2 for x in samples)/32)
    # Integrate capacitor KCL by fourth-order Runge-Kutta in milliseconds.
    v=0
    dt=1/100
    def f(v): return ((b-v)/a-v/a)/2
    for _ in range(100):
        k=f(v); h=f(v+k*dt/2); m=f(v+h*dt/2); l=f(v+m*dt)
        v+=dt*(k+2*h+2*m+l)/6
    verify("charge",b/2,[1/(1/a+1/a),a],[f(0),-f(1)+f(0)],v*v)
    center=mp.quad(lambda r:b*r*r,[0,a])
    surface=mp.quad(lambda r:b*r**3/a,[0,a])
    verify("field",4,[b/4,surface/a],[center,surface],center-surface)
    mass=a+1
    v=a*b/mass
    energy=a*b*b/2-a*b*b/(2*mass)
    verify("cart",v,[1,10],[energy,50*mass],math.sqrt(2*(energy+50*mass)/mass))
    routes=[(2*b,a-1),(b,2*a)]
    choices=[[x/2+y,x+y/2] for x,y in routes]
    verify("network",min(map(sum,routes)),list(map(min,choices)),[choices[0][0]-a+1,min(row[1] for row in choices)],min(map(min,choices)))
print("Verified 8 capstones × 25 seeds × 2 routes × 4 decisions")
