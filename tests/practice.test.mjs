import test from 'node:test'
import assert from 'node:assert/strict'
import app from './practice/load.mjs'
const {match}=app.answers
test('bounded grammar distinguishes constants, domain errors and equivalent forms',()=>{
 const equal=(v,a,c=false)=>match(v,{answer:a,constant:c})
 assert.ok(equal('6/8','3/4'))
 assert.ok(equal('3+x*(1+2x)+C','2*x^2+x+3',true))
 assert.ok(equal('sqrt(4)+sin(pi)','2'))
 assert.ok(equal('0.3333333','1/3'))
 assert.ok(!equal('0.333','1/3'))
 for(const x of ['x/x','0/0','1/0','sqrt(-1)','1+','alert(1)','ln(0)','2 3','1)'])assert.ok(!equal(x,'1'))
 assert.ok(!equal('x','x',true))
 assert.ok(!equal('x+C','x'))
})
