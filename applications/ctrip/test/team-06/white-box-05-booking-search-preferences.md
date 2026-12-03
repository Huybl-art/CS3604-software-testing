# white-box-05 从预订页返回后，舱位和儿童偏好丢失

## 测试方法与设计依据

**白盒。** 从预订页点 **Flight results** 时，链接会带回航线和日期，但把舱位和儿童选项写死为 `cabin=Economy`、`children=0`。所以我们先选 **Business** 并勾选 **Traveling with children**，这样返回后就能看出两项有没有被重置。 [返回链接](../../frontend/pages-flights.js#L306)

## 需求依据

- **REQ-2.5** 要求搜索结果保留所选舱位和儿童偏好。 [需求原文](../../requirements/requirements.yaml#L961)
- **REQ-2.12** 提供通过 JD5162 的 Economy fare 进入预订页的路径，并规定保留所选航线、日期和票价。 [需求原文](../../requirements/requirements.yaml#L1267)

## 与已有测试的区别

已有测试检查首页选好的偏好能否带到搜索结果，以及能否从 JD5162 打开预订页。这个用例多走一步，从预订页点 **Flight results** 回去，再看原来的搜索条件。 [REQ-2.5 基线](../baseline/REQ-2.5.spec.ts) · [REQ-2.12 基线](../baseline/REQ-2.12.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip，保持退出登录。业务时间为 2026-07-19 08:00（Asia/Shanghai）。 [启动方式](README.md#复现环境)

1. 在首页搜索 **Chengdu → Guangzhou**，出发日选 **2026-07-21**。Cabin class 选 **Business**，勾选 **Traveling with children**。
2. 确认结果页显示 **Business** 和 **Children included**。找到 **JD5162**，点击 **Show fares**，在 **Economy fare** 中点 **Book**。
3. 在 **Book flight** 页点击顶部的 **Flight results** 链接。核对返回后的航线、日期、Cabin class 和儿童标记。

## 预期行为与实际行为

**预期。** 回到同一航线、同一天的搜索结果后，仍应看到 **Business** 和 **Children included**。REQ-2.5 要求保留搜索时的选择，这里检查点返回链接时是否也能保留。 [REQ-2.5](../../requirements/requirements.yaml#L965)

**实际。** 航线和出发日期正确，Cabin class 变为 **Economy**，**Children included** 消失。

## 证据

**进入预订页前。** 搜索结果显示 Business 和 Children included。

![进入预订页前显示 Business 和 Children included](assets/white-box-05-search-preferences-before-booking.png)

**从预订页返回后。** 同一航线和日期显示 Economy，Children included 消失。

![返回结果页后显示 Economy，儿童标记消失](assets/white-box-05-booking-search-preferences.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](white-box-05-booking-search-preferences.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source frontend/pages-flights.js --new-test test/team-06/white-box-05-booking-search-preferences.spec.ts
```
