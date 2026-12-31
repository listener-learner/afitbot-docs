---
title: "连接与数据同步"
---

控制屏与智能训练屏通过蓝牙连接。若双屏无法连接，请检查蓝牙配对状态。若语音推荐课程、课程加载或记录同步异常，请检查网络连接和登录账号。智能训练屏可通过 Wi-Fi 或网线接入网络。

## 控制屏无法连接 {/* #pair */}

1. **蓝牙列表未显示设备**：待控制屏显示「设备已就绪」后，确认其未连接其他智能训练屏。在控制屏「设置 → 关于本机」中查看本机蓝牙名称。
2. **附近有多台 Smith**：点击智能训练屏右上角的「连接器械」，选择与本机蓝牙名称完全一致的设备。
3. **验证码已过期**：重新发起连接，在智能训练屏上输入控制屏新显示的 6 位验证码。
4. **多次配对失败**：在控制屏「设置 → 蓝牙连接」中选择「忘记当前设备」，同时在智能训练屏上删除该设备的配对记录，再重新配对。「清除全部设备」会删除所有配对记录。

<figure className="af-app-shot af-smith-shot af-smith-plate af-smith-vision af-smith-detail">

![智能训练屏上的「扫描并连接设备」按钮。](/img/afitbot/smith/guide/vision-scan-zh.webp)

<figcaption><strong>1. 在智能训练屏上选择器械。</strong>点击「扫描并连接设备」，选择与控制屏上蓝牙名称一致的器械。</figcaption>
</figure>

<div className="af-app-steps af-smith-pair">
<figure className="af-app-shot af-smith-shot af-smith-plate af-smith-control">

![控制屏的蓝牙配对弹窗显示 6 位示例验证码和有效时间。](/img/afitbot/smith/guide/panel-pin-zh.webp)

<figcaption><strong>2. 在控制屏上查看验证码。</strong>以本次显示的 6 位验证码为准，图中号码仅为示例。</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-plate af-smith-vision">

![智能训练屏的英文蓝牙配对弹窗，包含验证码输入框、数字键盘和配对按钮。](/img/afitbot/smith/guide/vision-pairing-pin-en.webp)

<figcaption><strong>3. 在智能训练屏上输入验证码。</strong>在「Enter the Bluetooth PIN」框中输入这 6 位数字，再点击「Pair」（配对）。图示为英文界面。</figcaption>
</figure>
</div>

**已连接但控制屏无法调重**：显示「Android 已连接」时，请在智能训练屏上调节重量。如需恢复控制屏独立操作，请在智能训练屏上断开蓝牙连接。

**智能训练屏无法联网**：点击屏幕右上角的「设置」，查看 Wi-Fi 连接状态。使用有线网络时，请检查网线是否已插牢。

**控制屏未搜索到 Wi-Fi**：确认路由器已开启 2.4 GHz 网络，进入控制屏「设置 → 无线网络 → 连接网络」，点击右上角的刷新按钮。若密码已变更，请先选择「忘记网络」，再重新连接。

<div className="af-app-steps af-smith-pair af-frame-6x5">
<figure className="af-app-shot af-smith-shot af-smith-control">

![蓝牙配对。忘记当前设备后，再次连接时需要新的验证码。](/img/afitbot/smith/ui/control-forget-device-zh.webp)

<figcaption><strong>蓝牙配对。</strong>忘记当前设备后，再次连接时需要新的验证码。</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-control af-focus-0">

![无线网络。点击右上角的刷新图标，重新搜索可用网络。](/img/afitbot/smith/ui/control-wifi-list-zh.webp)

<figcaption><strong>无线网络。</strong>点击右上角的刷新图标，重新搜索可用网络。</figcaption>
</figure>
</div>

## 记录不同步 {/* #sync */}

请确认手机 App 与智能训练屏使用同一账号，检查当前昵称、训练日期和网络连接后刷新记录。排查期间请保留本机数据。

- **控制屏游客训练**：如仍停留在训练结果页面，可点击「登录保存数据」。
- **控制屏个人计划**：单次训练时长超过 3 分钟后，系统才会保存课程汇总记录。
- **未显示训练结果页面**：选择「退出训练」会直接返回首页。如需查看训练结果，请先暂停，点击红色方块，再确认「结束训练」。

<div className="af-app-steps af-smith-pair af-frame-5x4">
<figure className="af-app-shot af-smith-shot af-smith-control af-focus-100">

![控制屏：游客训练结束后，在结果页点击「登录保存数据」。](/img/afitbot/smith/ui/control-save-session-zh.webp)

<figcaption><strong>控制屏。</strong>游客训练结束后，在结果页点击「登录保存数据」。</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-app af-focus-0">

![AFitBot App：登录同一账号，在训练记录中按日期查看已保存的课程。](/img/afitbot/smith/ui/app-history-zh.webp)

<figcaption><strong>App。</strong>登录同一账号，在训练记录中按日期查看已保存的课程。</figcaption>
</figure>
</div>

如记录仍未显示，请在控制屏的「设置 → 关于本机」中查看「设备型号」和「系统版本」。请将这两项信息连同训练时间、课程名称和登录方式[提交给技术支持](/docs/support/contact)。
