const demo = require('../../services/demo');
Page({
  data: { orders: [], filter: '全部', filters: ['全部', '待派单', '待服务', '服务中', '已完成'] },
  onShow() { this.refresh(); },
  refresh() {
    const filter = this.data.filter;
    const orders = demo.read().orders.filter(o => filter === '全部' || o.status === filter)
      .map(o => ({ ...o, amount: demo.money(o.service.price) }));
    this.setData({ orders });
  },
  selectFilter(e) { this.setData({ filter: e.currentTarget.dataset.filter }); this.refresh(); },
  open(e) { wx.navigateTo({ url: '/pages/order-detail/index?id=' + e.currentTarget.dataset.id }); },
  home() { wx.switchTab({ url: '/pages/home/index' }); }
});
