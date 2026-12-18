const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const mini = path.join(root, 'miniprogram');
const config = JSON.parse(fs.readFileSync(path.join(mini, 'app.json'), 'utf8'));
for (const page of config.pages) {
  for (const ext of ['.js', '.json', '.wxml', '.wxss']) {
    assert.ok(fs.existsSync(path.join(mini, page + ext)), page + ext);
  }
  JSON.parse(fs.readFileSync(path.join(mini, page + '.json'), 'utf8'));
}
for (const tab of config.tabBar.list) {
  assert.ok(config.pages.includes(tab.pagePath));
  for (const icon of [tab.iconPath, tab.selectedIconPath]) assert.ok(fs.existsSync(path.join(mini, icon)), icon);
}
const storage = {};
global.wx = {
  getStorageSync: key => storage[key] ? JSON.parse(storage[key]) : undefined,
  setStorageSync: (key, value) => { storage[key] = JSON.stringify(value); }
};
const demo = require('../miniprogram/services/demo');
const initial = demo.read();
assert.equal(initial.pets.length, 1);
const order = demo.createOrder({ serviceId: 'dog', petId: initial.pets[0].id,
  addressId: initial.addresses[0].id, date: demo.dateOffset(2), time: '10:00–11:00' });
assert.equal(order.status, '待派单');
demo.updateOrder(order.id, '待服务');
demo.updateOrder(order.id, '服务中');
assert.throws(() => demo.updateOrder(order.id, '已完成', ''));
demo.updateOrder(order.id, '已完成', '演示服务记录');
assert.equal(demo.read().orders[0].record, '演示服务记录');
assert.throws(() => demo.updateOrder(order.id, '待服务'));
console.log(`通过：${config.pages.length} 个页面、导航资源及演示订单流程`);
