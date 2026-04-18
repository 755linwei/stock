const rootUrl = 'http://127.0.0.1：5060'

// 表示导出---》在任意js中，可以导入--》导入就是这个对象
module.exports = {
  welcome: rootUrl + '/welcome/',
  banner: rootUrl + '/home/banner',
  login:rootUrl + '/user/login/',
  quick_login:rootUrl + '/user/quick_login/',
  send_sms:rootUrl + '/user/send_sms/',
  self:rootUrl + '/user/self/',//后端不用写
}