# white-box-02 新订单支付成功后未出现在待报销列表

## 测试方法与设计依据

**白盒。** `orders.pay` 会标记订单已付款，但新订单的 `voucher_status` 仍为 `None`。`vouchers.list` 遇到这个值会直接跳过。我们用同一个账号新买一张 JD5162 的机票，并在和预置订单相同的业务日付款，看两张订单能否都在 **Pending** 找到。 [支付分支](../../backend/app.py#L536) · [待报销过滤](../../backend/app.py#L638)

## 需求依据

- **REQ-3.9** 规定通过模拟 Alipay 支付该笔 JD5162 订单，并显示 Payment successful。 [需求原文](../../requirements/requirements.yaml#L1799)
- **REQ-8.3** 规定 Pending vouchers 展示符合条件、已支付且尚未申请报销的订单。 [需求原文](../../requirements/requirements.yaml#L3858)

## 与已有测试的区别

原有测试分别检查支付是否成功，以及预置订单能否在 **Pending** 找到。这个用例从下单开始走一遍，支付后拿新单号去列表里找。 [REQ-3.9 基线](../baseline/REQ-3.9.spec.ts) · [REQ-8.3 基线](../baseline/REQ-8.3.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip。业务时间为 2026-07-19 08:00（Asia/Shanghai）。用课程测试账号 **ctrip_voucher_pending@example.com** 和密码 **Travel1234** 登录，勾选 **Agree to terms**。 [账号数据](../baseline/fixtures/data.ts#L127) [启动方式](README.md#复现环境)

1. 搜索 **Chengdu → Guangzhou**，出发日期选 **2026-07-21**。在 **JD5162** 点击 **Show fares**，在 **Economy fare** 点 **Book**。
2. Full name 填 **Wang Wu**，ID number 填课程样例 **110101199001011237**，Contact mobile 填 **13800000014**。勾选 **Agree to booking terms**，点击 **Submit order**。
3. 在收银台记下新单号，选 **Alipay**，点 **Pay now** 并确认显示 **Payment successful**。
4. 从 **More services → Reimbursement vouchers** 进入，点击 **Pending**。查看预置单号 **CTRIP20260721005** 和新单号。

## 预期行为与实际行为

**预期。** 新订单已付清且还没申请报销，应该和预置订单一起出现在 **Pending**。REQ-8.3 用订单 CTRIP20260721005 作为示例。两张订单都属于同一个账号，都是 7 月 21 日的 JD5162，并在业务日 7 月 19 日付清。 [REQ-8.3](../../requirements/requirements.yaml#L3862) · [预置订单](../baseline/fixtures/data.ts#L603)

**实际。** Pending 显示预置单 **CTRIP20260721005**，列表里找不到刚支付成功的新单号。

## 证据

**支付成功。** 本次模拟支付完成后，收银台显示新单号 **CTRIP20260719102**。

![支付成功页显示新订单 CTRIP20260719102](assets/white-box-02-payment-success.png)

**待报销列表。** 同一次复现中，Pending 只显示预置单 **CTRIP20260721005**，新单号未出现。

![待报销列表只显示预置单 CTRIP20260721005](assets/white-box-02-pending-vouchers-after-payment.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](white-box-02-paid-order-missing-voucher.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source backend/app.py --new-test test/team-06/white-box-02-paid-order-missing-voucher.spec.ts
```
