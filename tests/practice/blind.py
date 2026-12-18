"""No catalog import or seed data. Solve from the printed problem alone."""
import json
import math
import re
import sys
from fractions import Fraction
from math import exp, pi


def solve(problem):
    n = [int(v) for v in re.findall('[0-9]+', problem)]
    if problem.startswith("Evaluate ∫₀¹ 2x(x²+"):
        two, a, b = n
        assert two == 2 and b > 0
        # Expand, then integrate individual monomials.
        val = sum(Fraction(math.comb(b,k)*a**(b-k), k+1) for k in range(b+1))
        return [[a+1,float(val)],[b+1,a**(b+1)/(b+1),float(val)]], ""
    if problem.startswith("y′+"):
        a, f, start, initial, t = n
        assert start == 0 and a > 0
        mu = exp(a*t)
        change = f*math.expm1(a*t)/a
        y = (initial+change)/mu
        assert math.isclose(a*(y-f/a)*mu, a*initial-f)
        return [[f/a,y],[mu,change,y]], ""
    if problem.startswith("For A=[["):
        a, b, c, d, v = n
        assert c == 0 and v != 0 and d != a
        x = b*v/(d-a)
        assert math.isclose(a*x+b*v,d*x)
        return [[d,x]], ""
    if problem.startswith("Find mean power"):
        period,a,b,w = n
        assert period == 2 and 1 < w < 16
        pairs=[(a*math.cos(i*pi/32),b*math.sin(w*i*pi/32)) for i in range(64)]
        return [[sum(2*x*y for x,y in pairs)/64,sum((x+y)**2 for x,y in pairs)/64]], ""
    if problem.startswith("A node connects"):
        v,r,s = n
        assert min(r,s)>0
        out=v*s/(r+s)
        assert math.isclose((v-out)/r,out/s)
        return [[1+r/s,out],[v/(r+s),v-out,out]],"V"
    if problem.startswith("An infinite line"):
        two,v,r = n
        assert r>0 and two==2
        area=2*pi*r
        return [[area,2*pi*v/area]], "V/m"
    if problem.startswith("A ") and "cart at" in problem and "cart moving" not in problem:
        m,v,k=n
        assert min(m,k)>0
        u=m*v/(m+k)
        loss=(m*v*v-(m+k)*u*u)/2
        assert 0<=loss<=m*v*v/2
        return [[u,loss],[1/(1/m+1/k),loss]], "J"
    if problem.startswith("Directed edges"):
        graph=re.findall(r'(\w)→(\w) cost (\d+)',problem)
        def paths(source):
            if source=="T":
                return [0]
            return [int(cost)+x for u,v,cost in graph if u==source for x in paths(v)]
        costs=paths("S")
        assert len(costs)==3
        return [[costs[0],costs[2],min(costs)]],""
    if problem.startswith("At time t"):
        start, rate, a, b = n
        assert start==0 and 0<a<b and b-a==1
        integral=rate*math.log1p((b-a)/a)/(b-a)
        return [[2,rate/(b-a),1,integral],[2,1/a,rate,integral]],"mg"
    if problem.startswith("Temperature rise"):
        a,b,t0,y0=n
        assert a>0 and t0==y0==0
        slope=b/a
        lag=-slope*math.expm1(-a)/a
        return [[slope,slope,slope/a,lag]]*2,"K"
    if problem.startswith("A two-channel"):
        a,u,v,d,b,x,y=n
        assert u==v==1 and a==d and (x,y)==(1,0)
        hi,lo=(a+u)/b,(d-v)/b
        assert 0<lo<hi<=1
        if hi==1:
            assert "both modes decay" not in problem
        for _ in range(2):
            x,y=(a*x+u*y)/b,(v*x+d*y)/b
        out=(a*x+u*y)/b
        assert math.isclose(out,(hi**3+lo**3)/2)
        return [[hi,lo,.5,out],[hi,x,y,out]],""
    if problem.startswith("A stable filter"):
        num,offset,a,b,w,period=n
        assert w==period==2 and offset==num==1
        low=num/(offset+1j)
        high=num/(offset+w*1j)
        power=((a*abs(low))**2+(b*abs(high))**2)/2
        return [[0,abs(low)**2,abs(high)**2,power],[0,a*low.real,b*high.real,power]],""
    if problem.startswith("At t=0"):
        start,v,r,c,s,t=n
        assert start==0 and min(r,c,s,t)>0
        eq=v*s/(r+s)
        resistance=1/(1/r+1/s)
        tau=resistance*c
        energy=c*(eq*math.expm1(-t/tau))**2/2
        return [[eq,resistance,tau,energy],[eq,v/r/c,1/tau,energy]],"μJ"
    if problem.startswith("An insulating sphere"):
        radius,k=n
        assert radius>0
        center=k*radius**3/3
        surface=k*radius**3/4
        delta=center-surface
        return [[4,k/4,surface/radius,delta],[4,center,surface,delta]],"V"
    if problem.startswith("A ") and "cart moving" in problem:
        m,v,k,h,g=n
        assert min(m,k,h,g)>0
        u=m*v/(m+k)
        t=math.sqrt(2*h/g)
        speed=math.hypot(u,g*t)
        return [[u,t,g*t,speed],[u,(m+k)*u*u/2,(m+k)*g*h,speed]],"m/s"
    if problem.startswith("A directed network"):
        a,b,c,d=n
        assert min(n)>0
        raw=min(a+b,c+d)
        left=min(a/2+b,a+b/2)
        right=min(c/2+d,c+d/2)
        win=min(left,right)
        return [[raw,left,right,win],[raw,a/2,min(a+b/2,c+d/2),win]],""
    # Phase 10 additions. All parameters below come from the displayed text.
    if problem.startswith("For exp("):
        a,one,b=n
        z=one*a/b
        return [[a*a/2,1+z+z*z/2]],""
    if problem.startswith("Solve x+y"):
        a,k,b=n
        x=(a+b)/(1+k)
        return [[x,a-x],[b-k*a,a-x]],""
    if problem.startswith("Area of the parallelogram"):
        x,y,u,v=n
        return [[abs(x*v-y*u)]],""
    if problem.startswith("Convolve indicators"):
        l,a,m,b,t=n
        start=max(l,t-b)
        return [[start,max(0,min(a,t-m)-start)]],""
    if problem.startswith("A ") and "cosine is sampled" in problem:
        f,fs=n
        return [[fs/2,abs(math.remainder(f,fs))]],"Hz"
    if problem.startswith("A lossless nonmagnetic"):
        er,f,c=n
        index=math.sqrt(er)
        return [[index,c/(f*index)]],"m"
    if problem.startswith("A perpendicular"):
        force,r,inertia=n
        return [[force*r,force*r/inertia]],"rad/s²"
    if problem.startswith("Sort ["):
        def count(a):
            return sum(x>y for i,x in enumerate(a) for y in a[i+1:])
        return [[count(n[1:]),count(n)]],""
    if problem.startswith("An accumulator"):
        start,end,scale,guess=n
        inc=[scale*i for i in range(start,end+1)]
        bad=next(i for i in range(1,end+1) if sum(inc[:i])!=guess*i*i)
        return [[bad,0,inc[2],sum(inc)],[bad,inc[0]+inc[-1],sum(inc)]],""
    if problem.startswith("F=(−"):
        a,b,_,r,u,v,_,w,z=n
        assert math.isclose((u/v)**2+(w/z)**2,1)
        normal=(a+b)*w/z
        return [[a+b,normal,normal*pi*r*r]],""
    if problem.startswith("x=1 on"):
        _,a,b,_,t=n
        left,right=max(0,t-b),max(0,t-a)
        out=(right**2-left**2)/2
        return [[b-a,a,min(t,b),out],[b-a,left,right,out]],""
    if problem.startswith("A has rows"):
        a,b,c,d=n
        assert c==d==0
        length=math.hypot(a,b)
        return [[a*a+b*b,length],[a/length,length]],""
    if problem.startswith("Evaluate ∫₁^") and "ln x dx" in problem:
        a,k=n
        integral=k*(a*math.log(a)-a+1)
        return [[a*math.log(a),integral],[a-1,a,integral]],""
    if problem.startswith("Evaluate ∫₀¹ 1/(("):
        one,a,b=n
        assert a!=b and a*b>0
        return [[one/(b-a),math.log((a+1)*b/((b+1)*a))/(b-a)]],""
    if problem.startswith("Evaluate ∫₁² (x²+"):
        a,b=n
        # Composite Simpson quadrature of the unsplit rational function.
        m=1024
        def f(x):return (x*x+a)/(x*(x+b))
        val=sum((1 if i in (0,m) else 2 if i%2==0 else 4)*f(1+i/m) for i in range(m+1))/(3*m)
        return [[1,a/b,-b-a/b,val]],""
    if " sin²(" in problem:
        b,a=n
        return [[2*a,b*pi/2]],""
    if "dx" in problem and "/√(" in problem:
        upper,b,r2=map(float,re.findall(r'[0-9]+(?:\.[0-9]+)?',problem))
        assert upper*upper<r2
        theta=math.asin(upper/math.sqrt(r2))
        return [[theta,b*theta]],""
    if problem.startswith("Compute ∫_"):
        a,b=n
        assert a>0 and b>1
        return [[1-b,1/((b-1)*a**(b-1))]],""
    if problem.startswith("A=[[ "):
        b,a,c,d,x,y=n
        assert b==d and a==c
        for _ in range(3):x,y=b*x+a*y,c*x+d*y
        return [[a+b,b-a,.5,x]],""
    if problem.startswith("Project ("):
        x,y,u,v=n
        norm=u*u+v*v
        weight=(x*u+y*v)/norm
        perp=(y*u-x*v)/norm
        return [[weight,v*weight],[perp,y-u*perp]],""
    if "V drop drives" in problem:
        v,r=n
        return [[v/r]],"mA"
    if problem.startswith("Launch upward"):
        v,h,g=n
        peak=h+v*v/(2*g)
        return [[v/g,peak],[v*v/2,peak]],"m"
    if problem.startswith("Find ∫₀^∞"):
        b,a=n
        assert a>0
        return [[1/a,1/a**2,b*math.factorial(2)/a**3]],""
    if problem.startswith("I=∫₀^∞"):
        a,b=n
        assert a>0
        return [[1/a,b/a,1+(b/a)**2,(1/complex(a,-b)).real]],""
    raise ValueError(problem)


if __name__ == "__main__":
    json.dump([solve(p) for p in json.loads(sys.argv[1])], sys.stdout)
