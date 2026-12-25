---
title: "App · 数据分析"
sidebar_label: "数据分析"
---

想看一节课里每组的次数和配重，请打开[训练记录](/docs/software/app/history#results)。想知道这周练了多久、这个月完成多少力量训练，请打开「运动数据」。

## 总览看近 7 天

<div className="af-app-steps">
<figure className="af-app-shot">

![「我的」顶部蓝色总运动卡片显示 780 千卡、115 分钟和 2400 千克](/img/afitbot/app/activity-zh.webp)

<figcaption><strong>1. 打开运动数据。</strong>点「我的」→「总运动」。也可以从首页点「近7天」统计栏进入。</figcaption>
</figure>
<figure className="af-app-shot">

![运动数据的总览页显示 12 月 19 日至 25 日的消耗曲线](/img/afitbot/app/overview-zh.webp)

<figcaption><strong>2. 先看起止日期。</strong>示例中的 780 千卡是 7 天合计。点曲线上的 25 日，可看到当天消耗 190 千卡。</figcaption>
</figure>
</div>

往下可查课程训练次数、运动时长、运动容量和总里程。总里程汇总步行、骑行和游泳距离。

## 课程看训练频率和时长 {/* #courses */}

在「运动数据」里点「课程」，选时间范围，再切换「次数」和「时长」。点图表中的某一天或某个时段，查看对应的训练次数、时长和消耗。

<figure className="af-app-shot">

![课程图表已选「日」和「时长」，25 日的柱子显示 30 分钟](/img/afitbot/app/trends-zh.webp)

<figcaption><strong>查某一天练了多久。</strong>选「日」→「时长」，点 12 月 25 日的柱子。图中当天练了 30 分钟。切到「次数」可以查练了几次。</figcaption>
</figure>

| 选项 | 统计范围 |
| --- | --- |
| 日 | 近 7 天 |
| 周 | 近 8 个完整周 |
| 月 | 近 12 个月 |
| 年 | 全部年份 |
| 总 | 历史累计 |

在「日」下看「课程明细」，可按开始时间、时长和消耗核对当天的课。切到其他时间范围，可查看按训练次数统计的「训练类型分布」。本周还没结束时，要查今天的训练，请选「日」。

## 力量看近 30 天的训练容量 {/* #strength */}

<div className="af-app-steps">
<figure className="af-app-shot">

![力量页显示近 30 天累计容量 3000 千克、今日 320 千克、日均 100 千克](/img/afitbot/app/strength-zh.webp)

<figcaption><strong>1. 区分三个数。</strong>点「力量」。大号数字是近 30 天累计容量，下面分别是今天的容量和 30 天的日均值。</figcaption>
</figure>
<figure className="af-app-shot">

![最近每日容量中，25 日为 320 千克，24 日为零，下方有查看更多](/img/afitbot/app/volumes-zh.webp)

<figcaption><strong>2. 按天核对。</strong>往下滑过「容量趋势」，在「最近每日容量」找日期。点「查看更多」展开更多天。</figcaption>
</figure>
</div>

只统计完成的训练组。以[训练结果中的深蹲](/docs/software/app/history#results)为例，第 1 组 20 kg × 10 次，第 2 组 15 kg × 8 次，跳过第 3 组，合计 **320 kg**。近 30 天累计 3,000 kg，日均就是 100 kg，休息日也算在这 30 天里。

想比较同一动作的两次表现，请分别打开两次训练的「动作完成明细」，核对组数、次数和重量。杠铃总重和绳索单边重量不能直接比较。

## 统计数字对不上时

「总览」统计近 7 天，「力量」统计近 30 天。要核对某一天，先选「课程」→「日」，再按开始时间对照[训练记录](/docs/software/app/history#by-date)。核对容量时，还要看哪些组标记为「已完成」。

页面显示「--」表示暂时缺少有效数值。加载失败时点「重新加载」。如果两处都找不到这节课，请按[训练记录缺失](/docs/software/app/history#missing)排查。
