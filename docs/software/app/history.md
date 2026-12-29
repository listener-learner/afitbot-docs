---
title: "App · 训练记录"
sidebar_label: "训练记录"
---

刚练完一节课？在首页「上次训练」点带箭头的课程名，就能打开最近一次训练结果。这里只显示近 7 天内的最后一次训练。要找其他记录，按下面的步骤操作。

## 按月份或日期查找 {/* #by-date */}

以 12 月 25 日早上 8 点的「下肢力量入门」为例。

<div className="af-app-steps">
<figure className="af-app-shot">

![「我的」页面中，健康数据卡片下方是训练记录](/img/afitbot/app/records-entry-zh.webp)

<figcaption><strong>1. 打开完整记录。</strong>点底部「我的」，在「健康数据」下方点「训练记录」。</figcaption>
</figure>
<figure className="af-app-shot">

![12 月训练记录中有 25 日 08:00 至 08:30 的下肢力量入门](/img/afitbot/app/record-list-zh.webp)

<figcaption><strong>2. 对照开课时间。</strong>默认显示本月。找到 25 日 08:00 的记录，点课名所在的卡片。同一天练了两次时，用开始时间区分。</figcaption>
</figure>
</div>

<figure className="af-app-shot">

![选择月份弹窗中间行选中 2026 年 12 月，右下角是确认按钮](/img/afitbot/app/month-zh.webp)

<figcaption><strong>查其他月份。</strong>点列表顶部的年月，滑动两列选好年份和月份，点「确认」。也可以点「上一月」或「下一月」。</figcaption>
</figure>

下拉列表可刷新，滑到底部可加载更多。

也可以在首页「训练日历」点过去的日期。点已完成的课程会打开结果，点「未完成」的课程会打开课程详情。通过「查看更多课程记录」进入时只显示当天的记录。要切换月份，请从「我的」→「训练记录」重新进入。

## 读懂一节课的结果 {/* #results */}

<div className="af-app-steps">
<figure className="af-app-shot">

![下肢力量入门的训练结果页显示消耗 190 千卡、时长 30 分钟](/img/afitbot/app/summary-zh.webp)

<figcaption><strong>1. 核对这一节课。</strong>先看标题和开始时间。示例从 08:00 练到 08:30，时长 30 分钟，消耗 190 千卡。</figcaption>
</figure>
<figure className="af-app-shot">

![史密斯深蹲第 2 组显示 8 / 10 次和 15 / 20 kg，第 3 组已跳过](/img/afitbot/app/results-zh.webp)

<figcaption><strong>2. 往下找「动作完成明细」。</strong>每组斜线左侧是实际值，右侧是计划值。动作超过 3 个时，点「查看全部动作明细」。</figcaption>
</figure>
</div>

以框内的第 2 组为例，两行数字要分开读。

- 「8 / 10 次」表示计划做 10 次，实际完成 8 次。计时动作按秒显示。
- 「15 / 20 kg」表示这组实际使用 15 kg，计划配重为 20 kg。
- 组次标记为「已跳过」时，该组不计入[力量训练容量](/docs/software/app/analysis#strength)。某一栏显示「--」表示缺少有效数据。

如果本次记录有心率数据，还能看到平均心率和最高心率。根据本次记录和授权情况，还可能显示 AI 训练建议、肌群状态、动作复盘和训练感受。

## 训练屏有记录，手机上找不到 {/* #missing */}

1. 先确认训练已结束。仅加入日程的课程不会产生训练结果。
2. 核对两端账号、网络和手机显示的训练日期。如果刚切换时区或在午夜前后训练，也查一下相邻日期。
3. 在「训练记录」下拉刷新。只有动作明细显示「加载失败，点击重试」时，直接点该提示即可。

若仍缺少记录，请保留两端数据，按[连接与数据同步](/docs/support/connection)排查，暂时不要清空缓存或卸载 App。
