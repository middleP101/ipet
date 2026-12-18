const demo = require('../../services/demo');
Page({
  data: { tasks: [] },
  onShow() {
    const tasks = demo.read().orders.map(o => ({ id: o.id, name: o.service.name, date: o.date, time: o.time, status: o.status, pet: o.pet.name }));
    this.setData({ tasks });
  },
  open(e) { wx.navigateTo({ url: '/pages/sitter-task/index?id=' + e.currentTarget.dataset.id }); }
});
