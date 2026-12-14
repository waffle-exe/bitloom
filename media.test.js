import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
test('Browser film assets contain media and support fast start',()=>{
 const mp4=read('public/media/bitloom-hd.mp4'), webm=read('public/media/bitloom.webm');
 assert.ok(mp4.length>1e6 && webm.length>1e6,'Check for Git LFS pointer files');
 assert.equal(mp4.toString('ascii',4,8),'ftyp');
 assert.ok(mp4.indexOf('moov')>0 && mp4.indexOf('moov')<mp4.indexOf('mdat'));
 assert.equal(webm.readUInt32BE(),0x1a45dfa3);
 for(const name of ['bitloom-hd.mp4','bitloom.webm']) assert.ok(read('src/main.jsx','utf8').includes('/media/'+name));
});
test('All guide entry points ship in production',()=>{
 for(const page of ['python','cli','studio','private','help']){
 const file='docs/'+page+'/index.html';
 assert.ok(read('vite.config.js','utf8').includes(file));
 assert.match(read(file,'utf8'),/src\/main.jsx/);
 }
});
