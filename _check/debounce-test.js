// 把王力伟的 debounce 原样转成 JS（只去类型标注，逻辑一字不改）
const debounce = (fn, dey) => {
  let timer = null
  return (...args) => {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, dey)
  }
}

const log = []

// ---------- 测试 1：是否只执行一次 ----------
const d1 = debounce((v) => log.push('fired:' + v), 100)
d1('a')
d1('b')
d1('c')
setTimeout(() => {
  console.log('【测试 1】连点 3 次，100ms 后触发次数：', log.length)
  console.log('   触发内容：', JSON.stringify(log))
  console.log('   期望：1 次，内容是 fired:c（最后一次的参数）')
  console.log(log.length === 1 && log[0] === 'fired:c' ? '   ✅ 防抖行为正确' : '   ❌ 有问题')

  // ---------- 测试 2：this 绑定 ----------
  const log2 = []
  const obj = {
    name: 'obj',
    method: function (v) {
      log2.push(this === undefined ? 'this=undefined' : 'this=' + this.name)
    },
  }
  obj.debounced = debounce(obj.method, 100)
  obj.debounced('x')

  setTimeout(() => {
    console.log('\n【测试 2】this 绑定')
    console.log('   实际：', JSON.stringify(log2))
    console.log('   期望：["this=obj"]（被调用的对象应该是 obj）')
    console.log(log2[0] === 'this=obj' ? '   ✅ this 正确' : '   ❌ this 丢了 —— 这是箭头函数的陷阱')

    // ---------- 测试 3：cancel 能力 ----------
    console.log('\n【测试 3】cancel() 方法')
    const d3 = debounce(() => {}, 50)
    console.log('   d3.cancel 是', typeof d3.cancel)
    console.log(typeof d3.cancel === 'function' ? '   ✅ 有 cancel' : '   ⚠️ 没有 cancel（我说的是进阶项，不算错）')
  }, 250)
}, 250)
