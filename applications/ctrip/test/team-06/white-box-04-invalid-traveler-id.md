# white-box-04 常用乘机人表单保存了无效证件号 123

## 测试方法与设计依据

**白盒。** 保存常用乘机人时，后端先检查姓名是否为空，随后直接写入证件号。我们填一个新姓名，再填需求中的无效号码 **123**，看系统会不会照样保存。 [保存分支](../../backend/app.py#L410)

## 需求依据

- **REQ-5.3** 描述用有效证件号保存常用乘机人。 [需求原文](../../requirements/requirements.yaml#L2457)
- **REQ-3.3** 明确说明预订表单会把 **123** 判为无效证件号。 [需求原文](../../requirements/requirements.yaml#L1511)

## 与已有测试的区别

已有常用乘机人测试验证有效证件号和空姓名，预订测试单独验证无效证件号。本用例在常用乘机人表单同时输入有效姓名和无效证件号。 [REQ-5.3 基线](../baseline/REQ-5.3.spec.ts) · [REQ-3.3 基线](../baseline/REQ-3.3.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip。用课程测试账号 **ctrip_traveler_create@example.com** 和密码 **Travel1234** 登录，勾选 **Agree to terms**。 [账号数据](../baseline/fixtures/data.ts#L23) [启动方式](README.md#复现环境)

1. 打开 **My account → Personal center → Common information → Travelers**。
2. 点击 **Add traveler**，Full name 填尚未使用的 **Wang Wu invalid ID**，ID number 填 **123**。
3. 点击 **Save traveler**，查看表单与 **Traveler list**。

## 预期行为与实际行为

**预期。** 输入 **123** 后应留在表单里修改，列表里也不应新增乘机人。REQ-5.3 举的是有效证件号保存的例子，REQ-3.3 则在预订表单中明确把 **123** 判为无效。这个用例检查常用乘机人是否也会拒绝同一个号码。 [REQ-5.3](../../requirements/requirements.yaml#L2461) · [REQ-3.3](../../requirements/requirements.yaml#L1515)

**实际。** 保存后表单关闭，Traveler list 新增了刚才填写的姓名，并显示证件号 **123**。

## 证据

![Traveler list 中出现证件号为 123 的新记录](assets/white-box-04-invalid-traveler-id.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](white-box-04-invalid-traveler-id.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source backend/app.py --new-test test/team-06/white-box-04-invalid-traveler-id.spec.ts
```
