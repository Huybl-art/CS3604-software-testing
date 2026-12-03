# black-box-01 手输无效出发日期仍能提交航班搜索

## 测试方法与设计依据

**黑盒。** 在首页同一个 **Departure date** 输入框里填两个日期。7 月 18 日比课程设定的当天早一天，7 月 40 日在日历上不存在。

## 需求依据

**REQ-2.3** 要求选择有效的行程日期，并明确规定 2026-07-18 早于基准日 7 月 19 日，所以该日期在出发日历中必须禁用。 [需求原文](../../requirements/requirements.yaml#L824)

## 与已有测试的区别

已有测试通过日期弹窗检验 7 月 18 日是否被禁用。本用例直接在文本框输入并搜索，覆盖早于基准日和日历中不存在的日期。 [REQ-2.3 基线](../baseline/REQ-2.3.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip，保持退出登录。业务时间为 2026-07-19 08:00（Asia/Shanghai）。 [启动方式](README.md#复现环境)

1. 在首页填写 Origin 为 **Chengdu**、Destination 为 **Guangzhou**。
2. 打开 **Departure date** 弹窗，确认 **2026-07-18** 已禁用，然后关闭弹窗。
3. 点进 **Departure date** 输入框，选中原来的日期，改填 **2026-07-40**。点击 **Search flights**，看结果页接受了哪个日期。
4. 回到首页，用同一航线输入 **2026-07-18**，重复搜索。

## 预期行为与实际行为

**预期。** 搜索应拦截这两个日期。REQ-2.3 明确要求日历禁用 7 月 18 日，我们用手输来检查同一个限制。7 月 40 日用来检查字段是否接受一个不存在的日期。 [REQ-2.3](../../requirements/requirements.yaml#L828)

**实际。** 两个日期都能提交，结果页原样显示手输值，航班列表显示 **No flights found**。回到首页，还能从 **Search history** 再打开这两条搜索。在结果页手输后点 **Update results** 也能提交。低价月历也能点选 7 月 18 日。

## 证据

**过去日期 2026-07-18。** 搜索结果保留了早于课程基准日的出发日期。

![结果页将 2026-07-18 显示为出发日期](assets/black-box-01-past-departure.png)

**不存在的日期 2026-07-40。** 搜索结果接受了 7 月 40 日。

![结果页将 2026-07-40 显示为出发日期](assets/black-box-01-invalid-departure-search.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](black-box-01-invalid-departure-search.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source frontend/pages-core.js --test test/baseline/REQ-2.3.spec.ts --new-test test/team-06/black-box-01-invalid-departure-search.spec.ts
```
