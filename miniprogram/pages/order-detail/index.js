const demo = require('../../services/demo');
Page({
  data: { order: null },
  onLoad(options) { this.id = options.id; },
  onShow() {
    const order = demo.read().orders.find(o => o.id === this.id);
    this.setData({ order: order ? { ...order, amount: demo.money(order.service.price) } : null });
  },
  orders() { wx.switchTab({ url: '/pages/orders/index' }); }
});
