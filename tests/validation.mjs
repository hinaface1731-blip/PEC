import assert from 'node:assert/strict'
// These requests intentionally fail before SMTP. Only run against local test instances.
const base = 'http://127.0.0.1:' + Number(process.argv[2] || 3000)
const fake = new File(['wrong format'], 'invalid.pdf', { type: 'application/pdf' })
const brief = {name:'Test', email:'test@example.invalid', task:'Test', consent:'project-v1'}
async function check(path, fields, expected) {
  const body = new FormData()
  for (const [k,v] of Object.entries(fields)) body.set(k,v)
  const res = await fetch(base+'/api/'+path,{method:'POST',body})
  assert.equal(res.status,expected)
  const data = await res.json()
  assert.ok(!data.success)
  console.log(path, res.status, data.code)
}
await check('send-resume',{},400)
await check('enquiry',{},400)
await check('enquiry',{...brief,email:'wrong-address'},400)
await check('enquiry',{...brief,brief:fake},400)
await check('enquiry',{...brief,brief:new File([new Uint8Array(4200000)],'large.pdf')},413)
await check('enquiry',{},429)
