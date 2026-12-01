const debounce = (fn: Promise, dey: number) => {
    let timer:Promise|null = null
    return (...args) => {
        if (timer) {
            clearTimeout(timer)
        }
        timer=setTimeout(()=>{
            fn.apply(this,args)
        },dey)
    }
}
export default debounce
