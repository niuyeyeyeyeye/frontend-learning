const debounce = <T extends (...args:any[])=>void>(fn:T, dey: number) => {
    let timer:ReturnType<typeof setTimeout>|null=null
    return function(...args:Parameters<T>){
        if (timer) {
            clearTimeout(timer)
        }
        timer=setTimeout(()=>{
            fn(...args)
        },dey)
    }
}
export default debounce
