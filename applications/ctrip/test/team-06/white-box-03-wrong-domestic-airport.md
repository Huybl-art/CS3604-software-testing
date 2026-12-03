# white-box-03 点击重庆机场链接后打开北京首都机场

## 测试方法与设计依据

**白盒。** 机场目录用每个城市的标识生成详情链接。字母 C 下面的 **Chongqing** 被配成了 `beijing`。因此选这个链接，点开后看详情页标题写的是哪个机场。 [城市映射](../../frontend/pages-services.js#L312) · [链接生成](../../frontend/pages-services.js#L376)

## 需求依据

- **REQ-9.2** 规定国内机场目录 C 下有 Chongqing 链接。 [需求原文](../../requirements/requirements.yaml#L4024)
- **REQ-9.3** 规定机场详情的概览结构，以北京首都机场为验收示例。 [需求原文](../../requirements/requirements.yaml#L4076)

## 与已有测试的区别

已有测试检查 C 下面有没有重庆链接，也从热门机场里点过北京。这个用例直接点 C 下面的 **Chongqing**，看它打开了哪个机场。 [REQ-9.2 基线](../baseline/REQ-9.2.spec.ts) · [REQ-9.3 基线](../baseline/REQ-9.3.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip，保持退出登录。 [启动方式](README.md#复现环境)

1. 从首页进入 **Flights → More services → Airport guide**。
2. 在 **Domestic airports** 中选字母 **C**，点击 **Chongqing**。
3. 查看详情页的主标题。

## 预期行为与实际行为

**预期。** 点击 **Chongqing** 后，应看到重庆的机场详情。REQ-9.2 给出了重庆入口，REQ-9.3 用北京示范了详情页如何显示当前机场。 [REQ-9.2](../../requirements/requirements.yaml#L4028) · [REQ-9.3](../../requirements/requirements.yaml#L4080)

**实际。** 页面进入 Airport overview，主标题显示 **Beijing Capital Airport**。

## 证据

**点击前。** 国内机场目录选中 C 后，页面显示 Chongqing 链接。

![国内机场目录 C 下显示 Chongqing 链接](assets/white-box-03-chongqing-directory-link.png)

**点击后。** 详情页主标题显示 Beijing Capital Airport。

![点击 Chongqing 后显示 Beijing Capital Airport](assets/white-box-03-wrong-domestic-airport.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](white-box-03-wrong-domestic-airport.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source frontend/pages-services.js --new-test test/team-06/white-box-03-wrong-domestic-airport.spec.ts
```
