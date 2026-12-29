---
title: "App · 设备管理"
sidebar_label: "设备管理"
---

用手机 App 扫码，可以在共用的智能训练屏上登录自己的账号。只扫描面前这台设备登录页上的二维码。

## 用手机登录训练屏

1. **手机上先核对账号。** [登录 AFitBot](/docs/software/app/login)，打开「我的」核对头像和昵称。
2. **在训练屏上调出二维码。** 点首页左上角的访客头像，在人脸登录窗口点「扫码登录」。如果还显示上一位使用者的昵称，请先让对方点头像进入「设置」，选择「退出登录」并确认，再[切换账号](/docs/software/vision/login)。

<div className="af-app-steps">
<figure className="af-app-shot">

![手机首页右上角的四角扫码图标](/img/afitbot/app/scan-zh.webp)

<figcaption><strong>3. 用手机扫码。</strong>点 AFitBot「首页」右上角的扫码图标，允许相机访问，让整个二维码入镜。这里仅支持现场拍摄。</figcaption>
</figure>
<figure className="af-app-shot">

![手机首页下方出现「授权登录成功」提示](/img/afitbot/app/scan-done-zh.webp)

<figcaption><strong>4. 检查两端。</strong>手机提示「授权登录成功」后，抬头核对训练屏上的昵称和当天安排，再开始训练。</figcaption>
</figure>
</div>

## 排课后在哪里开始训练 {/* #start */}

手机上的「加入日程」用来安排日期。到了训练当天，在智能训练屏上操作。

1. 在训练屏首页打开当天的课程。找不到时，打开「训练日历」，点「今天」，切到「日」视图，在「计划」里点课程卡片。
2. 在课程详情中选中第一个动作，完成[训练准备](/docs/software/vision/prepare)后点「开始训练」。如果按钮写着「从此开始训练」，说明选中了后面的动作，想从头练就先回到第一个动作。

训练结束后，在手机「我的」→[训练记录](/docs/software/app/history#by-date)核对结果。若只有训练屏显示记录，请先[检查账号和日期](/docs/software/app/history#missing)，无需反复扫码。

## 扫码后没有登录 {/* #scan-help */}

- 相机打不开或提示「扫码失败，请重试」时，检查手机系统中 AFitBot 的相机权限，重新打开扫码界面。
- 提示「未识别到二维码内容」时，让二维码完整入镜，避开反光，等画面对焦后重试。
- 如果打开了测评、计划或会员页面，回到训练屏的登录页，重新扫描登录二维码。
- 如果手机已提示成功，训练屏仍未变化，检查两端网络，记下两端提示和发生时间，按[连接与数据同步](/docs/support/connection)排查。

## 按器械找课程 {/* #equipment */}

<div className="af-app-steps">
<figure className="af-app-shot">

![课程页中 Mate 旁的多功能史密斯机入口](/img/afitbot/app/equipment-filter-zh.webp)

<figcaption><strong>1. 选择器械。</strong>点底部「课程」，在「课程」标签里找到器械一栏，点「Mate」或「多功能史密斯机」。</figcaption>
</figure>
<figure className="af-app-shot">

![全部课程页选中了多功能史密斯机，显示匹配的课程卡片](/img/afitbot/app/catalog-zh.webp)

<figcaption><strong>2. 选匹配的课。</strong>顶部深色标签表示当前器械。点下方课程，核对详情中的器械和时长。</figcaption>
</figure>
</div>

选好后可把这节课[加入日程](/docs/software/app/plan#schedule)。实际设备状态和负载请在[设备控制屏](/docs/smith/controls)上核对。
