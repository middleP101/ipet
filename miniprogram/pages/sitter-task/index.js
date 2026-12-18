const demo = require('../../services/demo');
Page({
  data: { order: null, checks: [], record: '' },
  onLoad(options) { this.id = options.id; this.refresh(); },
  refresh() {
    const order = demo.read().orders.find(o => o.id === this.id);
    this.setData({ order: order || null, checks: order ? order.service.includes.map((name, index) => ({ name, index, checked: false })) : [] });
  },
  check(e) {
    const selected = e.detail.value.map(Number);
    this.setData({ checks: this.data.checks.map(c => ({ ...c, checked: selected.indexOf(c.index) >= 0 })) });
  },
  input(e) { this.setData({ record: e.detail.value }); },
  advance() {
    const order = this.data.order;
    if (!order) return;
    const next = { '待派单': '待服务', '待服务': '服务中', '服务中': '已完成' }[order.status];
    if (!next) return;
    if (next === '已完成' && (!this.data.checks.every(c => c.checked) || !this.data.record.trim())) {
      wx.showToast({ title: '请完成清单并填写记录', icon: 'none' }); return;
    }
    try {
      demo.updateOrder(this.id, next, next === '已完成' ? this.data.record.trim() : '');
      this.refresh(); wx.showToast({ title: '状态已更新', icon: 'success' });
    } catch (error) { wx.showToast({ title: error.message, icon: 'none' }); }
  }
});
