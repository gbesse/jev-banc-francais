import test from 'node:test';
import assert from 'node:assert/strict';
import {compareReports} from '../src/index.mjs';
test('all-abstention run cannot supply a measured accuracy delta',()=>{
 assert.deepEqual(compareReports({accuracy:null,coverage:0,meanBrier:0.5},{accuracy:0.75,coverage:0.5,meanBrier:0.25}),
                  {accuracyDelta:null,coverageDelta:0.5,brierDelta:-0.25});
 assert.equal(compareReports({accuracy:0,coverage:1,meanBrier:0.5},{accuracy:1,coverage:1,meanBrier:0}).accuracyDelta,1);
});
