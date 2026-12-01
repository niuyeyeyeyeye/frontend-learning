const debounce = (fn, dey) => {
  let timer = null
  return function (...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { fn(...args) }, dey)
  }
}
const log = []
const d1 = debounce((v) => log.push('fired:' + v), 100)
d1('a'); d1('b'); d1('c')
setTimeout(() => {
  console.log('【测试 1】触发次数：', log.length, '| 内容：', JSON.stringify(log), log.length === 1 && log[0] === 'fired:c' ? '✅' : '❌')
  const log2 = []
  const obj = { name: 'obj', method: function (v) { log2.push(this === undefined ? 'this=undefined' : 'this=' + this.name) } }
  obj.debounced = debounce(obj.method, 100)
  obj.debounced('x')
  setTimeout(() => {
    console.log('【测试 2】this：', JSON.stringify(log2), log2[0] === 'this=obj' ? '✅' : '❌ 还是丢了')
  }, 200)
}, 200)
