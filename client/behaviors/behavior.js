module.exports={
  data:{
    timer:null,//防抖定时器
  },
  properties:{

  },
  methods:{
    /* 函数防抖 */
    debounce(fn, t) {
      console.log('函数防抖开始执行')
      
      return function () {
        
        if (this.data.timer) clearInterval(this.data.timer)//如果有定时器先清除

        this.data.timer = setTimeout(function () {//定时器里面函数调用
          fn()
          console.log('内部函数执行完毕')
        }, t)
      }
      
    }
  }
}