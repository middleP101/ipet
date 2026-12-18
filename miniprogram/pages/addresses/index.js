const demo = require('../../services/demo');
Page({
  data: { addresses: [], editing: false, form: { name: '', detail: '' } },
  onShow() { this.setData({ addresses: demo.read().addresses }); },
  add() { this.setData({ editing: true, form: { name: '', detail: '' } }); },
  edit(e) {
    const form = this.data.addresses.find(a => a.id === e.currentTarget.dataset.id);
    if (form) this.setData({ editing: true, form: { ...form } });
  },
  input(e) { this.setData({ ['form.' + e.currentTarget.dataset.field]: e.detail.value }); },
  cancel() { this.setData({ editing: false }); },
  save() {
    const form = { ...this.data.form, name: this.data.form.name.trim(), detail: this.data.form.detail.trim() };
    if (!form.name || !form.detail) { wx.showToast({ title: '请填写地址名称和详情', icon: 'none' }); return; }
    demo.saveItem('addresses', form); this.setData({ editing: false, addresses: demo.read().addresses });
    wx.showToast({ title: '已保存', icon: 'success' });
  }
});
