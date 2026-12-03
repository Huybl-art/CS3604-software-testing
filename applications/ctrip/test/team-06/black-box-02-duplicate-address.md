# black-box-02 重复保存同一邮寄地址后，列表显示两条记录

## 测试方法与设计依据

**黑盒。** 在同一个账号里新增两次地址，两次填完全一样的收件人、城市、区、街道和手机号。刷新后数一下这条地址出现了几次。

## 需求依据

**REQ-5.5** 要求刷新后仍能看到已保存的地址，并规定同一个业务身份在 **Address list** 只显示一条记录。**REQ-5** 用收件人作为地址列表的记录标识。 [REQ-5.5](../../requirements/requirements.yaml#L2543) · [REQ-5](../../requirements/requirements.yaml#L2338)

## 与已有测试的区别

已有用例保存一次并检查刷新后的记录。本用例在第一次保存完成后重新打开表单，提交完全相同的五项数据，再刷新核对数量。 [REQ-5.5 基线](../baseline/REQ-5.5.spec.ts)

## 前置条件与复现步骤

启动课程版 Ctrip。用课程测试账号 **ctrip_address_create@example.com** 和密码 **Travel1234** 登录，勾选 **Agree to terms**。 [账号数据](../baseline/fixtures/data.ts#L36) [启动方式](README.md#复现环境)

1. 打开 **My account → Personal center → Common information → Addresses**。
2. 点击 **Add address**。Recipient 填 **Same mailing address**，City 填 **Shanghai**，District 填 **Pudong New Area**，Street address 填 **No. 100 Century Avenue**，Mobile number 填 **13800000027**。如已用这个收件人做过测试，换一个尚未使用的名字。
3. 点击 **Save address**，确认当前只出现一条对应记录。重新点击 **Add address**，用完全相同的五项数据再次保存。
4. 刷新页面，数一下该收件人对应的地址记录。

## 预期行为与实际行为

**预期。** 刷新后只能看到一条对应记录。按照 REQ-5.5 的单条记录规则，这里把同一账号里五项都相同的地址视为同一条地址。 [REQ-5.5 的记录规则](../../requirements/requirements.yaml#L2549)

**实际。** 刷新后仍显示两条内容相同的地址记录。

## 证据

![刷新后地址列表仍有两条相同记录](assets/black-box-02-duplicate-address.png)

自动化复跑需要 Node.js、带 SQLite 的 Python、白盒工作台和 Playwright Chromium。安装后，在仓库根目录运行以下命令。 [依赖配置](../../../../tools/whitebox-demo/DEPLOYMENT.md) · [Playwright 脚本](black-box-02-duplicate-address.spec.ts)

```powershell
node tools/whitebox-demo/cli.mjs run --app ctrip --source backend/app.py --test test/baseline/REQ-5.5.spec.ts --new-test test/team-06/black-box-02-duplicate-address.spec.ts
```
