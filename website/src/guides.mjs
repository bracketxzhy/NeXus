export const extraPages = ['guide', 'ai'];
export const setupScreens = ['welcome', 'profile', 'appearance', 'integrations', 'provider', 'review'];

export const providers = [
  ['OpenAI', 'https://developers.openai.com/api/docs'],
  ['Anthropic', 'https://platform.claude.com/docs/en/api/overview'],
  ['Google Gemini', 'https://ai.google.dev/gemini-api/docs'],
  ['DeepSeek', 'https://api-docs.deepseek.com/'],
];

export const guides = {
  en: {
    guide: ['First-launch guide', 'Set up NeXus, step by step.', 'You can skip integrations and AI setup on the first run and return to them from Settings.', [
      ['Welcome', 'Select Continue Locally to start setup. You can connect Google later in Settings.'],
      ['Profile', 'Enter the name you want to see in the workspace.'],
      ['Appearance', 'Choose a theme and check the preview before continuing.'],
      ['Integrations', 'Connect the accounts or local folders you want to use, or set them up later.'],
      ['AI Providers', 'Choose a provider and model if you want cloud AI. Local workspace features don’t require a provider.'],
      ['Review', 'Check your choices and finish setup to open Home.'],
    ]],
    ai: ['AI providers', 'Choose how NeXus uses AI.', 'Find provider settings in Settings → AI Providers. Consult each provider’s official API documentation for credentials and available models.', 'Official API documentation', 'OpenAI-compatible endpoint', 'For a compatible service, use the base URL, model name, and instructions from that service. There’s no single provider website for this option.'],
    setupPreview: 'First-launch interface with sample settings',
    allSteps: 'See the full setup guide', allProviders: 'See supported APIs', back: 'Back to overview', home: 'Explore Home',
    calendar: ['See Calendar in action', 'Calendar views', 'Sample interface. Changes here do not affect your calendar.', [
      ['Week', 'See commitments and free time side by side before placing a task block.'],
      ['Month', 'Scan the month for deadlines and busy days. Choose a date to focus on it.'],
      ['Year', 'See the year at a glance and select a month to zoom in.'],
      ['New Event', 'Choose + New Event. Enter a title and start and end times, choose Fixed commitment or Unavailable time, then save.'],
    ]],
  },
  'zh-CN': {
    guide: ['首次使用指南', '一步步设置 NeXus。', '首次启动时可以跳过集成和 AI 配置，之后再到设置中添加。', [
      ['欢迎', '选择「Continue Locally」开始设置。之后仍可在设置中连接 Google。'],
      ['个人资料', '填写希望在工作空间显示的名字。'],
      ['外观', '选择主题，在继续前查看预览。'],
      ['集成', '连接要使用的账户或本地文件夹，也可以稍后再设置。'],
      ['AI 服务', '如需云端 AI，选择服务和模型。使用本地工作空间功能不需要配置 AI 服务。'],
      ['确认', '检查已选设置，完成后进入首页。'],
    ]],
    ai: ['AI 服务', '选择 NeXus 使用的 AI 服务。', '在「设置 → AI 服务」中配置。获取凭据或查询可用模型时，请参考各服务的官方 API 文档。', '官方 API 文档', '兼容 OpenAI 的端点', '使用兼容服务时，请按该服务的文档填写 API 基础地址和模型名。这一选项没有统一的服务官网。'],
    setupPreview: '使用示例设置的首次启动界面',
    allSteps: '查看完整初始化步骤', allProviders: '查看支持的 API', back: '返回概览', home: '了解首页',
    calendar: ['查看日历界面', '日历视图', '演示使用示例数据，不会修改你的日历。', [
      ['周视图', '并排查看本周安排和空闲时段，为任务选择合适的时间。'],
      ['月视图', '快速浏览整月的截止日期与繁忙日期，点击日期即可聚焦。'],
      ['年视图', '概览全年，选择月份即可放大查看。'],
      ['新建日程', '点击「+ 新建日程」，填写标题、开始与结束时间，选择固定安排或不可用时段，再保存。'],
    ]],
  },
};
