export const modules = ['home', 'inbox', 'calendar', 'tasks', 'knowledge'];
export const slug = (key) => key === 'knowledge' ? 'context' : key;
export const moduleCopy = {
  en: {
    back: 'All features', more: 'Explore this feature', related: 'Explore more features', demo: 'Workflow preview with sample data',
    home: ['Start with what matters today.', [['Weather', 'Check current conditions and the seven-day forecast. You can opt to use your device location.'], ['Schedule', 'See today’s events and booked time, then open Calendar for the full schedule.'], ['Tasks', 'Check what’s coming up, how much work remains, and mark tasks complete.'], ['News and conflicts', 'Open relevant updates in Inbox and review scheduling conflicts when they appear.']]],
    inbox: ['Turn a message into a next step.', [
      ['Find the original message', 'AI helps sort messages from connected sources. Filter by source, account, date, or unread status to narrow down the list.'],
      ['Decide only when needed', 'When AI is enabled, NeXus adds clear-cut tasks and events to the matching area of your workspace. It leaves uncertain items for you to decide.'],
    ]],
    calendar: ['Make room for what matters.', [
      ['Start with existing commitments', 'Add fixed events and unavailable time. Set your working hours and workload before generating a draft plan.'],
      ['Adjust and approve', 'Review suggested time blocks and conflicts. Move individual blocks and approve only the parts of the plan you want to keep.'],
    ]],
    tasks: ['Know what needs to happen first.', [
      ['Describe the work', 'Add deadlines, estimated duration ranges, and dependencies to make the task easier to plan.'],
      ['Compare estimates with actual time', 'Record actual time as you work. Review priorities and the evidence behind suggested duration ranges before updating your plan.'],
    ]],
    knowledge: ['Find the detail without losing the context.', [
      ['Connect the material you use', 'Import a document or connect a local folder. Synced Blackboard course files can also appear in the library.'],
      ['Search and go back to the source', 'Index selected documents, search locally by keyword or phrase, and open matching passages at their source location.'],
    ]],
  },
  'zh-CN': {
    back: '所有功能', more: '深入了解', related: '探索更多功能', demo: '工作流程演示（示例数据）',
    home: ['先看今天最重要的事。', [['天气', '查看当前天气和未来七天预报，也可以选择使用设备定位。'], ['日程', '查看今天的安排与已占用的时间，再打开日历看完整日程。'], ['任务', '查看即将到期和剩余的任务，也可直接标记完成。'], ['动态与冲突', '在收件箱中打开相关动态，查看已经出现的日程冲突。']]],
    inbox: ['从一条消息，找到下一步。', [
      ['找到原始消息', 'AI 帮你整理已连接来源的消息。可按来源、账户、日期或未读状态缩小范围。'],
      ['不确定时再由你决定', '启用 AI 后，NeXus 会将符合条件的任务和日程加入工作空间的对应模块，只有不确定的事项才交给你选择。'],
    ]],
    calendar: ['为重要的事留出时间。', [
      ['从已有安排出发', '添加固定日程和不可用时段，设定工作时间和预计工作量，再生成计划草稿。'],
      ['调整后再确认', '查看建议的时间块和冲突，逐一调整，并只确认你想保留的安排。'],
    ]],
    tasks: ['理清哪些事应该先做。', [
      ['把任务说清楚', '记录截止日期、预计耗时范围和任务依赖，为制定计划提供依据。'],
      ['用实际耗时校准估算', '记录实际耗时。更新计划前，可以查看优先级和建议耗时的依据。'],
    ]],
    knowledge: ['找到细节，也找得到出处。', [
      ['连接常用资料', '导入单个文档或连接本地文件夹。已同步的 Blackboard 课程文件也可以在资料库中查看。'],
      ['搜索并回到原文', '为选定文档建立索引，然后在本地按关键词或短语搜索，直接打开匹配的原文段落。'],
    ]],
  },
};
