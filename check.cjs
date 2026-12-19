// Exercise the inline calculator with a minimal DOM in Node.js.
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const assert = require('node:assert/strict')
const fields = {}
for (const tag of html.match(/<[^>]+ id="[^"]+"[^>]*>/g)) {
  fields[tag.match(/id="([^"]+)"/)[1]] = {value:tag.match(/value="([^"]+)"/)?.[1]}
}
const document = {getElementById:id=>fields[id],addEventListener:(event,fn)=>document[event]=fn}
require('node:vm').runInNewContext(html.split('<script>')[1].split('</script>')[0],{document})
assert.equal(fields.revenue.textContent,'$400,000')
fields.cut.onclick()
assert.equal(fields.revenue.textContent,'$320,000')
assert.match(fields.target.textContent,/125,000,000/)
fields.rate.value=0
document.input()
assert.equal(fields.revenue.textContent,'$0')
fields.reset.onclick()
assert.equal(fields.revenue.textContent,'$400,000')
console.log('All scenarios passed')
