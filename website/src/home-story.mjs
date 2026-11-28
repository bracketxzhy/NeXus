export const homeStory = {
  en: {
    source: 'Where the data comes from',
    sections: [
      ['Weather', 'Check the forecast before you plan the day.', 'See current conditions, the day’s high and low, and a seven-day outlook. The chart separates daily highs from lows so you can compare days at a glance.', 'Forecasts come from Open-Meteo. If you enable device location, NeXus uses a rounded position to request the forecast and look up a place name.', 'weather'],
      ['Schedule', 'See what’s already on the calendar.', 'The card brings today’s events and scheduled time together. The agenda underneath shows the order of commitments; open Calendar to see how they fit into the rest of the week.', 'The agenda uses the workspace time zone and combines local calendar entries, synced events, and approved task blocks.', 'schedule'],
      ['Tasks', 'Know what’s due and what’s left.', 'See the remaining workload, estimated time, and upcoming deadlines. Mark a task complete from Home, or open Tasks to review its details.', 'The card summarizes open workspace tasks using their saved deadlines and estimates. Updating a task changes the information Home has to show.', 'tasks'],
      ['News and conflicts', 'Separate useful updates from things that need action.', 'News links back to the original Inbox message. Scheduling conflicts appear separately when the day’s calendar contains overlapping commitments.', 'News uses recently classified messages from connected sources that don’t require action. Conflicts are calculated from calendar intervals, not from those messages.', 'inbox'],
    ],
    inboxCaption: 'Inbox: the source of Home’s message updates',
  },
  'zh-CN': {
    source: '数据从哪里来',
    sections: [
      ['天气', '安排一天之前，先看天气。', '查看当前天气、当日最高和最低温，以及未来七天预报。高温和低温分开显示，方便比较每天的变化。', '预报来自 Open-Meteo。启用设备定位后，NeXus 使用经过取整的位置查询天气和地名。', 'weather'],
      ['日程', '先看看今天已经排了什么。', '卡片汇总今天的日程和已安排的时间，下方按顺序列出具体事项。打开日历，就能看到它们在整周安排中的位置。', '日程按工作空间时区展示，汇总本地日程、同步的事件和已确认的任务时间块。', 'schedule'],
      ['任务', '看清还有多少工作、哪些快到期。', '查看剩余工作量、预计耗时和即将到期的事项。可以直接在首页标记完成，也可以打开任务查看详情。', '卡片根据工作空间中未完成任务的截止时间和耗时估算生成。任务更新后，首页会反映新的记录。', 'tasks'],
      ['动态与冲突', '把值得关注的消息和需要处理的冲突分开。', '动态可点回收件箱原文。如果当天安排出现时间重叠，冲突会单独显示。', '动态来自已连接来源中近期完成分类、无需采取行动的消息；冲突则根据日历事件的时间区间计算。', 'inbox'],
    ],
    inboxCaption: '收件箱：首页消息动态的来源',
  },
};
