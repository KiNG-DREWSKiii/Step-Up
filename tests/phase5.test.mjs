import test from 'node:test'
import assert from 'node:assert/strict'
import app from './practice/load.mjs'
const {generate,templates}=app.practice
test('grading distinguishes uncertainty from incorrect mathematics',()=>{
 const grade=(v,answer='1')=>app.answers.grade(v,{answer})
 for(const v of ['1/0','acos(2)','x/x','0^0','foo(1)','sqrt(-1)','min(1,1/0)','x^100','this.constructor()'])assert.equal(grade(v),'unverified',v)
 assert.equal(grade('2/3'),'incorrect')
 assert.equal(grade('abs(-1)+asin(0)'),'correct')
 for(const x of [-2,0,1,3,4])assert.equal(grade('max(0,min(2,'+x+')-max(0,'+x+'-2))',String(Math.max(0,2-Math.abs(x-2)))),'correct')
 const step=generate('primitive',0).paths[0][0]
 assert.equal(app.answers.grade('C+7x+2x^2-4',step),'correct')
 assert.equal(app.answers.grade('2x^2+7x',step),'incorrect')
 assert.equal(app.answers.grade('2x^2-7x+C',step),'incorrect')
})
