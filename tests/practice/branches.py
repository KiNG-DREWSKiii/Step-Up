"""Independent endpoint checks for every route, using inputs from the seed grid."""
import cmath
import json
import math
import subprocess
from itertools import combinations
import mpmath as mp

script = """
import app from './tests/practice/load.mjs'
const {templates,generate}=app.practice
const keys=templates.filter(t=>generate(t.id,0).paths.length>1).map(t=>t.id)
console.log(JSON.stringify(Array.from({length:25},(_,n)=>Object.fromEntries(keys.map(id=>[id,generate(id,n).paths.map(p=>Number(p.at(-1).answer))])))))
"""
bank=json.loads(subprocess.check_output(['node','--input-type=module','-e',script]))
mp.mp.dps=24
for seed, row in enumerate(bank):
    a,b=2+seed%5,7+seed//5
    def verify(key, ref):
        for result in row.pop(key):
            assert math.isclose(result,float(ref),rel_tol=1e-10,abs_tol=1e-12),(key,seed,result,ref)

    verify('rectangles',sum(a*i/b**2 for i in range(1,b+1)))
    verify('substitution',mp.quad(lambda x:2*x*(x*x+a)**b,[0,1]))
    verify('parts',mp.quad(lambda x:b*mp.log(x),[1,a]))
    verify('logparts',mp.quad(lambda x:b*x*mp.log(x*x),[1,a]))
    verify('odd-sine',mp.quad(lambda x:b*mp.sin(x)**3*mp.cos(x)**a,[0,mp.pi/2]))
    verify('improper',mp.quad(lambda x:b*mp.log(x)/x**a,[1,mp.inf]))
    verify('polar',mp.quad(lambda r:2*mp.pi*r*b*r*r,[0,a]))
    verify('work',mp.quad(lambda t:2*a*t*a+2*b*t*b,[0,1]))
    verify('circulation',mp.quad(lambda u:a*mp.sin(u)**2+b*mp.cos(u)**2,[0,mp.pi*2]))
    verify('elimination',mp.lu_solve([[1,1],[2,-1]],[a,b])[1])
    verify('projection',2*mp.lu_solve([[1,-2],[2,1]],[a,b])[0])
    verify('singular',mp.svd(mp.matrix([[a,b],[0,0]]),compute_uv=False)[0])
    verify('draws',sum(j<a for i,j in combinations(range(a+b),2))/math.comb(a+b,2))
    v=a
    for _ in range(b):
        v=2*v+1
    verify('recurrence',v)
    verify('prefix',sum(a*i for i in range(1,b+1)))
    verify('node',mp.findroot(lambda v:(v-b)/a+v,0))
    # Peak from differentiating the load power with respect to resistance.
    power=lambda r:b*b*r/(r+a)**2
    verify('loading',power(mp.findroot(lambda r:mp.diff(power,r),(.9*a,1.1*a))))
    verify('impedance',abs(12/complex(a,b)))
    verify('phase',cmath.phase(a/complex(a,b)))
    verify('trajectory',a+b*(b/10)-5*(b/10)**2)
    verify('collision',a*b*b/2-(a+1)*(a*b/(a+1))**2/2)
    verify('impact',math.sqrt((a*b)**2/(a+1)/(a+1)))
    verify('shift',mp.quad(lambda t:max(0,b-t),[a,min(b,a+2),a+2]))
    verify('sphere',mp.quad(lambda r:a*r*r,[0,a])/a**2)
    verify('reciprocal',mp.odefun(lambda x,y:a*y*(1-y),0,mp.mpf(1)/b)(1))
    transforms={
        'forcing': (lambda s:(1+a*b/s)/(s+a),1),
        'oscillator': (lambda s:b/(s*s+a*a),mp.pi/(2*a)),
        'double-root': (lambda s:(s+2*a+b)/(s*s+2*a*s+a*a),1),
        'modes': (lambda s:1/((s+a)*(s+b)),1),
        'cascade': (lambda s:1/(s*s+(a+b)*s+a*b),1)}
    for key,(f,t) in transforms.items():
        verify(key,mp.invertlaplace(f,t))
    verify("mesh",mp.lu_solve([[a+1,-1],[-1,2]],[b,0])[1])
    verify("span",sum(x*x for x in mp.lu_solve([[1,1],[1,-1]],[b,a])))
    verify("geometric",mp.nsum(lambda j:b/mp.power(a,j),[3,mp.inf]))
    verify("seriesode",mp.diff(lambda t:b*mp.exp(a*t*t/2),0,4)/24)
    area=lambda w:w*(4*b-2*a*w)
    verify("optimize",area(mp.findroot(lambda w:mp.diff(area,w),1)))
    assert not row, row.keys()
print('Checked both endpoints for every branching seed.')
# Explicitly test the three support regimes and the new nonbranching families.
extra = json.loads(subprocess.check_output(['node','--input-type=module','-e',script.split('const keys=')[0]+"""
console.log(JSON.stringify(Array.from({length:25},(_,n)=>['basis','stokes','greedy','amortized'].map(id=>+generate(id,n).paths[0].at(-1).answer))))
"""]))
for seed, (basis,stokes,greedy,amortized) in enumerate(extra):
    a,b=2+seed%5,7+seed//5
    assert (mp.matrix([[b,a],[a,b]])**3)[0,0] == basis
    # Boundary r(u) = b ((4/5,0,-3/5) cos u + (0,1,0) sin u).
    assert math.isclose(stokes,mp.quad(lambda u: .8*a*b*b*(mp.sin(u)**2+mp.cos(u)**2),[0,2*mp.pi]))
    coins=[1,b,b+a-1]
    best=[0]
    for n in range(1,2*b+1):
        best.append(1+min(best[n-c] for c in coins if c<=n))
    remaining,count=2*b,0
    for c in reversed(coins):
        q,remaining=divmod(remaining,c)
        count+=q
    assert greedy==count-best[-1]>0
    stack=list(range(b))
    for _ in range(a):
        stack.pop()
    assert amortized==a+b+len(stack)
