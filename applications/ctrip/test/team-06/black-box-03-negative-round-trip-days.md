# black-box-03 修改出发日后，往返行程显示 −1 天

## 测试方法与设计依据

**黑盒状态转换测试。** 先选一趟正常的往返行程，7 月 21 日出发，7 月 25 日回来。再把出发日改为 7 月 26 日，看页面怎么处理原来的返程。

## 需求依据

**REQ-2.3** 要求 7 月 21 日出发、7 月 25 日返程时显示四天，并禁用早于出发日的返程选项。 [需求原文](../../requirements/requirements.yaml#L824)

## 与已有测试的区别

已有测试验证首次选择去程、返程，以及选定去程后禁用更早的返程。本用例先选好两个有效日期，再单独改动去程。 [REQ-2.3 基线](../baseline/REQ-2.3.spec.ts) · [REQ-2.1 基线](../baseline/REQ-2.1.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip，保持退出登录。业务时间为 2026-07-19 08:00（Asia/Shanghai）。 [启动方式](README.md#复现环境)

1. 在首页打开 **Departure date**，选 **2026-07-21**。
2. 点击 **Add return**，选 **2026-07-25**。确认 **Round trip** 已选中，界面显示 **4 days**。
3. 再打开 **Departure date**，把出发日改为 **2026-07-26**。
4. 查看返程日期和行程天数。

## 预期行为与实际行为

**预期。** 出发日改到 7 月 26 日后，原先的 7 月 25 日返程就早于出发日了。页面应处理这个无效的返程，例如清空或提示重选，避免显示负数天。这个测试把 REQ-2.3 对返程日期的限制用在改完去程之后。 [需求原文](../../requirements/requirements.yaml#L828) · [正常往返日期示例](../../requirements/reference/date_selection_2.png)

**实际。** 出发日变成 7 月 26 日，返程仍是 7 月 25 日，界面显示 **-1 days**。

## 证据

![返程早于出发日时，页面显示 -1 days](assets/black-box-03-negative-round-trip-days.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](black-box-03-negative-round-trip-days.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source frontend/pages-core.js --source frontend/ui.js --test test/baseline/REQ-2.3.spec.ts --new-test test/team-06/black-box-03-negative-round-trip-days.spec.ts
```
