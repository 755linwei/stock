import {observable,action} from 'mobx-miniprogram'

export const store =observable({
 
  money:10000,//用户总仓位

  updateMoney: action(function (value) {
    this.money= value;
  }),
})