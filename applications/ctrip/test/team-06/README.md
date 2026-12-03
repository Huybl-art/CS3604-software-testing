# Ctrip Team 06

- 组长 GitHub 用户名为 `Huybl-art`，见[课程分组表](../../../../README_cn.md#团队分配)。
- 组员为林子涵、张雨喧、戈宇晗。

## 测试用例（8 条）

| 用例 | 方法 | 需求 | 复现结果 |
| --- | --- | --- | --- |
| [black-box-01](black-box-01-invalid-departure-search.md) | 黑盒 | REQ-2.3 | 手输过去日期或 7 月 40 日都能提交搜索，并原样进入结果页和搜索历史。 |
| [black-box-02](black-box-02-duplicate-address.md) | 黑盒 | REQ-5.5 | 重复保存完全相同的邮寄地址，刷新后仍显示两条记录。 |
| [black-box-03](black-box-03-negative-round-trip-days.md) | 黑盒 | REQ-2.3 | 先选有效往返日期，再把去程改到返程之后，页面保留旧返程并显示负数天。 |
| [white-box-01](white-box-01-empty-route-fare.md) | 白盒 | REQ-2.8 / REQ-2.4 | 当天无匹配航班，日期栏仍显示最低价 ¥320。 |
| [white-box-02](white-box-02-paid-order-missing-voucher.md) | 白盒 | REQ-8.3 / REQ-3.9 | 新订单支付成功后未出现在待报销列表。 |
| [white-box-03](white-box-03-wrong-domestic-airport.md) | 白盒 | REQ-9.2 / REQ-9.3 | 点击重庆机场链接，打开了北京首都机场详情。 |
| [white-box-04](white-box-04-invalid-traveler-id.md) | 白盒 | REQ-5.3 / REQ-3.3 | 常用乘机人表单保存了无效证件号 123。 |
| [white-box-05](white-box-05-booking-search-preferences.md) | 白盒 | REQ-2.5 / REQ-2.12 | 从预订页返回航班结果后，舱位和儿童偏好丢失。 |

## 复现环境

- **手动复现。** 在 `applications/ctrip` 运行 `start.bat`，打开终端显示的地址。也可以在白盒工作台选择 Ctrip 并启动手动应用。需要登录或填写日期的用例会列出具体测试数据。 [课程启动说明](../../../../README.md#start-an-application)
- **自动化复跑。** 每份用例的「证据」部分都列出了依赖、脚本和从仓库根目录执行的命令。 [工作台安装说明](../../../../tools/whitebox-demo/DEPLOYMENT.md)

实际结果和截图来自课程版 Ctrip `cfacdb1` 的隔离实例。预期行为依据课程需求和参考场景，线上参考系统的对应交互尚未独立核验。
