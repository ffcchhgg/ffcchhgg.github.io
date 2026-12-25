// UTF-8。每对文字依次为英文、中文。留空的栏目自动隐藏。
window.profile = {
  name: "Ruofan Wang",
  portrait: "", // 可填写 "portrait.jpg"，图片放在 index.html 旁边
  role: ["Undergraduate student", "计算机学院本科生"],
  university: ["Nanjing University", "南京大学"],
  location: ["Nanjing, China", "中国 · 南京"],
  intro: ["I study computer science at Nanjing University. I’m interested in how AI agents use the web to get things done.", "我在南京大学学习计算机科学，关注智能体如何使用网页完成实际任务。"],
  focus: ["My research interests include large language models, autonomous agents and the evaluation of AI systems in real-world environments.", "我的研究兴趣包括大语言模型、自主智能体，以及如何在真实环境中评测人工智能系统。"],
  links: [
    ["GitHub", "https://github.com/ffcchhgg"],
    ["ORCID", "https://orcid.org/0009-0003-0889-2277"],
    ["OpenReview", "https://openreview.net/profile?id=~Ruofan_Wang15"],
  ],
  research: [
    { title: ["Large language models", "大语言模型"], text: ["When should a language model call a tool, and how should it use the result?", "语言模型何时需要调用工具，又该如何使用返回结果？"] },
    { title: ["Web agents", "网页智能体"], text: ["How can an agent find its way through an unfamiliar website or adapt when the interface changes?", "智能体如何探索陌生网站，又如何适应界面的变化？"] },
    { title: ["Agent evaluation", "智能体评测"], text: ["How can we verify that an agent completed a task when several paths lead to the same outcome?", "当多条路径都能达到同一目标时，如何判断智能体是否真正完成了任务？"] },
  ],
  education: [
    { date: ["Sep 2024 – Present", "2024 年 9 月至今"], title: ["Nanjing University", "南京大学"], text: ["School of Computer Science\nUndergraduate in Computer Science and Technology", "计算机学院 · 计算机科学与技术专业本科在读"] },
  ],
  blog: [
    [["All archives", "全部归档"], "https://ffcchhgg.github.io/archives/"],
    [["2025", "2025 年"], "https://ffcchhgg.github.io/archives/2025/"],
    [["December 2024", "2024 年 12 月"], "https://ffcchhgg.github.io/archives/2024/12/"],
  ],
  // 以下栏目每条可填 date、title、text、links，参见中文说明。
  news: [],
  publications: [],
  projects: [],
  experience: [],
  awards: [],
};
