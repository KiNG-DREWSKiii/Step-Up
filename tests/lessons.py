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
  later:S.teaching.later[m.id],
  perspective:S.perspectives.find(t=>t.lessons.includes(m.id)),
  annotations:S.reasoning.annotations[m.id],
  proofTask:S.reasoning.proofs.find(t=>t.lesson===m.id),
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
# Independent references for Phase 14 examples and paired probes.
def depth(name,value,expected,left,right):
    core(name,s.nsimplify(value),s.nsimplify(expected),int(left),int(right))
depth("notation",math.prod(range(2,5))-sum(range(2,5)),15,sum(2*i for i in range(1,4)),math.prod(range(3,6)))
depth("sets",len({1,2,3}|{2,3,4,5}),5,5+6-3,6+8-10)
depth("logic",sum(k<5 and k%2 for k in range(1,7)),2,sum(k<=3 and k%2==0 for k in range(1,6)),len(["forward","backward"]))
depth("order",sum((k-2)/(k+1)<=0 for k in range(-20,20) if k!=-1),3,min(k for k in range(10) if -2*k<-6),len(range(5)))
depth("inverse",max(s.solve((x-2)**2-25,x)),7,min(s.solve((x-2)**2-16,x)),s.solve(3*x-12,x)[0])
depth("arc",s.asin(s.sin(5*pi/6)),pi/6,s.acos(s.cos(4*pi/3))*180/pi,s.atan(s.tan(3*pi/4))*180/pi)
pole=2/(x-3)
assert [s.limit(pole,x,3,dir=d) for d in ['-','+']]==[-s.oo,s.oo]
depth("infinity",s.solve(pole-100,x)[0]-3,s.Rational(1,50),pole.subs(x,s.Rational(29,10)),pole.subs(x,s.Rational(301,100)))
depth("implicit",s.diff(s.sqrt(25-x*x),x).subs(x,3),-s.Rational(3,4),-2,s.diff(12/x,x).subs(x,2))
depth("optimum",max(w*(48-6*w) for w in range(9)),96,max(range(9),key=lambda w:w*(80-10*w)),max(w*(10-w) for w in range(11)))
depth("comparison",s.limit(x*x*(3*x+1)/(x**3+2),x,s.oo),3,s.limit((5*x+2)/x,x,s.oo),5-2)
depth("ratioTest",s.limit((x+1)**2/(3*x**2),x,s.oo),s.Rational(1,3),s.limit(4*x/(x+2),x,s.oo),s.limit(x*x/(x+1)**2,x,s.oo))
assert s.summation(1/j,(j,1,s.oo))==s.oo
depth("endpoints",sum(range(2,6)),14,max(range(3,9)),9+1)
assert 0<math.exp(.5)-13/8<1/24
depth("remainderBound",2*s.Rational(1,2)**3/s.factorial(3),s.Rational(1,24),math.factorial(4),2**3)
depth("sector",integral((3*x)**2/2,2),12,integral(18*x*x,1),8//2)
A=s.Matrix([[1,2],[2,4]])
assert A.row_join(s.Matrix([5,11])).rank()>A.rank()
depth("rank",len(A.nullspace()),1,6-4,len(s.solve([x-1,x-4],x)))
U=s.Matrix([[1,1],[1,1],[0,1]])
Z=s.Matrix([6,2,3])
r=Z-U*U.solve_least_squares(Z)
assert U.T*r==s.zeros(2,1)
depth("orthogonal",r.dot(r),8,s.sqrt(4**2+5**2-4**2),(2+6)//2)
depth("svd",sum(s.Matrix([[3,4],[0,0]]).singular_values()),5,s.sqrt(49),s.eye(3).rank())
y=s.symbols("y")
F=x*x+x*y+y*y
assert s.diff(F,x)==2*x+y and s.diff(F,y)==x+2*y
depth("potential",F.subs({x:2,y:3}),19,s.diff(3*y*y,y).subs(y,2),F.subs({x:1,y:2}))
f=x*s.sin(2*x)/4
assert s.simplify(s.diff(f,x,2)+4*f-s.cos(2*x))==0 and f.subs(x,0)==s.diff(f,x).subs(x,0)==0
depth("resonant",f.subs(x,pi/4),pi/16,2*3,s.diff(x*s.sin(4*x),x,2).subs(x,0))
D=s.Matrix([[-1,1],[0,-1]])
depth("defective",(D.exp()*s.Matrix([1,2]))[0],3/s.E,4,s.simplify(s.exp(2)*((D*2).exp()*s.Matrix([2,3]))[0]))
coeff=lambda a,b,n:s.diff(b*s.exp(a*x*x/2),x,n).subs(x,0)/s.factorial(n)
depth("seriesode",coeff(2,6,4),3,coeff(4,5,2),coeff(4,5,3))
depth("counting",math.comb(5,3),10,math.comb(6,2),math.perm(4,2))
assert s.Rational(3,4)**2/4==s.Rational(9,64)
depth("waiting",s.summation(j*s.Rational(3,4)**(j-1)/4,(j,1,s.oo)),4,5,3-1)
from statistics import correlation
depth("joint",correlation([0]*4+[1]*4,[0]*3+[1,0]+[1]*3),.5,100*3//4,6//(3*2))
depth("student",20+2306/1000*3/3,22.306,16-1,10//5)
depth("powerTest",1-s.Rational(19,20)**4,s.Rational(18549375,100000000),10//5,100//2)
post=x**5*(1-x)**3
depth("posterior",integral(post*x,1)/integral(post,1),s.Rational(3,5),2+5,4*100//10)
arr=[int("12")];alias=arr;copy=arr[:];alias[0]+=3;alias=[1]
depth("mutation",sum(arr+alias+copy),28,4,int("09",10)+3)
from collections import deque
q=deque([7]);q.popleft();q.extend([4,9])
depth("queue",q[-1],9,2,deque([3,8,5])[1])
depth("deleted",[(4+k)%5 for k in range(5)].index(1)+1,3,(6+2)%7,len(set((5+k)%9 for k in range(9))))
def cost(n,target):
    lo,hi,c=0,n,0
    while lo<hi:
        m=(lo+hi)//2;c+=1
        if target==m:return c
        if target<m:hi=m
        else:lo=m+1
depth("average",s.Rational(sum(cost(7,i) for i in range(7)),7),s.Rational(17,7),sum(range(1,12))//11,max(cost(15,i) for i in range(15)))
depth("dependent",2/(2/4+.25*2),2,6//2,8//2)
depth("initial",6-4*s.exp(-s.log(2)),4,(8+2)//2,6*2//2)
power=10*(3-4j).conjugate()
depth("watts",power.real/abs(power),.6,80,(5*(2-3j).conjugate()).imag)
depth("ports",s.Matrix([[8,2],[2,4]]).det()/4,7,9,-8//4)
edges=[s.solve(x-16/x-t,x) for t in [-2,2]]
depth("bandwidth",max(edges[1])-max(edges[0]),2,12//3,24//4)
depth("piecewise",integral(x,2,s.Rational(3,2)),s.Rational(7,8),1/integral(x,1),2+1)
depth("roc",integral((s.exp(-x)-s.exp(-3*x))/2,s.oo),s.Rational(1,3),-5,max(-7,-2))
assert all(s.trigsimp(s.cos(2*pi*7*k/10)-s.cos(2*pi*3*k/10))==0 for k in range(10))
depth("reconstruct",10-7,3,12-9,s.limit(s.sin(pi*x)/(pi*x),x,0))
assert s.expand((x+2)*(x+8)+13)==s.expand((x+5)**2+4)
depth("locus",s.solve(s.discriminant((x+2)*(x+8)+y,x),y)[0],9,(7-1)**2//4,-(4+8)//2)
depth("margin",180-135,45,180-150,0-(-8))
depth("state",s.solve(8-4*x,x)[0],2,15//5,s.Matrix([[0,1],[-5,-6]]).trace())
depth("pid",2*2+(3+.5*2)+(2-1)/.5,10,3/.5,7-2)
# Independent calculations for immediate, alternate and reserved checks.
def sequence(key,worked,target,one,two,later):
    depth(key,worked,target,one,two)
    assert next(m for m in modules if m['id']==key)['later'][1]==later,key
integers=range(-10,11)
sequence("signs",sum(1 for k in integers if k!=4 and (k-2)**2*(k+1)/(k-4)<=0),5,
    sum(1 for k in integers if k!=-3 and (k-1)*(k+3)<0),len(set(s.solve((x-2)**2,x))-{2}),
    sum(1 for k in range(-3,5) if k!=1 and (k+2)*(k-3)*(k-1)>=0))
sequence("mixedTests",s.limit(x*x/(x*x+4),x,s.oo),1,s.limit(4*x**3/(x+1)**3,x,s.oo),sum(p>1 for p in [1,2,.5]),100*s.limit((2*x+1)/(5*x),x,s.oo))
A=s.Matrix([[1,2,-1],[2,4,-2]])
assert A.rank()==1 and A.row_join(s.Matrix([3,7])).rank()==2
sequence("consistent",7-2*3,1,7-3,int(2==3),4*3-9)
B=s.Matrix([[-2,3],[0,-2]])
sequence("jordanChain",s.simplify((x*B).exp()[0,1]*s.exp(2*x)).coeff(x),3,5*2,s.solve(s.diff(x*s.exp(-x),x),x)[0],(s.Matrix([[0,4],[0,0]]).exp()*s.Matrix([1,3]))[0])
half=s.log(2)
sequence("switchDrive",integral(8*s.exp(x-2*half),half)+integral(2*s.exp(x-2*half),2*half,half),3,4+(12-4)/2,2-7,(4+36)/8)
sequence("sliceLaw",integral(2,s.Rational(1,4))/integral(2,s.Rational(3,4)),s.Rational(1,3),1/integral(1,s.Rational(1,5)),100*(1-.875)/.5,100*integral(6*x,s.Rational(1,5))/integral(6*x,s.Rational(1,2)))
sequence("designAudit",s.Rational(9,6),1.5,14-1,len(set(i//10 for i in range(30))),2*(4-1))
seq=[19]
while seq[-1]>1:seq.append(seq[-1]//2)
sequence("descent",len(seq),5,len(range(17,2,-3)),sum(math.ceil(i/2)==i for i in range(1,100)),len(range(17,0,-2))+1)
def visit(graph):
    order=[0]; parent={0:None}; dist={0:0}
    for a in order:
        for b in graph.get(a,[]):
            if b not in parent:
                order.append(b);parent[b]=a;dist[b]=dist[a]+1
    return order,parent,dist
diamond=visit({0:[1,2],1:[3],2:[3]})
sequence("discovery",visit({0:[2,1],2:[3,4],1:[4,5]})[0][3],3,diamond[1][3],len(diamond[0]),visit({0:[1,2],1:[3],2:[4],3:[5],4:[5]})[2][5])
sequence("movingBounds",integral(1,2,1)+integral(3,4,2),7,max(1,8-4),min(2,3-3)-max(0,3-6),integral(2*x,min(4,5-1),max(0,5-3)))
# Transform of both half-lines evaluated inside the specified strip.
assert integral(-s.exp(x),0,-s.oo)+integral(-s.exp(-2*x),s.oo)==-1-s.Rational(1,2)
sequence("twoSided",-1-(-1),0,-3,max(-5,-2),5-(-2))
sequence("reachable",s.Matrix([[0,1],[1,-5]]).det(),-1,s.diag(1,0).rank(),s.Matrix([[0,6],[2,0]]).det(),2*5-2)
assert s.expand((x+3)*(x+4))==x*x+7*x+12
assert len(modules)==len(checks)
ledger={m["id"]:dict(version=m["version"],reference=checks[m["id"]],sha256=hashlib.sha256(json.dumps(m,sort_keys=True).encode()).hexdigest(),pedagogy="human review pending") for m in modules}
file=Path("lesson-verification.json")
if "--record" in sys.argv:
    file.write_text(json.dumps(ledger,indent=2)+"\n")
else:
    assert json.loads(file.read_text())==ledger,"Hold publication until changed examples have been reconciled with the reference calculations"
print(len(checks),"lesson references, version fingerprints and skill links passed")

# Independent identities behind the authored proof routes and equation examples.
# Finite graph and search cases below are witnesses, not general proof checking.
j,n=s.symbols('j n',integer=True,positive=True)
k=s.symbols('k',integer=True)
x,h,y,a,t=s.symbols('x h y a t',real=True)
assert s.expand((2*k+1)**2-2*(2*k**2+2*k)-1)==0
assert s.expand((2*k)**2-2*(2*k**2))==0
for u in (2*k,2*k+1):
    assert s.expand(u*(u-1)/2).is_integer
assert s.summation(2*j-1,(j,1,n)).expand()==n**2
assert s.expand((n+1)**2-n**2)==2*n+1
assert s.expand(n**2-(n-1)**2)==n+(n-1)
assert {1,2}|{1}=={1,2}!={1}
assert s.solve(3*x-2-y,x)==[(y+2)/3]
assert s.expand(a**2/4-x*(a-x))==s.expand((x-a/2)**2)
assert s.cancel(((x+h)**2-x**2)/h)==2*x+h
assert s.diff(t**2,t).subs(t,3)==6 and 3**2-2**2==5
assert s.Matrix([1,-1,2])-s.Matrix([1,1,4])==s.Matrix([0,-2,-2])
assert 6-3*2==0
level=3-2*s.exp(-2*t)
assert level.subs(t,0)==1 and s.diff(level,t).subs(t,0)==4
assert s.simplify(s.diff(level,t)+2*level)==6
assert s.binomial(3,2)/2**3==s.Rational(3,8)
loss=(3*x-7)**2/2
assert loss.subs(x,2)==s.Rational(1,2) and loss.diff(x).subs(x,2)==-3
assert s.integrate(s.sin(t)*s.cos(t),(t,0,2*s.pi))==0
assert s.integrate(s.sin(t)**2,(t,0,2*s.pi))==s.pi
assert 4*s.cos(s.pi/3)*3==6
for size in range(33):
    for target in range(-1,2*size+1):
        lo,hi=0,size
        while lo<hi:
            mid=(lo+hi)//2
            if 2*mid==target:break
            prev=hi-lo
            if 2*mid<target:lo=mid+1
            else:hi=mid
            assert 0<=hi-lo<prev
            if target in range(0,2*size,2):assert lo<=target//2<hi
        else:assert target not in range(0,2*size,2)
from itertools import permutations
edges=list(permutations(range(4),2))
for mask in range(1<<len(edges)):
    graph={e for i,e in enumerate(edges) if mask>>i&1}
    dist=[0,99,99,99]
    queue=[0]
    for u in queue:
        for v in range(4):
            if (u,v) in graph and dist[v]==99:
                queue.append(v)
                dist[v]=dist[u]+1
    ref=[0,99,99,99]
    for _ in range(3):
        old=ref[:]
        for u,v in graph:ref[v]=min(ref[v],old[u]+1)
    assert dist==ref
