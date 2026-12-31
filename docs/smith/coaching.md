---
title: "智能训练"
---

以背部训练为例，您可以在 AFitBot App 中安排课程，在智能训练屏上跟随示范完成动作，训练结束后再根据 AI 分析结果调整下次训练的重量。

## 使用 AI 训练屏

进入 [Vision](/docs/products/vision)，确认当前用户并检查[摄像头取景](/docs/software/vision/camera)。在控制屏上确认实际负载，不要把课程建议重量当成设备当前重量。

## 连接 AFitBot App

在手机上登录个人账号，按[设备连接指南](/docs/software/app/devices)选择对应设备。多人共用时，先核对训练屏和手机上的账号。

## 训练前

<strong>选课与日程。</strong> 在 AFitBot App 中向 AI 教练说明训练需求，例如「请推荐一节 20 分钟的绳索背部训练课」。从推荐结果中选择课程，即可将其加入个人日程。

{/* 图 15-1：从 AI 推荐课程到个人日程 */}

<div className="af-app-steps af-smith-pair af-frame-5x8">
<figure className="af-app-shot af-smith-shot af-smith-app af-focus-0">

![AFitBot App：AI 教练，在 App 中选择「课程推荐」，说明训练需求。](/img/afitbot/smith/ui/app-coach-zh.webp)

<figcaption><strong>AI 教练。</strong>在 App 中选择「课程推荐」，说明训练需求。</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-app af-focus-100">

![AFitBot App：课程详情，确认课程内容后，点击底部的「加入日程」。](/img/afitbot/smith/ui/app-course-detail-zh.webp)

<figcaption><strong>课程详情。</strong>确认课程内容后，点击底部的「加入日程」。</figcaption>
</figure>
</div>

<strong>专属训练计划。</strong> 如需安排每周训练，请在 App 的「AI 计划」中填写问卷。系统根据您的训练目标、训练经验和可用时间生成[个性化训练计划](/docs/smith/plan)。

开始前先核对当天的动作、组次和所需器械，再看示范。动作库包含 600+ 个动作内容，**不代表每个动作都支持实时识别**。

<div className="af-app-steps af-smith-pair af-frame-3x2">
<figure className="af-app-shot af-smith-shot af-smith-app af-focus-92">

![AFitBot App：App 首页，在「训练日历」中选中日期，查看当天的课程。](/img/afitbot/smith/ui/app-calendar-zh.webp)

<figcaption><strong>App 首页。</strong>在「训练日历」中选中日期，查看当天的课程。</figcaption>
</figure>
<figure className="af-app-shot af-smith-shot af-smith-vision af-focus-0">

![智能训练屏：在「今日安排」中查看当天的课程列表。](/img/afitbot/smith/ui/vision-today-zh.webp)

<figcaption><strong>智能训练屏。</strong>在「今日安排」中查看当天的课程列表。</figcaption>
</figure>
</div>

## 训练中

在智能训练屏的[系统设置](/docs/software/vision/settings)中打开「开启动作识别」后，AFitBot Vision 会为支持视觉计次的动作自动记录次数。如需只记录当前账号本人的动作，可再启用「人脸锁人」，训练前面向人脸摄像头确认本人。对于支持 AI 指导的动作，系统还会根据动作识别结果，通过语音和文字提示您调整动作。训练中可使用[AI 语音控制](/docs/smith/voice)调节重量、暂停或继续训练。

训练屏的两颗摄像头分别用于人脸识别和动作识别。计数变化不能代替动作质量判断；没有提示也不意味着动作没有问题。见[取景说明](/docs/software/vision/camera)和[计次与纠姿](/docs/software/vision/feedback)。

## 训练后

在[训练报告](/docs/smith/progress)中查看各组完成情况。对于支持评分的动作，报告还会显示 AI 动作评分。AI 根据完成次数和动作质量提出重量调整建议，您可以[一键应用到下一次训练](/docs/smith/next-plan)。

将报告中的动作、组数和次数与计划对照，找出差异出在哪一组，再结合实际负载和个人感受回顾。见[训练报告](/docs/software/vision/report)。

[查看完整训练案例：绳索划船](/docs/smith/workout)
