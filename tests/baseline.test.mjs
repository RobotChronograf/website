import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {computeTemporalState,EPOCH_MS,snapshot,inspectionPath,parseInspection} from '../lib/temporal/demo.mjs'

test('Original public archive preserved byte-for-byte',()=>{
 for(const [path,hash] of [['index.html','269389b1ff164132e59861e67f51850a8714ae098d300a1fc78cb967b64660db'],['js/rgc-time.js','1d4a3fde5a6311bcada5cc44fa33f4b1056676bafd6ac5f303323df6b3e953b2']]){
  assert.equal(createHash('sha256').update(readFileSync(new URL('../'+path,import.meta.url))).digest('hex'),hash)
 }
})
test('RGC demo retains original valid-epoch computation and packed bytes',()=>{
 for(const elapsed of [0,1,999,1000,3600000,2*3600000,18*3600000,86400000,2**32*1000-1]){
  const now=EPOCH_MS+elapsed, s=computeTemporalState(now), sec=Math.floor(elapsed/1000),hour=new Date(now).getUTCHours()
  const kai=hour>=2&&hour<6?0:hour>=18&&hour<22?2:1,aio=Math.floor((Math.sin(sec/3600)*.5+.5)*255),sub=Math.floor(elapsed%1000*(65535/1000)),word=(sec^(kai<<8)^aio^sub)&65535
  assert.equal(s.rgc16,word);assert.equal(s.bytes.length,8)
  assert.deepEqual(s.bytes,[sec>>>24,(sec>>>16)&255,(sec>>>8)&255,sec&255,kai,aio,word>>>8,word&255])
  assert.equal(snapshot(s).n,new Date(now).toISOString())
  const params=Object.fromEntries(new URL(inspectionPath(s),'https://preview.example').searchParams)
  const parsed=parseInspection(params);assert.equal(parsed.chr,sec);assert.equal(parsed.signature,null);assert.equal(parsed.attestation,'UNVERIFIED')
 }
})
test('Unrepresentable time and invalid inspection parameters rejected',()=>{
 for(const bad of [NaN,Infinity,EPOCH_MS-1,EPOCH_MS+2**32*1000])assert.throws(()=>computeTemporalState(bad),RangeError)
 const good=Object.fromEntries(new URL(inspectionPath(computeTemporalState(EPOCH_MS+250)),'https://preview.example').searchParams)
 for(const patch of [{v:'2'},{e:'other'},{chr:'100000000'},{chr:['1','2']},{kai:'ff'},{r16:'<script>'},{aio:'100'}])assert.equal(parseInspection({...good,...patch}),null)
})
