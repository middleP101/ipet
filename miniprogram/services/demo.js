const catalog = require('../mock/catalog');
const KEY = 'ipet_demo_v1';

function dateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

function seed() {
  const pet = { id: 'pet-1', name: '团子', type: '猫咪', note: '喜欢安静，注意关好门' };
  const address = { id: 'addr-1', name: '演示地址', detail: '示例小区 1 栋（虚构）' };
  const service = catalog[0];
  return {
    pets: [pet], addresses: [address],
    orders: [{ id: 'IPET-DEMO-001', service: { ...service }, pet: { ...pet }, address: { ...address },
      date: dateOffset(1), time: '09:00–10:00', status: '待服务', record: '', createdAt: Date.now() }]
  };
}

function initialize() {
  if (!wx.getStorageSync(KEY)) wx.setStorageSync(KEY, seed());
}
function read() {
  initialize();
  return wx.getStorageSync(KEY);
}
function write(data) { wx.setStorageSync(KEY, data); }
function getService(id) { return catalog.find(item => item.id === id); }
function createOrder(input) {
  const data = read();
  const service = getService(input.serviceId);
  const pet = data.pets.find(item => item.id === input.petId);
  const address = data.addresses.find(item => item.id === input.addressId);
  if (!service || !pet || !address || !input.date || !input.time) throw new Error('请完善预约信息');
  const order = {
    id: 'IPET-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    service: { ...service }, pet: { ...pet }, address: { ...address },
    date: input.date, time: input.time, status: '待派单', record: '', createdAt: Date.now()
  };
  data.orders.unshift(order);
  write(data);
  return order;
}
function updateOrder(id, action, record) {
  const data = read();
  const order = data.orders.find(item => item.id === id);
  if (!order) throw new Error('订单不存在');
  const transitions = { '待派单': '待服务', '待服务': '服务中', '服务中': '已完成' };
  if (transitions[order.status] !== action) throw new Error('订单状态已变化');
  if (action === '已完成' && !record) throw new Error('请填写服务记录');
  order.status = action;
  if (record) order.record = record;
  write(data);
  return order;
}
function saveItem(collection, item) {
  const data = read();
  const index = data[collection].findIndex(entry => entry.id === item.id);
  if (index >= 0) data[collection][index] = item;
  else data[collection].push({ ...item, id: collection + '-' + Date.now() });
  write(data);
}
function money(cents) { return (cents / 100).toFixed(cents % 100 ? 2 : 0); }

module.exports = { catalog, dateOffset, initialize, read, getService, createOrder, updateOrder, saveItem, money };
