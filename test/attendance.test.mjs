import {test} from 'node:test';
import assert from 'node:assert/strict';
import {percentage,classesNeeded} from '../src/attendance.mjs';
test('percentage',()=>{assert.equal(percentage(3,4),75);assert.equal(percentage(0,0),null);});
test('forecast',()=>{assert.equal(classesNeeded(6,10,75),6);assert.equal(classesNeeded(3,4,75),0);assert.equal(classesNeeded(0,0,75),1);assert.equal(classesNeeded(3,4,100),Infinity);});
test('invalid input',()=>{assert.throws(()=>percentage(5,4),RangeError);assert.throws(()=>classesNeeded(1,2,101),RangeError);});
