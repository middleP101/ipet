# ipet 微信小程序

这是宠物上门照护平台的原生微信小程序演示框架。使用 JS、WXML、WXSS 和 JSON，无需安装前端依赖。

## 打开项目

1. 启动 `C:\tools\webchat_developer\微信开发者工具.exe`。
2. 导入项目，选择 `C:\zoma\ipet`，即包含 `project.config.json` 的目录。
3. 项目配置暂用 `touristappid` 作为测试占位。若工具要求正式 AppID，请在项目设置中填写已注册的小程序 AppID。
4. 编译后从首页选择服务，进入预约并创建演示订单。

## 演示流程

- 在「我的」维护虚构宠物和地址。
- 在首页选择服务，填写预约信息，创建演示订单并查看订单详情。
- 在「我的 → 喂养师工作台」打开任务，依次接受任务、开始服务、勾选清单并填写记录。
- 返回订单详情可查看更新后的状态与记录。

数据保存在开发工具或设备的本地存储中。清除该小程序本地数据后会重新生成初始示例。请勿输入真实个人资料。

## 项目结构

- `miniprogram/pages/` 页面与交互
- `miniprogram/services/demo.js` 本地演示数据读写与订单流程
- `miniprogram/mock/catalog.js` 服务目录和示例价格
- `miniprogram/assets/` 本地插画与导航图标
- `tools/generate-art.py` 插画生成脚本，重新生成时需要 Python 和 Pillow
- `tests/check-project.js` 无依赖的项目结构与演示流程检查

运行本地检查需要 Node.js。

```powershell
node tests/check-project.js
```

## 当前范围

本项目仅提供本地演示。未接入真实微信登录、支付、后端、消息通知或 PC 管理后台。价格、地址、订单及服务记录均为示例。正式业务接入需另行完成平台配置、服务端和运营流程。
