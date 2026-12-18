"""Cross-check generated math with symbolic calculus, conservation and SI units."""
import json
import math
import subprocess

import sympy as sp

script = """
import app from './tests/practice/load.mjs'
const {templates,generate}=app.practice
console.log(JSON.stringify(Object.fromEntries(templates.map(t=>[t.id,
 Array.from({length:25},(_,seed)=>generate(t.id,seed).paths[0].map(s=>[s.answer,s.unit]))
]))))
"""
bank = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script]))
x, t, z = sp.symbols('x t z', real=True)
a, b = sp.symbols('a b', positive=True, integer=True)
# Derive primitives independently, then evaluate the limits for each seed.
integrals = {
    'parts': (b*sp.log(x), 1, a),
    'substitution': (2*x*(x*x+a)**b, 0, 1),
    'repeated': (b*x*x*sp.exp(-a*x), 0, sp.oo),
    'cyclic': (sp.exp(-a*x)*sp.cos(b*x), 0, sp.oo),
    'half-angle': (b*sp.sin(a*x)**2, 0, sp.pi),
    'trig-sub': (b/sp.sqrt(a*a-x*x), 0, a/2),
    'fractions': (1/((x+a)*(x+b)), 0, 1),
    'division': ((x*x+a)/(x*(x+b)), 1, 2),
    'nested': (1/(x*(b+sp.log(x))), 1, sp.exp(a)),
}
# Keep the unequal poles symbolic with b=a+d, d>0.
d = sp.Symbol('d', positive=True)
answers = {}
for name, (f, lo, hi) in integrals.items():
    f = f.subs(b, a+d)
    primitive = sp.integrate(f, x)
    assert sp.simplify(sp.diff(primitive, x)-f) == 0, name
    top = sp.limit(primitive, x, hi) if hi == sp.oo else primitive.subs(x, hi)
    answers[name] = (top - primitive.subs(x, lo)).subs(d, b-a)

u = b+(1-b)*sp.exp(-a*t)
v = b*sp.sin(a*t)/a
wave = sp.sqrt(2/b)*sp.sin(a*sp.pi*x/b)
assert u.subs(t, 0) == 1 and sp.simplify(u.diff(t)+a*u-a*b) == 0
assert v.subs(t, 0) == 0 and v.diff(t).subs(t, 0) == b
assert sp.simplify(v.diff(t, 2)+a*a*v) == 0
assert wave.subs(x, 0) == wave.subs(x, b) == 0
assert sp.integrate(wave**2, (x, 0, b)) == 1
answers.update({
    'polar': sp.integrate(b*x**3,(x,0,a),(t,0,2*sp.pi)),
    'zero': sp.solve(sp.inverse_laplace_transform((a-z)/(z+b)**2,z,t,noconds=True).subs(sp.Heaviside(t),1),t)[0],
    'chain': sp.diff((a*x+b)**3, x).subs(x, 0),
    'tangent': (x**3+b-x*sp.diff(x**3+b,x)).subs(x,a),
    'removable': sp.limit((x*x-a*a)/(x-a)+b,x,a),
    'taylor': sp.series(sp.exp(a*x),x,0,3).removeO().subs(x,1/b),
    'residue': sp.residue(z*z/((z-a)**2*(z-b)),z,a),
    'forcing': u.subs(t,1),
    'oscillator': v.subs(t,sp.pi/(2*a)),
    'wavefunction': (wave**2).subs(x,b/(2*a)),
    'laplace': sp.integrate(b*sp.exp(-a*t),(t,0,sp.oo)),
    'triangle': sp.integrate(b*x,(t,0,x),(x,0,a)),
    'backprop': sp.diff((b*(a*x-1))**2/2,x).subs(x,1),
})
for seed in range(25):
    A,B = 2+seed%5,7+seed//5
    assert A < A+.5 < B and A > 1 and B > 1
    def check(skill, value, unit='', index=-1):
        result,label = bank[skill][seed][index]
        assert label == unit, (skill,label,unit)
        assert math.isclose(float(result), float(value), rel_tol=1e-11, abs_tol=1e-14), (skill,seed,result,value)
    for skill, expr in answers.items():
        check(skill, expr.subs({a:A,b:B}).evalf(), {'wavefunction':'m⁻¹','polar':'kg','zero':'s'}.get(skill,''))
    check('tail',sp.integrate(x**(-B),(x,A,sp.oo)))
    # Only parse this repository's generated polynomial, never learner input.
    polynomial = bank['primitive'][seed][-1][0].replace('x','*x').replace('^','**')
    assert sp.diff(sp.sympify(polynomial,locals={'x':x}),x)==2*A*x+B
    # SI conversions and physical balances.
    R,C = A*1000,1e-6
    check('ohm',1000*B/R,'mA')
    check('discharge',R*C*1000,'ms',0)
    check('discharge',B*math.exp(-.001/(R*C)),'V')
    check('stored',A*C*B*1e6,'μC',0)
    check('stored',(A*C*B)**2/(2*A*C)*1e6,'μJ')
    check('inductive',B/A,'A/s')
    check('resonance',1/math.sqrt(A/B),'rad/s')
    check('impedance',abs(12/complex(A,B)),'A')
    check('gain',20*math.log10(abs(A/complex(A,B))),'dB')
    check('induction',B*(3*A)/2,'V')
    check('interference',500e-9*B/(A*1e-3)*1e3,'mm')
    check('propagation',3e8/(math.sqrt(A*A)*B*1e6),'m')
    check('collision',.5*A*B**2-.5*(1+A)*(A*B/(1+A))**2,'J')
    check('bernoulli',1000*(B**2-A**2)/2/1000,'kPa')
    check('per-unit',2*(A*1e6)/(B*1000)**2,'pu')
    check('wye',math.sqrt(3)*(math.sqrt(3)*B)*A,'W')
    check('carnot',100-100*A/B,'J')
    # Compare every resulting pole and eigenvector against its defining relation.
    pole = float(bank['closed-loop'][seed][-1][0])
    assert pole + A + B == 0
    coord = float(bank['eigendirection'][seed][-1][0])
    assert math.isclose(A*coord+1, B*coord)
    assert math.isclose(sum(float(bank['elimination'][seed][j][0]) for j in [0,1]), A)
print('Symbolic verification:', len(answers)+2, 'families × 25 seeds. Physical and residual checks passed.')
