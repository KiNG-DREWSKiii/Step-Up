"""Additional question-only references. No generator, key or random seed inputs."""
import cmath
import math
import statistics
import re
from math import pi, sqrt, exp, log


def reference(q):
    n = [int(x) for x in re.findall("[0-9]+", q)]
    if q.startswith("Find lim as"):
        x, k, r, c = n
        assert x == r and r*r == k
        return [[2*x, 2*x+c]], ""
    if q.startswith("f(x)="):
        a, c, x, b = n
        y = a*x+c
        return [[y, y-b*x]], ""
    if q.startswith("Give the general antiderivative"):
        a, b = n
        assert a % 2 == 0
        return [[f"{a//2}x^2+{b}x+C"]], ""
    if q.startswith("Evaluate ∫₁^exp"):
        u, one, b = n
        return [[u, one*(log(b+u)-log(b))]], ""
    if q.startswith("Find (") and "·(" in q:
        a, c, b, d = n
        return [[a*b-c*d]], ""
    if q.startswith("For f=") and "direction" in q:
        a,b,x,_,u,v=n
        dx=2*a*x
        return [[dx,(dx*u+b*v)/math.hypot(u,v)]], ""
    if q.startswith("Integrate ") and "0≤y≤x" in q:
        b,_,a=n
        return [[b*a*a,b*a**3/3]], ""
    if q.startswith("Find divergence"):
        a,b=n
        return [[-b,a-b]], ""
    if q.startswith("F=(2x,2y)"):
        _,_,_,_,a,b=n
        v=a*a+b*b
        return [[0,v],[2*v,v]], ""
    if q.startswith("Find counterclockwise"):
        a,b=n
        return [[a+b,pi*(a+b)],[a,b*pi,a*pi+b*pi]], ""
    if q.startswith("For y′=") and "blow-up" in q:
        a,_,b=n
        return [[-a,(1/b)/a]], ""
    if q.startswith("y″+") and "Find y(π/" in q:
        w=sqrt(n[0])
        v,d=n[-2:]
        end=v*math.sin(w*pi/d)/w
        return [[w,v/w,end],[v,end]], ""
    if q.startswith("For causal f"):
        b,a,_=n
        return [[-a,b/a]], ""
    if q.startswith("Find unbiased"):
        return [[statistics.mean(n),statistics.variance(n)]], ""
    if q.startswith("A sample of"):
        size,x,s,mu=n
        se=s/sqrt(size)
        return [[se,(x-mu)/se]], ""
    if q.startswith("A coin has Beta"):
        a,b,h,t=n
        return [[a+h,(a+h)/sum(n)]], ""
    if q.startswith("Two sets have"):
        a,b=n
        return [[len(set(range(a)) | set(range(a-1,a-1+b)))]], ""
    if q.startswith("Find the number of edges"):
        a,b=n
        return [[b,sum(b for _ in range(a))]], ""
    if q.startswith("T₀="):
        start,m,c,k=n
        t=start
        for _ in range(k):
            t=m*t+c
        return [[c,start+c,t],[m**k,sum(m**i for i in range(k)),t]], ""
    if q.startswith("Apply one Newton"):
        r,x=[float(v) for v in re.findall(r"[0-9]+(?:\.[0-9]+)?",q) if v!='0']
        return [[2*x,(x+r/x)/2]], ""
    if q.startswith("Line through"):
        _,a,b,_,x=n
        return [[-a/b,a*(b-x)/b]], ""
    if q.startswith("Estimate ∫") and "trapezoid" in q:
        a,b=n
        area=a*b*a*a/2
        return [[area, area-b*a**3/3]], ""
    if q.startswith("Evaluate (1/(2πi))"):
        _,_,a,b,_,_=n
        radius=float(re.search(r"radius ([0-9.]+) ",q)[1])
        assert a < radius < b
        # Differentiate z²/(z-b) after polynomial division.
        return [[1,2,a*a/(a-b),1-b*b/(a-b)**2]], ""
    if q.startswith("A disk has radius"):
        r,b=n
        radial=b*r**4/4
        return [[3,radial,2*pi*radial],[pi,r*r,pi*r*r*b*r*r/2]], "kg"
    if q.startswith("A source has open"):
        v,r=n
        i=v/(2*r)
        return [[r,i*i*r],[i,i*v/2]], "W"
    if q.startswith("A 1 μF capacitor"):
        c,v,r,t=n
        return [[r*c,v*exp(-t/(r*c))]], "V"
    if q.startswith("An initially unenergized"):
        l,_,v=n
        return [[v,v/l]], "A/s"
    if q.startswith("A series load"):
        r,x,v=n
        z=complex(r,x)
        y=1/z
        return [[abs(z),abs(v/z)],[y.real,y.imag,abs(v*y)]], "A"
    if q.startswith("A series RLC"):
        l,c,d=n
        return [[l*c/d,sqrt(d/(l*c))]], "rad/s"
    if q.startswith("A forward diode"):
        drop,r,v=map(float,re.findall(r"[0-9]+(?:\.[0-9]+)?",q))
        assert v>drop
        return [[v-drop,(v-drop)/r]], "mA"
    if q.startswith("NMOS"):
        vt,g,d,k,_=n
        u=g-vt
        assert 0<u<=d
        return [[u,d-u,k*u*u/2]], "mA"
    if q.startswith("Ideal inverting"):
        r,f,v=n
        return [[v/r,-v*f/r]], "V"
    if q.startswith("An unsigned"):
        peak=sum((1<<i)-1 for i in n)
        return [[peak,peak.bit_length()]], "bits"
    if "counter starts at" in q:
        size,start,ticks=n
        return [[start+ticks,(start+ticks)%size]], ""
    if q.startswith("G(s)="):
        b,a=n
        return [[a+b,-a-b]], "s⁻¹"
    if q.startswith("Find the supremum"):
        a,b=n
        assert a>0 and b>0
        return [[a,(a*b-1)/a,a*b]], ""
    if q.startswith("H(s)="):
        a,b,w=n
        z=a/complex(b,w)
        if "gain in dB" in q:
            return [[abs(z),10*math.log10(abs(z)**2)]], "dB"
        angle=cmath.phase(z)
        return [[abs(z),-angle,angle],[abs(z),z.real,z.imag,angle]], "rad"
    if q.startswith("Balanced wye"):
        v,i=n
        return [[i*v,3*i*v]], "W"
    if q.startswith("On a single-phase"):
        v,p,r=n
        return [[v*v/p,r*p/v**2]], "pu"
    if q.startswith("Multiply cos"):
        _,a,_,b=n
        return [[abs(b-a),b+a]], "Hz"
    if q.startswith("An ideal AWGN"):
        width,s=n
        return [[math.log2(1+s),math.log2((1+s)**width)]], "bit/s"
    if q.startswith("L="):
        a,_,b,_,x=n
        return [[a,-b*x,-b*x/a]], ""
    if "capacitor charges from 0" in q:
        c,_,v=n
        return [[c*v,c*v*v/2]], "μJ"
    if "-turn coil" in q:
        count,area,B,t=n
        return [[area*B,count*area*B/t]], "V"
    if q.startswith("A reversible engine"):
        cold,hot,Q=n
        assert 0<cold<hot
        return [[Q*cold/hot,Q*(hot-cold)/hot]], "J"
    if q.startswith("An ideal gas expands"):
        ratio,nr=n
        return [[log(ratio),nr*log(ratio)]], "J/K"
    if q.startswith("With x in meters"):
        _,length,k,l,x,d=n
        assert l==length and k>0
        return [[sqrt(2/l),2*math.sin(k*pi*x/(l*d))**2/l]], "m⁻¹"
    if "first positive time" in q and "H(s)" in q:
        a,b,_=n
        # Impulse response exp(-bt)((a+b)t-1) changes from negative to positive.
        return [[a,a+b,-1,1/(a+b)]], "s"
    if q.startswith("Steady inviscid"):
        v,w,rho=n
        return [[w*w-v*v,rho*(w-v)*(w+v)/2000]], "kPa"
    if "ln(x²) dx" in q:
        a,b=n
        z=b*(a*a*log(a)-(a*a-1)/2)
        return [[0,a*a,b/2,z],[0,a*a/2,(a*a-1)/2,z]], ""
    if "sin³ x cos^" in q:
        _,b,a,_=n
        val=b*(1/(a+1)-1/(a+3))
        return [[0,a+2,val],[0,(a-1)/2,b/2,val]], ""
    if "denominator exponent" in q:
        b,a,_=n
        m=a-1
        assert m>0
        return [[m,0,1/m,b/m**2],[m,m,b/m**2]], ""
    if q.startswith("y′=") and "(1−y)" in q:
        a,_,_,_,b,t=n
        z=1/(1+(b-1)*exp(-a*t))
        return [[1,1/(b-1),exp(a*t)/(b-1),z],[1,b-1,z]], ""
    if "repeated root" in q:
        k,c=n[:2]
        v,t=n[-2:]
        assert k*k==4*c
        a=k/2
        z=(1+(v+a)*t)*exp(-a*t)
        return [[-a,v+a,z],[-a,v+k,v+a,z]], ""
    if "Denote the two rates" in q:
        a,b=n[-2:]
        d=b-a
        z=exp(-a)*(-math.expm1(-d))/d
        return [[d,-1/d,1/d,z],[d,-math.expm1(-d)/d,z]], ""
    if "Label the pole locations" in q:
        k,c,_,t=n
        d=sqrt(k*k-4*c)
        a,b=(k-d)/2,(k+d)/2
        z=(exp(-a*t)-exp(-b*t))/d
        return [[-a,1/d,-1/d,z],[-a,1,d,z]], ""
    if q.startswith("Inside a uniformly charged"):
        R,u,r=n
        assert 0<r<R
        volume=4*pi*r**3/3
        return [[r/R,volume,u*volume,u*r/3],[r/R,0,u*r/3]], "V/m"
    if "maximum compression" in q:
        m,v,b,k=n
        mass=m+b
        p=m*v
        energy=p*p/(2*mass)
        return [[p,energy,sqrt(2*energy/k)],[p,sqrt(k/mass),p/mass,p/sqrt(k*mass)]], "m"
    raise ValueError(q)
