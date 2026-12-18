const demo = require('../../services/demo');
Page({
  data: { service: null },
  onLoad(options) {
    const service = demo.getService(options.id);
    if (service) this.setData({ service: { ...service, amount: demo.money(service.price) } });
  },
  book() {
    if (this.data.service) wx.navigateTo({ url: '/pages/booking/index?serviceId=' + this.data.service.id });
  }
});
