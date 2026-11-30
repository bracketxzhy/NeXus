export const homeStory = {
  en: {
    source: 'Where the data comes from',
    sections: [
      ['Weather', 'Check the forecast before you plan the day.', 'See current conditions, the day’s high and low, and a seven-day outlook. The chart separates daily highs from lows so you can compare days at a glance.', 'Forecasts come from Open-Meteo. If you enable device location, NeXus uses a rounded position to request the forecast and look up a place name.', 'weather'],
      ['Schedule', 'See what’s already on the calendar.', 'The card brings today’s events and scheduled time together. The agenda underneath shows the order of commitments; open Calendar to see how they fit into the rest of the week.', 'The agenda uses the workspace time zone and combines local calendar entries, synced events, and approved task blocks.', 'schedule'],
      ['Tasks', 'Know what’s due and what’s left.', 'See the remaining workload, estimated time, and upcoming deadlines. Mark a task complete from Home, or open Tasks to review its details.', 'The card summarizes open workspace tasks using their saved deadlines and estimates. Updating a task changes the information Home has to show.', 'tasks'],
      ['News and conflicts', 'Separate useful updates from things that need action.', 'NeXus recommends updates from your messages that are worth reading when you have a spare moment. They aren’t urgent and don’t need a response. Calendar overlaps appear separately.', 'AI selects relevant updates from recent messages across connected sources and summarizes them for Home. Conflicts are calculated separately from calendar events.', 'inbox'],
    ],
    inboxCaption: 'Connected messages feed Home’s recommended updates',
  },
  'zh-CN': {
    source: '数据从哪里来',
    sections: [
      ['天气', '安排一天之前，先看天气。', '查看当前天气、当日最高和最低温，以及未来七天预报。高温和低温分开显示，方便比较每天的变化。', '预报来自 Open-Meteo。启用设备定位后，NeXus 使用经过取整的位置查询天气和地名。', 'weather'],
      ['日程', '先看看今天已经排了什么。', '卡片汇总今天的日程和已安排的时间，下方按顺序列出具体事项。打开日历，就能看到它们在整周安排中的位置。', '日程按工作空间时区展示，汇总本地日程、同步的事件和已确认的任务时间块。', 'schedule'],
      ['任务', '看清还有多少工作、哪些快到期。', '查看剩余工作量、预计耗时和即将到期的事项。可以直接在首页标记完成，也可以打开任务查看详情。', '卡片根据工作空间中未完成任务的截止时间和耗时估算生成。任务更新后，首页会反映新的记录。', 'tasks'],
      ['动态与冲突', '把值得关注的消息和需要处理的冲突分开。', 'NeXus 会从消息中推荐不紧急、无需处理，却值得空闲时了解的动态。当天的日程冲突会单独显示。', 'AI 从已连接来源的近期消息中筛选并概括相关动态，推荐到主页。日程冲突则根据日历事件的时间重叠单独计算。', 'inbox'],
    ],
    inboxCaption: '已连接的消息为主页提供推荐动态',
  },
};
