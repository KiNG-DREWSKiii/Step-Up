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
    if problem.startswith("A ") and "cart at" in problem:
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
    raise ValueError(problem)


if __name__ == "__main__":
    json.dump([solve(p) for p in json.loads(sys.argv[1])], sys.stdout)
