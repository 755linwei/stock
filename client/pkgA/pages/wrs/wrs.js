// pages/wrstore/wrstore.js
import {createStoreBindings} from 'mobx-miniprogram-bindings'
import {store } from '../../../store/store'
Page({

  /**
   * 页面的初始数据
   */
  data: {
    yearData:0,
    sesonData:0,
    monthData:0,
    weekData:0,
    dayData:0,
   average:0,
   nowMoney:0,
   showMoney:0,
    selectArray: [{
      "id": "01",
      "text": "0"
  }, {
      "id": "02",
      "text": "5"
  },{
    "id": "03",
    "text": "10"
},{
  "id": "04",
  "text": "15"
},{
  "id": "05",
  "text": "20"
},{
  "id": "06",
  "text": "25"
},{
  "id": "07",
  "text": "30"
},{
  "id": "08",
  "text": "35"
},{
  "id": "09",
  "text": "40"
},{
  "id": "10",
  "text": "45"
},{
  "id": "11",
  "text": "50"
},{
  "id": "12",
  "text": "55"
},{
  "id": "13",
  "text": "60"
},{
  "id": "14",
  "text": "65"
},{
  "id": "15",
  "text": "70"
},{
  "id": "16",
  "text": "75"
},{
  "id": "17",
  "text": "80"
},{
  "id": "18",
  "text": "85"
},{
  "id": "19",
  "text": "90"
},{
  "id": "20",
  "text": "95"
},{
  "id": "21",
  "text": "100"
}]
  },
  inputChange(e){
    console.log( e.detail.value)
    this.setData({ nowMoney: e.detail.value});
    console.log(this.data.nowMoney)
    },
  changeMoney(){
    console.log('修改满仓金额')
    // 非组件无法直接修改仓库中的值
    // this.setData({money:this.data.nowMoney})
    this.updateMoney(this.data.nowMoney)
  },

  changeYear(e){
    
    this.setData({yearData:e.detail})
  },
  changeSeson(e){
    
    this.setData({sesonData:e.detail})
  },
  changeMonth(e){
    
    this.setData({monthData:e.detail})
  },
  changeWeek(e){
    
    this.setData({weekData:e.detail})
  },
  changeDay(e){
    
    this.setData({dayData:e.detail})
  },
  changePage(){
    this.setData({average:(parseInt(this.data.dayData)+parseInt(this.data.monthData)
      +parseInt(this.data.weekData)+parseInt(this.data.yearData)+parseInt(this.data.sesonData))/5
    })
    console.log(this.data.average)
    // console.log(typeof(this.data.average))
    this.setData({showMoney:this.data.average/100*this.data.money})
    console.log((this.data.showMoney))
  }
  ,
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:function(){
    this.storeBindings=createStoreBindings(this,{
      store,
      fields:['money'],
      actions:['updateMoney']
    }
    )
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
    this.storeBindings.destroyStoreBindings();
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