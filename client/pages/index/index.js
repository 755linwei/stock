
import api from '../../config/settings'
import Toast from '@vant/weapp/toast/toast';
Page({

  data: {
    banner_list: [{img:'../../images/home/bannerDefault.jpg'},{img:'../../images/home/bannerDefault.jpg'}],
    notice: '布伦特原油场外交易价格大涨至每桶80美元左右！欧线集运，原油，燃料油集体涨停~~'
  },

  // 向后端发送请求-->声明周期--》页面加载好了--》向后端发送请求
  onLoad() {
    console.log(api.banner);
   
    wx.request({
      url: api.banner,
      method:'GET',
      success:(res)=>{
        console.log('res-banner',res);
        this.setData({
          banner_list:res.data,
          // notice:res.data.notice.title
        })
      }
    })
  },

  // gotoCollection() {
  //   wx.navigateTo({
  //     url: '/pages/collection/collection',
  //   })
  // },
vip(){
  console.log('vip');
  Toast.fail('您还不是会员哦，请联系客服！');
 
}
 
  

})