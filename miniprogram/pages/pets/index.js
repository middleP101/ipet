const demo = require('../../services/demo');
Page({
  data: { pets: [], editing: false, form: { name: '', type: '猫咪', note: '' }, types: ['猫咪', '狗狗', '其他'], typeIndex: 0 },
  onShow() { this.setData({ pets: demo.read().pets }); },
  add() { this.setData({ editing: true, form: { name: '', type: '猫咪', note: '' }, typeIndex: 0 }); },
  edit(e) {
    const form = this.data.pets.find(p => p.id === e.currentTarget.dataset.id);
    if (form) this.setData({ editing: true, form: { ...form }, typeIndex: Math.max(0, this.data.types.indexOf(form.type)) });
  },
  input(e) { this.setData({ ['form.' + e.currentTarget.dataset.field]: e.detail.value }); },
  changeType(e) { const i = Number(e.detail.value); this.setData({ typeIndex: i, 'form.type': this.data.types[i] }); },
  cancel() { this.setData({ editing: false }); },
  save() {
    const form = { ...this.data.form, name: this.data.form.name.trim() };
    if (!form.name) { wx.showToast({ title: '请输入宠物昵称', icon: 'none' }); return; }
    demo.saveItem('pets', form); this.setData({ editing: false, pets: demo.read().pets });
    wx.showToast({ title: '已保存', icon: 'success' });
  }
});
