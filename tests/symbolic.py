"""Verify displayed expressions in the repository's trusted, fixed notation."""
import json
import re
import subprocess
from sympy import E, cos, diff, exp, integrate, log, pi, simplify, sin, sqrt, symbols
from sympy.parsing.sympy_parser import (
    implicit_multiplication_application, parse_expr, standard_transformations,
)

x, y, z, t, L = symbols("x y z t L", positive=True)
data = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {problems} from './tests/data.mjs'; console.log(JSON.stringify(problems))"
]))
checked = set()


def expression(value):
    # Only for repository fixtures. Never run the SymPy parser on learner input.
    value = value.replace("−", "-").replace("x sin", "x*sin").replace(" ", "").replace("eˣ", "e^(x)")
    value = value.replace("²", "^2").replace("³", "^3").replace("⁵", "^5")
    value = re.sub(r"(cos|sin)\^(\d)(?:x|\(x\))", r"\1(x)^\2", value)
    value = re.sub(r"(sin|cos)x", r"\1(x)", value)
    # d log|f| = f'/f on each interval away from zeros.
    value = re.sub(r"ln\|([^|]+)\|", r"log(\1)", value)
    value = value.replace("[", "(").replace("]", ")").replace("^", "**")
    value = value.removesuffix("+C")
    assert re.fullmatch(r"(?:sin|cos|log|[exyzt0-9()+*/-])+", value), value
    return parse_expr(value, local_dict=dict(x=x, y=y, z=z, t=t, e=E, sin=sin, cos=cos, log=log),
                      transformations=standard_transformations + (implicit_multiplication_application,))


for b in data:
    i, p = b["id"], b["problem"]
    answers = [step["a"] for step in b["steps"]]
    last = answers[-1]
    nums = list(map(int, re.findall("[0-9]+", p)))
    if "∫" in p:
        f = expression(p.split("∫")[1].removesuffix("dx"))
        primitive = expression(last.removeprefix("I="))
        assert simplify(diff(primitive, x) - f) == 0, i
    elif p.startswith("y′="):
        u = expression(answers[2][2:])
        assert u.subs(x, 0) == nums[-1]
        assert simplify(diff(u, x) - nums[0]*u) == 0
        assert simplify(diff(u, x) - expression(last.split("=")[1])) == 0
    elif p.startswith("y′+"):
        u = expression(last[2:])
        assert u.subs(x, 0) == nums[-1]
        assert simplify(diff(u, x) + nums[0]*u - nums[1]) == 0
    elif p.startswith("R="):
        v = expression(answers[1][2:])
        assert v.subs(t, 0) == 0
        assert simplify(nums[0]*nums[1]*diff(v, t) + v - nums[2]) == 0
    elif i == 84:
        u = expression(last)
        assert u.subs(x, 0) == 1 and diff(u, x).subs(x, 0) == 0
        assert simplify(diff(u, x, 2) - 4*diff(u, x) + 4*u) == 0
    elif i == 91:
        assert last == "√(2/L)"
        assert integrate((sqrt(2/L)*sin(pi*x/L))**2, (x, 0, L)) == 1
    elif p.startswith("Differentiate"):
        assert simplify(diff(expression(p.split("=")[1][:-1]), x) - expression(last)) == 0
    elif p.startswith("Find the maximum"):
        f = expression(p.split("=")[1].split(" over")[0])
        a = int(answers[1][2:])
        assert diff(f, x, 2) < 0 and diff(f, x).subs(x, a) == 0
        assert f.subs(x, a) == int(last)
    elif p.startswith("f(x,y,z)"):
        f = expression(p.split("=")[1].split(".")[0])
        grad = [diff(f, var) for var in (x, y, z)]
        assert grad == [expression(s) for s in answers[:3]]
        assert [g.subs({x: 1, y: 2, z: 3}) for g in grad] == list(map(int, re.findall(r"\d+", last)))
    elif i == 155:
        u = expression(answers[0])
        assert u.subs(t, 0) == 0 and simplify(diff(u, t) + 2*(u-3)) == 0
    elif i == 156:
        u = 3 + expression(answers[3].split("=")[1])*sin(2*x)
        assert simplify(diff(u, t) - diff(u, x, 2)/2) == 0
        assert u.subs(x, 0) == u.subs(x, pi) == 3
        assert u.subs(t, 0) == 3 - 3*sin(2*x)
    else:
        continue
    checked.add(i)

print("Symbolically checked", len(checked), "problems")
assert len(checked) == 61
