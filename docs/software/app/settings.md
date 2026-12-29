---
title: "App · 消息与设置"
sidebar_label: "消息与设置"
---

训练提醒由手机日历发出，反馈回复在 App 的「我的反馈」里查看。两者的设置入口不同。

## 设置训练提醒 {/* #reminders */}

先设置提醒，再排课。日历开关在顶部的「注册信息」里，反馈和健康同步则从「设置」进入。

<div className="af-app-steps">
<figure className="af-app-shot">

![「我的」顶部头像和昵称所在的资料栏](/img/afitbot/app/account-entry-zh.webp)

<figcaption><strong>1. 进入注册信息。</strong>点底部「我的」，再点顶部头像或昵称所在的整行。</figcaption>
</figure>
<figure className="af-app-shot">

![注册信息页邮箱下方是灰色的「加入手机系统日历」开关](/img/afitbot/app/calendar-off-zh.webp)

<figcaption><strong>2. 打开日历开关。</strong>滑到邮箱下方，打开「加入手机系统日历」。开关为灰色时，提醒时间会隐藏。</figcaption>
</figure>
</div>

<div className="af-app-steps">
<figure className="af-app-shot">

![加入手机系统日历已开启，下方显示设置训练提醒时间 19:30](/img/afitbot/app/reminders-zh.webp)

<figcaption><strong>3. 打开时间选择器。</strong>开关变亮后，点下面新出现的「设置训练提醒时间」。</figcaption>
</figure>
<figure className="af-app-shot">

![时间选择器中选中 19 时 30 分钟，底部是确认按钮](/img/afitbot/app/reminder-time-zh.webp)

<figcaption><strong>4. 设好时间。</strong>上下滑动小时和分钟，让 19 和 30 停在中间，点「确认」。返回后核对显示为 19:30。</figcaption>
</figure>
</div>

现在把[课程或计划](/docs/software/app/plan)加入日程。手机询问日历访问权限时，按提示授权，再去手机日历核对日期、课名和提醒时间。

如果看到「日程已加入，手机日历同步未完成」，先在首页「训练日历」核对安排，避免重复添加。手机日历里没有对应事项时，检查 AFitBot 的日历权限。已有事项却没有提醒时，检查日历应用的通知权限和手机勿扰模式。

修改提醒时间或关闭开关只影响之后添加的日程。已经写入手机日历的事项，请在日历应用里单独修改或删除。

## 提交问题并查看回复 {/* #feedback */}

<div className="af-app-steps">
<figure className="af-app-shot">

![我的页面下方的齿轮图标和设置入口](/img/afitbot/app/settings-entry-zh.webp)

<figcaption><strong>1. 打开设置。</strong>点底部「我的」，往下滑到「设置」。</figcaption>
</figure>
<figure className="af-app-shot">

![设置列表中「清空缓存」下方的「反馈与建议」](/img/afitbot/app/settings-menu-zh.webp)

<figcaption><strong>2. 打开反馈。</strong>点「反馈与建议」。如果是在跟进之前的问题，进入后直接点右上角「我的反馈」。</figcaption>
</figure>
</div>

<div className="af-app-steps">
<figure className="af-app-shot">

![反馈类型选中了「问题反馈」，右上角是「我的反馈」](/img/afitbot/app/feedback-zh.webp)

<figcaption><strong>3. 选类型。</strong>遇到功能异常可选「问题反馈」。举例来说，已经排了课，手机日历却没出现提醒。</figcaption>
</figure>
<figure className="af-app-shot">

![填写日历提醒问题的内容框和「提交反馈」按钮](/img/afitbot/app/send-feedback-zh.webp)

<figcaption><strong>4. 说明问题并提交。</strong>写明时间、操作和看到的提示，填写 5 至 1,000 个字符，点「提交反馈」。</figcaption>
</figure>
</div>

可选填联系方式、添加最多 9 张图片或勾选「附带设备信息」。提交前请遮挡截图中的个人信息。

<figure className="af-app-shot">

![我的反馈示例中标有「已处理」，下方显示 AFitBot 回复](/img/afitbot/app/reply-zh.webp)

<figcaption><strong>5. 查看回复。</strong>提交后选「查看我的反馈」，或稍后从反馈页右上角进入。点对应记录查看处理进度和完整回复。</figcaption>
</figure>

## 同步今天的健康数据 {/* #health-sync */}

如果「我的」→「设置」中有「健康同步」，可手动同步当天的数据。此功能需要登录已完成注册的账号，支持 iPhone 上的 Apple 健康和 Android 14 及以上手机上的 Health Connect。

<div className="af-app-steps">
<figure className="af-app-shot">

![设置中的「健康同步」入口在多语言下方](/img/afitbot/app/health-menu-zh.webp)

<figcaption><strong>1. 找到同步入口。</strong>在「我的」核对当前账号，点「设置」→「健康同步」。</figcaption>
</figure>
<figure className="af-app-shot">

![同步今日数据按钮，下方是管理读取权限和隐私政策](/img/afitbot/app/sync-zh.webp)

<figcaption><strong>2. 主动同步。</strong>点「同步今日数据」，按提示选择允许读取的项目。只上传当天已授权且有记录的汇总数据。</figcaption>
</figure>
</div>

<figure className="af-app-shot">

![每日运动记录显示来自 Health Connect 的 3120 步、30 分钟和 2100 米](/img/afitbot/app/synced-zh.webp)

<figcaption><strong>3. 核对结果。</strong>在「每日运动记录」查看日期、来源和数值。图中记录来自 Health Connect，时间为 08:40。</figcaption>
</figure>

**有新运动数据时**，再点「同步今日数据」。**只想查看已同步的记录时**，点「刷新」。刷新不会重新读取手机健康数据。

看到「今日数据已是最新」时，无需重复同步。若提示「数据已提交，暂未查到新记录」，稍后点「刷新」确认。缺少某一项时，先确认 Apple 健康或 Health Connect 当天有记录，再[检查读取权限](/docs/software/app/privacy#permissions)。

如果提示服务器未能完成同步，稍后再试。若持续失败，可[提交反馈](#feedback)并注明手机系统、发生时间和错误提示，避免附上个人健康记录。

## 切换语言、查看版本和清理缓存

<div className="af-app-steps">
<figure className="af-app-shot">

![多语言弹窗中可选简体中文或 English，对勾表示当前语言](/img/afitbot/app/language-zh.webp)

<figcaption><strong>切换语言。</strong>打开「我的」→「设置」→「多语言」，点「简体中文」或「English」。</figcaption>
</figure>
<figure className="af-app-shot">

![设置页中「APP版本」一行的右侧显示 1.2.8](/img/afitbot/app/version-zh.webp)

<figcaption><strong>查看版本。</strong>返回「设置」，找到「APP版本」右侧的数字，按手机系统查找对应版本。</figcaption>
</figure>
</div>

可在[版本更新记录](/docs/resources/releases#app)中查看各版本的变化。

使用「清空缓存」前，请先确认需要保留的数据已经同步。清理会移除本地存储，之后可能需要重新登录或授权。
