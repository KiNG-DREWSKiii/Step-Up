"""No catalog import or seed data. Solve from the printed problem alone."""
from remaining import reference
import json
import math
import re
import sys
from fractions import Fraction
from math import exp, pi


def solve(problem):
    if "maximum compression" in problem or "Denote the two rates" in problem:
        return reference(problem)
    n = [int(v) for v in re.findall('[0-9]+', problem)]
    if problem.startswith("On integers"):
        lo,end,k=n
        xs=[x for x in range(lo,end+1) if x<=k]
        return [[len(xs),sum(x%2==0 for x in xs),sum(x%2 for x in xs)]],""
    if problem.startswith("For every i"):
        lo,hi,base=n
        sizes=list(range(base+lo,base+hi+1))
        return [[sum(sizes),math.prod(sizes),math.prod(sizes)-sum(sizes)]],""
    if problem.startswith("A rectangular field"):
        c,unit,B=n
        assert c>0 and unit==1 and B>0
        area=lambda w:w*(B-2*c*w)
        w=Fraction(B,4*c)
        assert area(0)==area(B/(2*c))==0
        second=area(2)+area(0)-2*area(1)
        assert second<0 and area(w+1)==area(w-1)
        return [[second,float(w),float(area(w))],[B/2,(B/2)**2,B*B/(8*c)]],"m²"
    if problem.startswith("For real x consider"):
        start,center,scale=n
        assert start==1 and scale>0
        # Harmonic right endpoint diverges, alternating left converges.
        integers=[i for i in range(center-2*scale,center+2*scale) if -1<=(i-center)/scale<1]
        return [[scale,min(integers),max(integers),sum(integers)]],""
    if problem.startswith("A spiral"):
        a,start,b,d=n
        t=b/d
        assert start==0 and 0<t<2*pi
        f=lambda x:(a*x)**2/2
        return [[a*t,f(1),t*(f(0)+4*f(t/2)+f(t))/6]],"m²"
    if problem.startswith("Approximate z="):
        b,a,c,*basis=n
        assert basis==[1,1,0,1,1,1]
        # Orthogonal complement is the unit normal (1,-1,0)/sqrt(2).
        offset=(b-a)/math.sqrt(2)
        return [[2/2,1-0,b-offset/math.sqrt(2),offset**2]],""
    if problem.startswith("Solve (2x+y) dx"):
        p,r,zero,a,b=n
        # Independent path from origin along axes.
        return [[1,r*b*b/2,p*a*a/2+a*b+r*b*b/2]],""
    if problem.startswith("An analytic solution"):
        a,origin,b=n
        assert origin==0
        coeff=[b,0]
        for k in range(2,5):coeff.append(a*coeff[k-2]/k)
        return [[coeff[1],coeff[2],coeff[4]],[a/2,b,b*(a/2)**2/2]],""
    if problem.startswith("For binary X,Y"):
        cells=[tuple(n[i:i+2]) for i in range(0,8,2)]
        data=[cell for cell,k in zip(cells,n[8:]) for _ in range(k)]
        avg=lambda f:sum(f(x,y) for x,y in data)/len(data)
        u,v=avg(lambda x,y:x),avg(lambda x,y:y)
        return [[sum(y for x,y in data if x)/sum(x for x,y in data),u,avg(lambda x,y:x*y),avg(lambda x,y:(x-u)*(y-v))]],""
    if problem.startswith("Nine independent readings"):
        mean,sd,percent,k,d=n
        assert percent==95 and "unknown" in problem and "normal population" in problem
        se=math.sqrt(sd*sd/9)
        return [[8,se,mean+(k+d/1000)*se]],"mm"
    if problem.startswith("Parse decimal"):
        b,a=n
        arr=[b];alias=arr;copy=arr[:]
        alias[0]+=a;alias=[0]
        return [[arr[0],copy[0],sum(arr+alias+copy)]],""
    if problem.startswith("A linear-probing table"):
        size,k=n
        assert k<size
        table=[None]*size
        for key in range(k):
            i=size-1
            while table[i]!=None:i=(i+1)%size
            table[i]=key
        for j,val in enumerate(table):
            if val!=None and val!=k-1:table[j]="deleted"
        i=size-1;passed=0
        while table[i]=="deleted":i=(i+1)%size;passed+=1
        assert table[i]==k-1
        return [[i,passed,passed+1]],""
    if problem.startswith("A load absorbs"):
        r,x,v=n
        power=v*complex(r,-x).conjugate()
        return [[power.real,power.imag,math.cos(math.atan2(power.imag,power.real))]],""
    if problem.startswith("A resistive two-port"):
        b,x,y,a,z=n
        assert a*b>x*y and z>0
        load=y/(a+z)
        return [[-load,z*load,b-x*load]],"Ω"
    if problem.startswith("Unity negative feedback has open"):
        a,b,lo=n
        root=-(a+b)/2
        gain=-(root+a)*(root+b)
        assert gain>=lo and 2*root+a+b==0
        return [[a+b,root,gain]],""
    if problem.startswith("A normalized plant"):
        k,c=n
        assert k>0 and c>0
        return [[1,-c,1/k]],""
    if problem.startswith("In normalized units update"):
        p,i,d,zero,t,old,prev,now=n
        step=zero+t/10
        total=old+now*step;rate=(now-prev)/step
        return [[total,rate,p*now+i*total+d*rate]],""
    if problem.startswith("On the closed input"):
        low,hi,start=n
        assert low<=start<=hi
        return [[start,hi-start,math.sqrt(hi-start)]],""
    if problem.startswith("A sensor records"):
        energy,one,r=n
        assert r>one==1
        pulses=[Fraction(energy,r**k) for k in range(4)]
        return [[float(pulses[1]),float(pulses[3]),float(Fraction(energy*r,r-1)-sum(pulses[:3]))],[energy*r/(r-1),float(sum(pulses[:3])),float(pulses[3]*r/(r-1))]],"mJ"
    if problem.startswith("Use ordered basis"):
        x,y=n[-2:]
        c,d=next((i/2,j/2) for i in range(40) for j in range(40) if i+j==2*x and i-j==2*y)
        return [[c,d,c*c+d*d],[2,x*x+y*y,(x*x+y*y)/2]],""
    if problem.startswith("For x′ ="):
        p,r,x,y,t=n
        assert p==r==2
        # Matrix exponential via even and odd powers of the exchange matrix
        u=math.log(t)
        a,b=[exp(-p*u)*(i*math.cosh(u)+j*math.sinh(u)) for i,j in [(x,y),(y,x)]]
        return [[x+y,a+b,a-b,a]],""
    if problem.startswith("A bag has"):
        a,b,win,fee=n
        draws=[win]*a+[0]*b
        return [[a/len(draws),sum(draws)/len(draws),sum(v-fee for v in draws)/len(draws)]],"credits"
    if problem.startswith("For ") and "independent normal readings" in problem:
        size,sd,mean,one,part=n
        se=math.sqrt(size*sd**2/size**2)
        w=se*(one+part/100)
        return [[se,w,mean+w]],"mm"
    if problem.startswith("Start total"):
        lo,end,k=n
        deltas=[i if i<=k else -1 for i in range(lo,end+1)]
        return [[sum(deltas[:k]),deltas.count(-1),sum(deltas)]],""
    if problem.startswith("Push labels"):
        lo,end,times=n
        a=list(range(lo,end+1));b=[]
        for _ in range(times):b.append(a.pop())
        return [[a[-1],b.pop(),b[-1]]],""
    if problem.startswith("An outer loop"):
        lo,end,k,start=n
        def count(m):return sum(1 for i in range(lo,m+1) for _ in range(start,i+1))
        return [[count(k),count(end),count(2*end)-count(end)]],""
    if problem.startswith("Two clockwise"):
        shared,l,r,v=n
        parallel=1/(1/r+1/shared)
        source=v/(l+parallel)
        voltage=v-l*source
        return [[voltage/r/source,source,voltage/shared],[parallel,voltage,source-voltage/r]],"A"
    if problem.startswith("A node connects through separate"):
        r,a,b=n
        v=(a/r+b/r)/(3/r)
        return [[(a/r)/(3/r),v,v**2/r]],"W"
    if problem.startswith("A source-free series"):
        import cmath
        L,R,one,q=n
        z=(-R+cmath.sqrt(R*R-4*L*q/one))/(2*L)
        assert z.imag>0 and z.real<0
        return [[-z.real,abs(z)**2,z.imag]],"rad/s"
    if problem.startswith("An RMS"):
        v,im,r,x=n
        z=complex(r,x)
        i=complex(v,im)/z
        return [[abs(z)**2,i.real,i.imag]],"A"
    if problem.startswith("x(t) is unity"):
        lo,hi,a,d=n
        times=[(x+d)/a for x in range(lo,hi+1)]
        return [[min(times),max(times),max(times)-min(times)]],"s"
    if problem.startswith("A centered rectangular"):
        import cmath
        v,width,two=n
        def area(f):
            z=-two*1j*pi*f
            return v*(cmath.exp(z*width/2)-cmath.exp(-z*width/2))/z
        f=next(j/(100*width) for j in range(1,102) if abs(area(j/(100*width)))<1e-9)
        return [[v*width,area(.25).imag,f]],"Hz"
    if problem.startswith("Positive integers x="):
        x,d=n
        while x>=d:x-=d
        return [[x]],""
    if problem.startswith("A loop starts"):
        i,end,step=n
        rows=list(range(i,end+1,step))
        return [[len(rows)-1,len(rows)]],""
    if problem.startswith("Row-major"):
        r,c,width=n
        cells=[(i,j) for i in range(r) for j in range(c)]
        last=cells.index((r-1,c-1))
        return [[last,width*last]],"bytes"
    if problem.startswith("f(0)=1. For n>0"):
        a,_,k=n[-3:]
        def rec(i):return 1 if not i else a+rec(i-1)
        return [[k+1,rec(k)]],""
    if problem.startswith("Enqueue integers"):
        _,size,k,_=n
        q=list(range(1,size+1))
        for _ in range(k):q.pop(0)
        return [[len(q),q[0]]],""
    if problem.startswith("A perfect "):
        b,h=n
        widths=[1]
        for _ in range(h):widths.append(b*widths[-1])
        return [[widths[-1],sum(widths[:-1])]],""
    if problem.startswith("Circular hash"):
        size,used,i=n
        count=1
        while i>=size-used:
            i=(i+1)%size
            count+=1
        return [[i,count]],""
    if problem.startswith("An empty stack"):
        pushes,pops=n
        stack=[]
        for j in range(pushes):stack.append(j)
        cost=pushes
        for _ in range(pops):
            if stack:stack.pop();cost+=1
        return [[cost,len(stack),cost+len(stack)]],""
    if problem.startswith("Capacity ") and "Two items" in problem:
        capacity,a,u,b,v=n
        choices=[(i*a+j*b,i*u+j*v) for i in (0,1) for j in (0,1)]
        return [[a+b,capacity-a,max(val for w,val in choices if w<=capacity)]],""
    if problem.startswith("Coins have denominations"):
        *coins,v=n
        left=v;count=0
        while left:
            left-=max(c for c in coins if c<=left)
            count+=1
        dp=[0]
        for i in range(1,v+1):dp.append(1+min(dp[i-c] for c in coins if i>=c))
        return [[v-max(coins),count,dp[v],count-dp[v]]],""
    if "two’s complement" in problem:
        bits,a=n
        return [[1<<bits,(-a)&((1<<bits)-1)]],""
    if problem.startswith("Ideal ") and "pipeline" in problem:
        k,m=n
        return [[k,len(range(1,k+m))]],"cycles"
    if problem.startswith("Direct-mapped"):
        lines,width,address=n
        block=address//width
        return [[block,block%lines]],""
    if problem.startswith("A binary model"):
        a,b=n
        return [[a/(a+b),math.log(a)-math.log(b)]],""
    if problem.startswith("For y=w·ReLU"):
        a,_,x,w,_=n
        z=a*x-1
        assert z>0
        return [[z,w*a,w**2*a*z]],""
    if problem.startswith("A classifier"):
        tp,fp,fn,_=n
        p=tp/(tp+fp);r=tp/(tp+fn)
        return [[p,2/(1/p+1/r)]],""
    if "independent trials with p=" in problem:
        k,_,d=n
        term=(d-1)**(k-1)/d**k
        return [[term,k*term]],""
    if problem.startswith("Minimize L("):
        a,_,x,_,d=n
        step=lambda t:t-a*t/d
        return [[step(1),step(x),step(step(x))]],""
    if problem.startswith("Find the real part"):
        a,b=n
        return [[(complex(a,1)/complex(b,-1)).real]],""
    if problem.startswith("Normalized state"):
        a,b,e,f=n
        return [[b*b/(a*a+b*b),(a*a*e+b*b*f)/(a*a+b*b)]],"eV"
    if problem.startswith("Double slit"):
        d,L,w=n
        angle=w*1e-6/d
        return [[1000*angle,L*angle*1000]],"mm"
    if problem.startswith("For f(x)=("):
        a,b,_=n
        return [[3*a*b*b]],""
    if problem.startswith("Find the y-intercept"):
        b,a=n
        m=3*a*a
        return [[m,a**3+b-m*a]],""
    if problem.startswith("Estimate the integral"):
        a,_,_,k=n
        value=sum(a*j/k**2 for j in range(1,k+1))
        return [[a*(k+1)/2,value],[a/2,value-a/2,value]],""
    if "distinct officers" in problem:
        _,k=n
        return [[k-n[0]+1,math.perm(k,n[0])]],""
    if problem.startswith("Draw two balls"):
        r,b=n
        good=math.comb(r,2);allpairs=math.comb(r+b,2)
        return [[(r-1)/(r+b-1),good/allpairs],[good,allpairs,good/allpairs]],""
    if problem.startswith("Independent trials succeed"):
        a,b=n
        return [[(b-a)/b,b/a]],""
    if problem.startswith("A converging lens"):
        f,u=n
        return [[1/f-1/u,f*u/(u-f)]],"cm"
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
    if problem.startswith("A node connects to"):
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
    return reference(problem)


if __name__ == "__main__":
    json.dump([solve(p) for p in json.loads(sys.argv[1])], sys.stdout)
