
import {createStoreBindings} from 'mobx-miniprogram-bindings'

Page({
  /**
   * 页面的初始数据
   */
  
  data: {
    price:0,//现价
    upRange:0,//涨幅
    weekRange:0,//近一周振幅
    vr:0,//量比
    rsi:0,//rsi
    position:'',//位置
    volume:'',//成交量
    pricesitua:'',//价格（增减）
   relationship:'',//量价关系
   step:'',//处于阶段
   strategy:'',//策略
  },
  //定义函数
  //关于价格

    upRangeChange(e){
    this.setData({upRange: e.detail.value});
    },
    weekRange(e){
    
    this.setData({weekRange: e.detail.value});
  
    },
    vrChange(e){
    
    this.setData({vr: e.detail.value});
  
    },
    rsiChange(e){
        this.setData({rsi: e.detail.value})
   
    },
//位置，成交量，价格判断
resolvePricesitua(){
console.log('价格判断，事件冒泡最后一个')
if(this.data.upRange<-this.data.weekRange/5/100){
  console.log('if执行')
  this.setData({pricesitua: '价跌'})
}
else if(this.data.upRange<this.data.weekRange/5/100){
  console.log('elseif执行')
  this.setData({pricesitua: '价平'})
}
  else{console.log('else执行')
     this.setData({pricesitua: '价升'})} 
     this.setData({relationship:this.data.position+this.data.volume+this.data.pricesitua})
    // console.log(this.data.price*(1+this.data.baseRange*this.data.profitValue*0.01),*this.data.profitRange    
  },
 

  resolveVolume(){
    console.log('更新成交量')
    if(this.data.vr<0.8){
      console.log('if执行')
      this.setData({volume: '量减'})
    }
    else if(this.data.vr<1.2){
      console.log('elseif执行')
      this.setData({volume: '量平'})
    }
      else{console.log('else执行')
         this.setData({volume: '量增'})}
        
  },
  resolvePosition(){
    console.log('更新位置')
    if(this.data.rsi<30){
      console.log('if执行')
      this.setData({position: '低位'})
    }
    else if(this.data.rsi<70){
      console.log('elseif执行')
      this.setData({position: '中位'})
    }
      else{console.log('else执行')
         this.setData({position: '高位'})}      
  },
  getStep(){
    console.log('里层冒泡')
    console.log(this.data.relationship)
    switch(this.data.relationship) {
      case '低位量增价升':
        this.setData({step:'散户抄底'})
        break;
      case '低位量减价升':
        this.setData({step:'散户害怕'})
        break;
      case '低位量增价跌':
        this.setData({step:'散户割肉'})
        break;
      case '低位量减价跌':
        this.setData({step:'散户不卖'})
        break;
      case '中位量减价跌':
        this.setData({step:'主力洗盘'})
        break;
      case '中位量增价跌':
        this.setData({step:'主力吸筹'})
        break;
      case '中位量减价升':
        this.setData({step:'主力拉升'})
        break;
      case '中位量增价升':
        this.setData({step:'主力吃货'})
        break;
      case '高位量增价跌':
        this.setData({step:'散户止损'})
        break;
      case '高位量减价跌':
        this.setData({step:'散户死扛'})
        break;
      case '高位量减价升':
        this.setData({step:'散户观望'})
        break;
      case '高位量增价升':
        this.setData({step:'散户追高'})
        break;
      default:'暂不确定'
    }
  },
  
  getStrategy(){
    console.log('外层冒泡')
    console.log(this.data.relationship) 
    switch(this.data.relationship) {
      case "低位量增价升":
        this.setData({strategy:'持股观望'})
        break;
      case "低位量减价升":
        this.setData({strategy:'继续持有'})
        break;
      case "低位量增价跌":
        this.setData({strategy:'大胆买入'})
        break;
      case "低位量减价跌":
        this.setData({strategy:'准备买入'})
        break;
      case "中位量减价跌":
        this.setData({strategy:'持股观望'})
        break;
      case "中位量增价跌":
        this.setData({strategy:'持股观望'})
        break;
      case "中位量减价升":
        this.setData({strategy:'警戒信号'})
        break;
      case "中位量增价升":
        this.setData({strategy:'警戒信号'})
        break;
      case "高位量增价跌":
        this.setData({strategy:'警戒信号'})
        break;
      case "高位量减价跌":
        this.setData({strategy:'准备卖出'})
        break;
      case "高位量减价升":
        this.setData({strategy:'继续卖出'})
        break;
      case "高位量增价升":
        this.setData({strategy:'果断清仓'})
        break;
      default:'暂不确定'
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:function(){
   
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