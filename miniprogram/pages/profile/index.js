const demo = require('../../services/demo');
Page({
  data: { petCount: 0, addressCount: 0 },
  onShow() { const d = demo.read(); this.setData({ petCount: d.pets.length, addressCount: d.addresses.length }); },
  pets() { wx.navigateTo({ url: '/pages/pets/index' }); },
  addresses() { wx.navigateTo({ url: '/pages/addresses/index' }); },
  sitter() { wx.navigateTo({ url: '/pages/sitter/index' }); },
  orders() { wx.switchTab({ url: '/pages/orders/index' }); }
});
