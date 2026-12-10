// ============================================================
// 课程配置文件 —— 以后新增视频、改题目，只需要改这个文件
// Course settings — edit only this file to add videos or change questions
// ============================================================
window.COURSE = {
  title: "合规经理培训 Compliance Manager Training",
  subtitle: "请按顺序观看每一部分视频，看完后完成测验 · Watch each part in order, then complete the quiz",

  // 视频语言选项（按钮上显示的文字）
  languages: { COPC: "中文配音", EN: "English voice" },

  // 测验通过分数（百分制）。没通过可以重做，不计入评分表
  passScore: 80,

  // 成绩回传地址（可选）。留空 = 只在网页上显示结果
  submitUrl: "",

  parts: [
    {
      id: "part1",
      title: "第1部分：每月评分卡 · Part 1: Monthly Scorecard",
      videos: { COPC: "videos/part1_COPC.mp4", EN: "videos/part1_EN.mp4" },
      questions: [
        {
          type: "single",
          q: "11月的月度报告看哪几个月的数据？\nWhat does the November report score?",
          options: ["只看11月 Nov only", "9–11月 Sep–Nov", "10–12月 Oct–Dec", "1–11月 Jan–Nov"],
          answer: [1],
          explain: ""
        },
        {
          type: "single",
          q: "某厂总分85分，但评分窗口内有一次审核被 Auditor 评为工厂留察，判定结果是？\nA factory scores 85, but one audit in the window was rated Factory Probation. The result is:",
          options: ["合格 Qualified", "有条件合格 Conditionally Qualified", "不合格 Not Qualified", "证据不足 Insufficient Evidence"],
          answer: [2],
          explain: "工厂留察是红线，不看分数。"
        },
        {
          type: "single",
          q: "某厂总分75分，无红线，数据齐全，判定是？\nA factory scores 75, no red line, no missing data. The result is:",
          options: ["合格 Qualified", "有条件合格 Conditionally Qualified", "不合格 Not Qualified", "证据不足 Insufficient Evidence"],
          answer: [1],
          explain: "60–79分是有条件合格，下次月报重新评定。"
        },
        {
          type: "single",
          q: "以下哪一项不算红线？\nWhich is NOT a red line?",
          options: ["审核评级为零容忍 Audit rated Zero Tolerance", "审核评级为工厂留察 Audit rated Factory Probation", "同一个 Major 问题重复出现 The same Major finding repeats"],
          answer: [2],
          explain: "重复的 Major 问题体现在各项得分里，不算红线。"
        },
        {
          type: "single",
          q: "月考迟交3天，事先没有告知，扣几分？\nThe monthly quiz is 3 days late with no notice. How many points are lost?",
          options: ["0", "2", "3", "5"],
          answer: [2],
          explain: ""
        }
      ]
    },
    {
      id: "part2",
      title: "第2部分：审核算分与评级 · Part 2: Audit Scoring & Rating",
      videos: { COPC: "videos/part2_COPC.mp4", EN: "videos/part2_EN.mp4" },
      questions: [
        {
          type: "single",
          q: "3个 Major、3个 Minor，没有 Critical 和零容忍。分数和评级是？\n3 Major and 3 Minor, no Critical or ZT. The score and rating are:",
          options: ["76，可接受 Acceptable", "76，需改进 Needs Improvement", "70，需改进 Needs Improvement", "82，可接受 Acceptable"],
          answer: [0],
          explain: "100 − 18 − 6 = 76"
        },
        {
          type: "single",
          q: "1个 Critical、2个 Major、1个 Minor。分数和评级是？\n1 Critical, 2 Major and 1 Minor. The score and rating are:",
          options: ["56，工厂留察 Factory Probation", "56，需改进 Needs Improvement", "62，需改进 Needs Improvement", "零容忍 Zero Tolerance"],
          answer: [1],
          explain: "100 − 30 − 12 − 2 = 56，在51–70之间。"
        },
        {
          type: "single",
          q: "一次审核有2个 Critical，评级是？\nAn audit has 2 Critical findings. The rating is:",
          options: ["需改进 Needs Improvement", "工厂留察 Factory Probation", "零容忍 Zero Tolerance", "看分数 Depends on the score"],
          answer: [1],
          explain: ""
        },
        {
          type: "single",
          q: "1个零容忍问题、1个 Minor，扣分后98分。评级是？\n1 ZT issue and 1 Minor, score 98. The rating is:",
          options: ["优秀 Outstanding", "可接受 Acceptable", "零容忍 Zero Tolerance", "工厂留察 Factory Probation"],
          answer: [2],
          explain: "有零容忍就不看分数。"
        },
        {
          type: "single",
          q: "审核分数正好70分，没有零容忍，Critical 少于2个。评级是？\nThe score is exactly 70, with no ZT and fewer than 2 Critical. The rating is:",
          options: ["可接受 Acceptable", "需改进 Needs Improvement", "工厂留察 Factory Probation", "优秀 Outstanding"],
          answer: [1],
          explain: "可接受从71分起。"
        }
      ]
    }
  ]
};
