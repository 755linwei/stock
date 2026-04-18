// pages/self/self.js
import Toast from '@vant/weapp/toast/toast';
// 获取应用实例
const app = getApp()
Page({
//纯数据字段
options:{
  pureDataPattern:/^_/
},
  /**
   * 页面的初始数据
   */
  data: {
    show: false,//弹出层控制
    editCode:'',
    editName: '',
    editPrice:'',
    editTime:'',
		selfStockList:[
		]
  },

	// 删除
	del(event) {
    let newData = this.data.selfStockList
    console.log('删除');
    console.log(event);
    console.log(event.currentTarget);
    console.log(event.currentTarget.dataset);
    console.log(event.currentTarget.dataset.code);
		for (let i = 0; i < this.data.selfStockList.length; i++) {
			if (this.data.selfStockList[i].code == event.currentTarget.dataset.code) {
				newData.splice(i, 1)
			}
    }
		this.setData({
			selfStockList: newData
    })
    wx.setStorageSync('stockInfo', newData);
  },
  onClose() {
    console.log('触发关闭')
    this.setData({ editCode:''});
    this.setData({ editName: '' });
    this.setData({ editPrice: '' });
    this.setData({ editTime: '' });
    this.setData({ show: false });
    this.setData({
			show: false
		})
  },

  showPopup() {
    this.setData({ show: true });
  },
	// 确定-// 把数组的值回写回去
	qd: function (event) {
    console.log('用户点击确定拿到的事件对象')
    console.log(event)
    //校验用户输入数据是否为空
    if(!this.data.editCode){
      Toast.fail('请输入股票代码！');
      return 0
    }
     //校验用户输入数据的合法性
     console.log('校验用户输入数据的合法性')
     console.log(this.data.selfStockList)
     console.log(this.data.selfStockList[0])
     console.log(this.data.selfStockList[0].code)
     let newArr= this.data.selfStockList.map((item)=>{
       return  item.code
     })
     console.log('遍历后的数组')
     console.log(newArr)
     console.log('输入框code')
     console.log(this.data.editCode)
     console.log(newArr.includes(this.data.editCode));
     if(newArr.includes(this.data.editCode)){
      Toast.fail('请勿输入重复的股票代码！');
      return 0
     }
    //定义暂存数组
    let newData = this.data.selfStockList
   
		let eCode = this.data.editCode
		let eName = this.data.editName
		let ePrice = this.data.editPrice
    let eTime = this.data.editTime
    console.log('新数组的值')
    console.log(eName,eName,ePrice,eTime);
    let obj={
      code:eCode,name:eName,price:ePrice,time:eTime
    }
    newData.push(obj)
    console.log('新对象的值')
    console.log(newData);

		this.setData({
			selfStockList: newData
    })
        // 存储登录数据到本地缓存
  wx.setStorageSync('stockInfo', newData);
 this.onClose()
 Toast.success('添加成功！');
  },
	// 取消
	qx:function(){
    this.onClose()
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log(api.self);
   
    // wx.request({
    //   url: api.self,
    //   method:'GET',
    //   success:(res)=>{
    //     console.log('res-banner',res);
    //     this.setData({
    //       selfStockList:res.data
    //       // notice:res.data.notice.title
    //     })
    //   }
    // })

// 获取本地缓存中的默认数据

  this.setData({selfStockList:wx.getStorageSync('stockInfo')||[{
    code:'002602',name:'世纪华通',price:16.83,time:'2025/12/27'
    },{
      code:'600839',name:'四川长虹',price:8.54,time:'2025/5/11'
      },]})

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
  onHcodee() {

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
    this.setData(this.data.selfStockList,wx.getStorageSync('stockInfo'))
    wx.stopPullDownRefresh()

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