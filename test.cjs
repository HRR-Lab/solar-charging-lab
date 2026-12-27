// Run with node test.cjs from this directory.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync('index.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const fields = {};
const document = {querySelector:key=>fields[key]??={value:100,defaultValue:100,setAttribute(){}}};
require('node:vm').runInNewContext(script,{document});
assert(fields['#chart'].innerHTML.length>100);
assert(fields['#export'].href.startsWith('data:text/csv'));
const originalCSV = fields['#export'].href;
fields['#control'].value=60;
fields['#control'].oninput();
assert.notEqual(fields['#export'].href,originalCSV);
fields['#reset'].onclick();
assert.equal(fields['#export'].href,originalCSV);
require('node:vm').runInNewContext(script.split('const slider')[0]+`for(let n=0;n<=160;n++){
  const b=balance(n);
  assert.equal(b.grid+b.used,960);
  assert.equal(b.unused+b.used,600);
  assert(b.grid>=360 && b.unused>=0);
  if(n) assert(b.grid<=balance(n-1).grid);
}
assert.equal(balance(70).unused,0);
assert.equal(balance(69).unused,4);`,{assert});
console.log('All checks passed.');
