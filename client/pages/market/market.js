// pages/home/home.js
import Dialog from '@vant/weapp/dialog/dialog';
Page({

  /**
   * 页面的初始数据
   */
  data: {
   list:["a","b","c"],
    inputValue:'',//用户输入的查询字符串
    queryUrl :'',//发送数据请求的查询字符串
    dataValue:'',//获取当日数据图片的查询字符串
    imgUrlKline:'',//获取当日分时K线图片的查询字符串
  baseUrl:'https://qt.gtimg.cn',
  baseUrlDayline:'http://image.sinajs.cn/newchart/min/n',
  //获取K线的查询基地址'http://image.sinajs.cn/newchart/daily/n/sh601006.gif
  imgDayline:'',//获取日K线图片的查询字符串
  imgWeekline:'',//获取周K线图片的查询字符串
  imgMonthline:'',//获取月K线图片的查询字符串
  dayBase:'http://image.sinajs.cn/newchart/daily/n',//日K基地址
  weekBase:'http://image.sinajs.cn/newchart/weekly/n',//周K基地址
  monthBase:'http://image.sinajs.cn/newchart/monthly/n',//月K基地址
  arr:[],
  stockList:[],//服务器返回的数据列表
    
},

inputChange(e){
console.log( e.detail.value)
this.setData({ inputValue: e.detail.value});
console.log(this.data.inputValue)
},

async getstockList(){
  // console.log(this.data.inputValue)
    // 可能抛出错误的代码
    console.log(this.data.inputValue)
    if (this.data.inputValue.match('^[5|6]')) {
      console.log('正则匹配成功')
      this.setData({dataValue:'/q=sh'+this.data.inputValue})
      this.setData({imgUrlKline:'/sh'+this.data.inputValue})
      // this.data.inputValue='sh'+this.data.inputValue
    } 
    else if (this.data.inputValue.match('^[0|1]')) {
    this.setData({ dataValue:'/q=sz'+this.data.inputValue})
    this.setData({imgUrlKline:'/sz'+this.data.inputValue})
    }
  else{
    const beforeClose = (action) =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (action === 'confirm') {
        resolve(true);
      } else {
        // 拦截取消操作
        resolve(false);
      }
    }, 1000);
  });
    Dialog.confirm({
      title: '温馨提示',
      message: '不能查询沪深以外的标的！',
      beforeClose,
    });
    return 0}
 //获取股票当日K线图
 console.log('获取股票当日K线图')
 console.log(this.data.imgUrlKline)
 this.setData({ imgUrlKline :this.data.baseUrlDayline+this.data.imgUrlKline+'.gif'});  
 console.log(this.data.imgUrlKline)
  //获取股票当日数据
  console.log(this.data.dataValue)
  this.setData({  queryUrl :this.data.baseUrl+this.data.dataValue});  
  console.log(this.data.queryUrl)
    await wx.request({
    url: this.data.queryUrl,
    method:'GET',
    //定义一个名为res的形参，获取服务器返回的结果
    success:(res)=>{
      console.log(res);
      console.log(res.data);
 //处理一下获取到的数据   
 
          this.setData({stockList:res.data.split('~')})
        //  this.data.arr= res.data.split('~').slice(1) 
            // this.data.stockList = this.data.arr.map(item => typeof(item))
            console.log(this.data.stockList)    
          // ：在微信小程序中，直接修改this.data中的数据不会触发页面的重新渲染，必须使用this.setData方法来更新数据
          console.log('名称',typeof(this.data.stockList[1]),this.data.stockList[1].charCodeAt(1))  
          //获取股票日K线图
 console.log(this.data.imgUrlKline)
 this.setData({ imgDayline :this.data.dayBase+this.data.imgUrlKline+'.gif'});  
 console.log(this.data.imgDayline)
 //获取股票周K线图
 this.setData({ imgWeekline :this.data.weekBase+this.data.imgUrlKline+'.gif'});  
 //获取股票月K线图
 this.setData({ imgMonthline :this.data.monthBase+this.data.imgUrlKline+'.gif'});  
    }
  })

    // throw new Error('这是一个测试错误');
  },
 

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('布尔值');
    console.log(Boolean(this.stockList));
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.setData({inputValue:''})
    this.setData({queryUrl:''})
this.setData({imgUrlKline:''})
this.setData({stockList:''})
setTimeout(// 关闭下拉刷新的效果
  wx.stopPullDownRefresh(),400)
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})