"""Independent example calculations and a release fingerprint for each lesson.
Checking the mathematics below is separate from reviewing the explanation."""
import hashlib
import json
import math
from pathlib import Path
import subprocess
import sys
from itertools import combinations
import sympy as s

script = """
import S from './server/catalog.mjs'
import assert from 'node:assert/strict'
const modules=S.library.modules
assert.equal(new Set(modules.map(m=>m.id)).size,modules.length)
for(const m of modules){
  assert.ok(m.version && Array.isArray(m.steps) && m.steps.every(step=>step.trim().length>5) && m.steps.length>=3 && m.skills.length)
  for(const id of m.skills)assert.ok(S.training.find(id),id)
  for(const field of ["title","notice","formula","why","condition","example","connections","warning"])
    assert.ok(m[field]?.trim(),m.id+field)
  for(const id of m.skills)for(let n=0;n<25;n++)assert.notEqual(S.practice.generate(id,n).problem,m.example)
}
for(const t of S.academic.all.filter(x=>x.course==="Data Structures"||S.capstones.some(c=>x.course===c.course)))assert.ok(modules.some(m=>m.skills.includes(t.id)),t.id)
console.log(JSON.stringify(modules.map(m=>({
  ...m,
  check:S.teaching.checks[m.id],
  second:S.teaching.variants[m.id],
  needs:S.teaching.prerequisites(m.id),
  lab:S.explore[m.id],
  listing:S.explore[m.id]?.model(S.explore[m.id].start,0).code
}))))
"""
modules=json.loads(subprocess.check_output(["node","--input-type=module","-e",script]))
checks={}
x=s.symbols("x",real=True)
u,v=s.Function('u')(x),s.Function('v')(x)
pi=s.pi
def verify(name,actual,expected):
    assert name not in checks
    assert s.simplify(actual-expected)==0,(name,actual,expected)
    checks[name]=str(expected)

def integral(f,end,start=0):
    return s.integrate(f,(x,start,end))

assert s.simplify(s.diff(u*v,x)-u*s.diff(v,x)-v*s.diff(u,x))==0
assert s.simplify(s.diff(s.sin(u),x)-s.cos(u)*s.diff(u,x))==0
verify("substitution",integral(3*x*x*s.cos(x**3),1),s.sin(1))
verify("parts",integral(x*s.exp(x),1),1)
verify("repeated",integral(x*x*s.exp(x),1),s.E-2)
verify("cyclic",integral(s.exp(x)*s.sin(x),pi),(s.exp(pi)+1)/2)
a,b=s.symbols("a b",positive=True)
assert s.factor((1/(x+a)-1/(x+b))/(b-a)-1/((x+a)*(x+b)))==0
verify("fractions",integral(6/((x+1)*(x+4)),3),2*s.log(s.Rational(16,7)))
verify("division",s.diff(x*x/2+2*x+3*s.log(x+1),x),(x*x+3*x+5)/(x+1))
verify("identity",integral(s.sin(x)**4,pi/2),3*pi/16)
verify("combined",integral(2*x*(1+x*x)*s.log(1+x*x),1),2*s.log(2)-s.Rational(3,4))
verify("tail",integral(s.log(x)/x**3,s.oo,1),s.Rational(1,4))
y=4+6*s.exp(-3*x)
assert y.subs(x,0)==10 and s.simplify(s.diff(y,x)+3*y)==12
verify("forcing",y.subs(x,s.log(2)/3),7)
y=3/(1+3*x)
assert y.subs(x,0)==3
verify("separation",s.diff(y,x)+y*y,0)
y=2*(1+x)*s.exp(-x)
assert y.subs(x,0)==2 and s.diff(y,x).subs(x,0)==0
verify("modes",s.diff(y,x,2)+2*s.diff(y,x)+y,0)
verify("laplace",integral(s.exp(-a*x)*(s.exp(-x)-s.exp(-4*x)),s.oo),3/((a+1)*(a+4)))
z=s.Matrix([[2,1],[1,2]])**3*s.Matrix([2,0])
assert z[1]==26
verify("eigen",z[0],28)
verify("projection",s.solve(s.diff((3-x)**2+(4-x)**2,x),x)[0],s.Rational(7,2))
verify("node",s.solve((x-12)/3+x/6+x/6,x)[0],6)
assert s.simplify(12*s.exp(-x/12).subs(x,12*s.log(2)))==6
verify("storage",integral(x/4,24),72)
verify("harmonics",integral((1+4*s.cos(x)-2*s.sin(3*x))**2,2*pi)/(2*pi),11)
verify("phase",6*3/(3+3*s.I),3*s.sqrt(2)*(s.cos(pi/4)-s.I*s.sin(pi/4)))
verify("flux",integral(9*4*pi*x*x,1)/(4*pi),3)
verify("momentum",s.Rational(3*8,3+5)**2/20,s.Rational(45,100))
verify("routing",min(5+3,2+9,2+1+3),6)
items=[(3,5),(2,3),(4,7)]
verify("knapsack",max(sum(v for w,v in m) for k in range(4) for m in combinations(items,k) if sum(w for w,v in m)<=5),8)
assert abs(math.log1p(.1)-.095)<1/3000
verify("taylor",s.log(1+x).series(x,0,3).removeO().subs(x,s.Rational(1,10)),s.Rational(95,1000))
verify("radical",integral(1/s.sqrt(25-x*x),5/s.sqrt(2)),pi/4)
assert s.Matrix([[2,1],[1,-1]])*s.Matrix([4,1])==s.Matrix([9,3])
verify("elimination",s.solve(2*x+(x-3)-9,x)[0],4)
verify("area",abs(s.Matrix([[1,4],[3,2]]).det()),10)
verify("singular",max(s.Matrix([[3,4],[0,0]]).singular_values()),5)
verify("overlap",s.Interval(1,4).intersect(s.Interval(0,2)).measure,1)
assert all(math.isclose(math.cos(2*math.pi*13*n/10),math.cos(2*math.pi*3*n/10),abs_tol=1e-12) for n in range(50))
verify("alias",min(abs(13-10*k) for k in range(3)),3)
verify("propagation",300/s.sqrt(9)/20,5)
verify("stokes",integral(s.sin(x)**2+s.cos(x)**2,2*pi),2*pi)
verify("torque",s.Rational(1,2)*12*s.sin(pi/6)/s.Rational(3,2),2)
verify("inversions",sum(i>j for i,j in combinations([3,1,4,2],2)),3)
verify("prefix",sum(range(1,10,2)),25)
from collections import deque
q=deque("AB")
q.popleft()
q.extend("CD")
q.popleft()
assert list(q)==["C","D"]
verify("fifo",ord(q[0])-ord("A")+1,3)
verify("tree",next(h for h in range(6) if sum(3**i for i in range(h+1))==40),3)
slots=[(4+i)%6 for i in range(6)]
assert len(set(slots))==6
verify("probing",next(i for i,k in enumerate(slots,1) if k not in {0,2,4,5}),4)
size=cost=0
for delta in [3,-2,1,-5]:
    after=max(0,size+delta)
    cost+=abs(after-size)+after-size
    size=after
assert size==0
verify("amortized",cost,8)
verify("remainder",divmod(17,5)[1],2)
verify("stride",len(range(2,11,3)),3)
verify("functions",(4+1)*2-4,6)
verify("indexing",100+2*list((i,j) for i in range(3) for j in range(4)).index((1,2)),112)
verify("recursive",sum(range(4)),6)
verify("search",[1,3,5,7,9,11].index(7),3)
verify("greedy",min(i+j+k for i in range(7) for j in range(3) for k in range(2) if i+3*j+4*k==6),2)
verify("signed",int("1011",2)-16,-5)
verify("pipeline",max(i+j+1 for i in range(3) for j in range(4)),6)
verify("cache",(38//4)%4,1)
verify("schedule",list("AABBAAA").index("B")+2,4)
verify("logit",s.log(s.Rational(3,4)/(1-s.Rational(3,4))),s.log(3))
verify("backprop",s.diff(2*(3*x-2)**2,x).subs(x,2),48)
verify("fscore",s.Rational(8,8+2+2),s.Rational(2,3))
verify("factor",s.expand((x+2)*(x+5)),x*x+7*x+10)
verify("balance",s.solve(4*x-3-9,x)[0],3)
verify("chain",s.diff((3*x+1)**2,x).subs(x,1),24)
verify("rectangles",sum(i*i for i in [1,2]),5)
assert integral(x*x,2)==s.Rational(8,3)
verify("binomial",s.binomial(3,2)/8,s.Rational(3,8))
verify("gradient",(x-s.Rational(3,4)*s.diff(x*x,x)).subs(x,-2),1)
verify("conjugate",(3+s.I)/(1+s.I),2-s.I)
verify("expectation",abs(2*s.I)**2/s.Integer(5),s.Rational(4,5))
verify("interference",s.Rational(2*600*1000,300000),4)
verify("affine",s.interpolate([(1,2),(5,10)],x).subs(x,3),6)
verify("dot",s.Matrix([2,-3]).dot(s.Matrix([4,1])),5)
assert s.Matrix([[1,2],[-1,1]])*s.Matrix([2,3])==s.Matrix([8,1])
verify("matvec",2*(-1)+3,1)
verify("variance",sum((i-4)**2 for i in (2,4,6))//2,4)
X=s.Matrix([[0,1],[1,1],[2,1]])
beta=X.solve_least_squares(s.Matrix([1,4,4]))
assert list(beta)==[s.Rational(3,2)]*2
verify("fit",sum(beta),3)
L=((x-2)**2+(2*x-6)**2)/2
assert L.subs(x,2)==2 and s.diff(L,x).subs(x,2)==-4
verify("loss",L.subs(x,s.Rational(12,5)),s.Rational(4,5))
verify("gates",sum(i%2==0 or i>2 for i in range(6)),5)
verify("list",("ABCDE"[2:]+"ABCDE"[:2]).index("B")+1,5)
import heapq
h=[3,7,5,9]
heapq.heappush(h,2)
assert h==[2,3,5,9,7]
verify("heap",h[-1],7)
verify("edges",sum(abs(i-j)!=1 for i in range(5) for j in range(5)),17)
G=s.Matrix([[0,1,1,0,0],[0,0,0,1,0],[0,0,0,1,0],[0,0,0,0,1],[0]*5])
verify("breadth",next(i for i in range(5) if (G**i)[0,4]),3)
verify("divider",s.solve((9-x)/2-x,x)[0],3)
verify("logs",s.integrate(1/(x*(2+s.log(x))),(x,1,s.E)),s.log(s.Rational(3,2)))
verify("directional",s.diff((2+3*x/5)**2+3*(1+4*x/5),x).subs(x,0),s.Rational(24,5))
verify("newton",s.solve(-1+4*(x-2),x)[0]**2-5,s.Rational(1,16))
f=3*s.sin(2*x)
assert s.diff(f,x).subs(x,0)==6 and 2*s.diff(f,x,2)+8*f==0
verify("oscillator",f.subs(x,s.pi/4),3)
verify("diode",s.solve(2*x+s.Rational(7,10)-5,x)[0],s.Rational(43,20))
verify("feedback",s.solve(s.cancel(1+3/(x+2)),x)[0],-5)
verify("carnot",900-s.solve(x/300-s.Rational(900,600),x)[0],450)
# Recompute example outputs and both forms independently of renderer strings.
def core(name,actual,expected,first,second):
    verify(name,actual,expected)
    m=next(m for m in modules if m['id']==name)
    for key,value in [('check',first),('second',second)]:
        assert s.simplify(value-m[key][1])==0,(name,key)
core("bounds",s.sqrt(13-4),3,s.sqrt(18-2),3**2+5)
def hole(v):return s.limit((x*x-v*v)/(x-v),x,v)
core("limit",hole(4),8,hole(5),hole(-3))
core("join",s.solve(3+x-(2*3+1),x)[0],4,4+2-8,abs(6-9))
line=lambda a:a**3+s.diff(x**3,x).subs(x,a)*(x-a)
assert line(2).subs(x,0)==-16 and (x**3-line(2)).subs(x,s.Rational(21,10))==s.Rational(61,1000)
core("tangent",line(2).subs(x,s.Rational(21,10)),s.Rational(46,5),s.diff(line(-2),x),3-5*2)
core("primitive",integral(2*x+3,2),10,integral(4*x,3,1),11-2**2)
j=s.symbols('j',integer=True)
core("geometric",s.summation(24/2**j,(j,2,s.oo)),12,s.summation(9/4**j,(j,0,s.oo)),32//8)
B=s.Matrix([[1,1],[1,-1]])
assert B.det()==-2 and B*s.Matrix([4,3])==s.Matrix([7,1])
core("span",(B.inv()*s.Matrix([7,1]))[0],4,(B.inv()*s.Matrix([8,2]))[0],(B*s.Matrix([3,5]))[1])
flow=(s.Matrix([[-2,1],[1,-2]])*s.log(2)).exp()
core("decouple",(flow*s.Matrix([10,6]))[0],s.Rational(17,4),sum(flow*s.Matrix([10,8])),(12-4)//2)
core("draws",s.binomial(3,2)/s.binomial(5,2),s.Rational(3,10),4-1,2*1)
core("payout",s.Rational(sum([17,-3,-3,-3]),4),2,8//2,15//3-6)
margin=s.Rational(196,100)*4/s.sqrt(16)
assert 30-margin==s.Rational(2804,100)
core("interval",30+margin,s.Rational(3196,100),12/s.sqrt(16),2**2)
core("testmean",(14-12)/(3/s.sqrt(9)),2,(8-12)//2,10+3*2)
def branch(n,k):return sum(i if i<=k else -1 for i in range(1,n+1))
core("branch",branch(5,3),4,branch(4,2),len(range(5,10)))
def move(n,k):
    A=list(range(1,n+1))
    return [A.pop() for _ in range(k)]
core("stack",move(6,3)[-2],5,move(8,2)[-1],len([1,2,3,4,9]))
core("invariant",sum(range(5,9)),26,sum(range(6)),21+7)
core("ohm",s.solve((12-x)/2-x/6-x/3,x)[0],6,8//2,15//(2+3))
core("mesh",s.solve((10-x)/2-2*x,x)[0],2,7-3,15-4-6)
core("sources",s.solve((6-x)+(12-x)-x,x)[0]**2/2,18,7-2,(3+3)**2//2)
power=144*x/(4+x)**2
assert s.diff(power,x).subs(x,4)==0
core("equivalent",power.subs(x,4),9,10//2,16//2)
current=6*(1-s.exp(-2*x/3))
assert s.diff(current,x).subs(x,0)==4
core("inductor",s.limit(current,x,s.oo),6,8//2,6//3)
assert s.simplify(10/(3+4*s.I)-(6-8*s.I)/5)==0
core("phasor",abs(10/(3+4*s.I)),2,abs(6+8*s.I),s.im(12/(3*s.I)))
core("damping",s.expand((x+3-4*s.I)*(x+3+4*s.I)),x*x+6*x+25,s.sqrt(13**2-5**2),2*2*3)
core("warp",s.solve(2*x-3-7,x)[0]-s.solve(2*x-3-1,x)[0],3,12//3,4//2)
assert integral(3*s.exp(-4*pi*s.I*x),s.Rational(1,4),-s.Rational(1,4))==0
core("spectrum",integral(s.Integer(3),s.Rational(1,4),-s.Rational(1,4)),s.Rational(3,2),1/s.Rational(1,4),5*2)
h=s.exp(-2*x)-s.exp(-3*x)
assert h.subs(x,0)==0 and s.diff(h,x).subs(x,0)==1 and s.simplify(s.diff(h,x,2)+5*s.diff(h,x)+6*h)==0
core("cascade",h.subs(x,s.log(2)),s.Rational(1,8),max(s.solve((x+4)*(x+9),x)),2*7)
core("stability",s.expand((x+3)*(x*x+4)),x**3+3*x**2+4*x+12,4*5,s.sqrt(9))
core("ratios",15*3//5,9,28*3//4,6//2+6//3)
core("powers",160//(2**3),20,9//3,s.log(16,2))
core("circle",abs(-4-3*s.I),5,abs(5+12*s.I),s.re(s.I*(2+7*s.I)))
assert len(modules)==len(checks)
ledger={m["id"]:dict(version=m["version"],reference=checks[m["id"]],sha256=hashlib.sha256(json.dumps(m,sort_keys=True).encode()).hexdigest(),pedagogy="human review pending") for m in modules}
file=Path("lesson-verification.json")
if "--record" in sys.argv:
    file.write_text(json.dumps(ledger,indent=2)+"\n")
else:
    assert json.loads(file.read_text())==ledger,"Hold publication until changed examples have been reconciled with the reference calculations"
print(len(checks),"lesson references, version fingerprints and skill links passed")
