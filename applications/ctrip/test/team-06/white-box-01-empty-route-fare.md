# white-box-01 当前航线没有航班，日期栏仍显示 ¥320

## 测试方法与设计依据

**白盒。** `renderDateBar` 只按日期从 `CALENDAR_FARES` 取价。航班列表还会检查出发地和目的地。于是我们选一条没有航班的路线 **Beihai → Mars City**，再点票价表里有 ¥320 的 **7 月 22 日**，看日期栏会不会照样显示这笔票价。 [日期取价](../../frontend/pages-flights.js#L84) · [航班筛选](../../frontend/pages-flights.js#L186)

## 需求依据

- **REQ-2.4** 给出 Beihai → Mars City 搜索的空结果。 [需求原文](../../requirements/requirements.yaml#L893)
- **REQ-2.8** 要求日期栏展示附近日期的最低票价，并在切换日期时更新出发日期和航班列表。 [需求原文](../../requirements/requirements.yaml#L1081)

## 与已有测试的区别

原有测试分别检查成都到广州的 7 月 22 日票价和北海到 Mars City 的空列表。本用例在空航线上切换到 7 月 22 日，同时检查票价与航班列表。 [REQ-2.8 基线](../baseline/REQ-2.8.spec.ts) · [REQ-2.4 基线](../baseline/REQ-2.4.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip，保持退出登录。业务时间为 2026-07-19 08:00（Asia/Shanghai）。 [启动方式](README.md#复现环境)

1. 在首页搜索 **Beihai → Mars City**，出发日期选 **2026-07-23**。
2. 确认结果页显示 **No flights found**，然后在 **Date bar** 点 **2026-07-22**。
3. 确认出发日期已切换，核对 7 月 22 日的航班列表和日期栏价格。

## 预期行为与实际行为

**预期。** 日期栏里的最低价应该对应当前航线。7 月 22 日这条航线没有匹配航班，日期栏也就没有当天的最低价可显示。这个判断来自 REQ-2.8 的最低价说明和 REQ-2.4 的航班匹配规则。 [REQ-2.8](../../requirements/requirements.yaml#L1085) · [REQ-2.4](../../requirements/requirements.yaml#L897)

**实际。** 航班列表仍显示 **No flights found**，日期栏却在 **2026-07-22** 下显示 **¥320**。

## 证据

![空航班列表与 7 月 22 日的 ¥320 同时出现](assets/white-box-01-empty-route-fare.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](white-box-01-empty-route-fare.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source frontend/pages-flights.js --new-test test/team-06/white-box-01-empty-route-fare.spec.ts
```
