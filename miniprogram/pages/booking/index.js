const demo = require('../../services/demo');
const slots = ['09:00–10:00', '10:00–11:00', '14:00–15:00', '16:00–17:00'];
Page({
  data: { service: null, pets: [], addresses: [], petIndex: 0, addressIndex: 0, slots, slotIndex: 0, date: '', today: '' },
  onLoad(options) {
    const service = demo.getService(options.serviceId);
    this.setData({ service: service ? { ...service, amount: demo.money(service.price) } : null,
      date: demo.dateOffset(1), today: demo.dateOffset(0) });
  },
  onShow() {
    const data = demo.read();
    this.setData({ pets: data.pets, addresses: data.addresses, petIndex: 0, addressIndex: 0 });
  },
  changePet(e) { this.setData({ petIndex: Number(e.detail.value) }); },
  changeAddress(e) { this.setData({ addressIndex: Number(e.detail.value) }); },
  changeDate(e) { this.setData({ date: e.detail.value }); },
  changeSlot(e) { this.setData({ slotIndex: Number(e.detail.value) }); },
  managePets() { wx.navigateTo({ url: '/pages/pets/index' }); },
  manageAddresses() { wx.navigateTo({ url: '/pages/addresses/index' }); },
  submit() {
    const d = this.data;
    if (!d.service || !d.pets.length || !d.addresses.length) {
      wx.showToast({ title: '请先添加宠物和地址', icon: 'none' }); return;
    }
    try {
      const order = demo.createOrder({ serviceId: d.service.id, petId: d.pets[d.petIndex].id,
        addressId: d.addresses[d.addressIndex].id, date: d.date, time: slots[d.slotIndex] });
      wx.redirectTo({ url: '/pages/order-detail/index?id=' + order.id });
    } catch (error) { wx.showToast({ title: error.message, icon: 'none' }); }
  }
});
