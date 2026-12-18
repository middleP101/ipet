const demo = require('../../services/demo');
Page({
  data: { services: demo.catalog.map(item => ({ ...item, amount: demo.money(item.price) })) },
  openService(event) {
    wx.navigateTo({ url: '/pages/service-detail/index?id=' + event.currentTarget.dataset.id });
  },
  openOrders() { wx.switchTab({ url: '/pages/orders/index' }); }
});
