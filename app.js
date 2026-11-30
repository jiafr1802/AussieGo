"use strict";

const STORAGE_KEY = "aussiego-planner-v1";
const ANT_JD_URL = "https://talent.antgroup.com/campus-position?positionId=260721010991745";
const IMMIACCOUNT_URL = "https://online.immi.gov.au/ola/app";
const HUAWEI_CAREER_URL = "https://career.huawei.com/";
const BYTEDANCE_PROGRESS_SHEET_URL = "https://docs.google.com/spreadsheets/d/1pg1cb_cLQGDuk1NOQBBlvCMb_yuVPC3l3quELld7LCU/edit";
const NVIDIA_CELEBRATION_URL = "https://luma.com/neurips-research-celebration";
const campusJdUrls = {
  "funplus-agent-apply-1102": "https://www.zhipin.com/job_detail/49269e1162a4942a0nN-2Ni4FVFS.html",
  "xiaomi-agent-harness-apply-1102": "https://www.zhipin.com/job_detail/912d5b015e48a4860nN-2t68EVRV.html",
};
const KDD_PRINT_PREP_NOTE = "打印前准备：先让 Codex 将所有要打印的报销文件按顺序整合成一个文件（优先 PDF），核对材料是否齐全、页序与清晰度，再拿这一个文件去打印。此项为待办，尚未实际合并文件；报销材料不上传公开网站。";
const interviewReferenceUrl = "https://github.com/ninetyhe-90/ai-engineering-interview-questions-company-wise-zh-cn";
const interviewReferenceNote = `重要参考资源：按公司分类的 AI 工程面试题（中文），用于复习与面试准备。\n${interviewReferenceUrl}`;
const parallelReviewDoubtsNote = "10 月 31 日复习困惑笔记（待澄清，仅关键词 Hint）：\n1. 我的困惑：DDP 里面的各种 TP 和 PP，包括模型参数的划分，那么优化器参数的划分呢？\nHint：DDP != TP / PP；DP、TP、PP 是不同并行维度；模型参数 / 梯度 / 优化器状态分别看；优化器状态如 Adam 的一阶、二阶矩；ZeRO-1/2/3、distributed optimizer。\n2. 我的困惑：Megatron 和 FSDP 的关系是什么？\nHint：Megatron（训练框架，TP / PP 等）；FSDP（分片数据并行）；不同层次与并行维度，可组合但取决于具体实现。\n两项均为今天记录的疑问，尚未视为理解或掌握，不展开完整解答。";
const coreProblems = [
  [236, "二叉树的最近公共祖先", "二叉树", "lowest-common-ancestor-of-a-binary-tree"],
  [79, "单词搜索", "回溯", "word-search"],
  [23, "合并K个升序链表", "链表", "merge-k-sorted-lists"],
  [139, "单词拆分", "动态规划", "word-break"],
  [300, "最长递增子序列", "动态规划", "longest-increasing-subsequence"],
  [5, "最长回文子串", "动态规划", "longest-palindromic-substring"],
  [1143, "最长公共子序列", "动态规划", "longest-common-subsequence"],
  [72, "编辑距离", "动态规划", "edit-distance"],
  [131, "分割回文串", "回溯", "palindrome-partitioning"],
  [437, "路径总和III", "二叉树", "path-sum-iii"],
  [42, "接雨水", "双指针", "trapping-rain-water"],
  [142, "环形链表II", "链表", "linked-list-cycle-ii"],
  [102, "二叉树的层序遍历", "二叉树", "binary-tree-level-order-traversal"],
  [121, "买卖股票的最佳时机", "动态规划", "best-time-to-buy-and-sell-stock"],
  [22, "括号生成", "回溯", "generate-parentheses"],
  [215, "数组中的第K个最大元素", "堆", "kth-largest-element-in-an-array"],
  [105, "从前序与中序遍历序列构造二叉树", "二叉树", "construct-binary-tree-from-preorder-and-inorder-traversal"],
  [25, "K个一组翻转链表", "链表", "reverse-nodes-in-k-group"],
  [322, "零钱兑换", "动态规划", "coin-change"],
  [347, "前K个高频元素", "堆", "top-k-frequent-elements"],
  [15, "三数之和", "双指针", "3sum"],
  [560, "和为K的子数组", "子串", "subarray-sum-equals-k"],
  [141, "环形链表", "链表", "linked-list-cycle"],
  [101, "对称二叉树", "二叉树", "symmetric-tree"],
  [337, "打家劫舍III", "动态规划", "house-robber-iii"],
  [39, "组合总和", "回溯", "combination-sum"],
  [54, "螺旋矩阵", "矩阵", "spiral-matrix"],
  [56, "合并区间", "普通数组", "merge-intervals"],
  [234, "回文链表", "链表", "palindrome-linked-list"],
  [239, "滑动窗口最大值", "子串", "sliding-window-maximum"],
  [128, "最长连续序列", "哈希", "longest-consecutive-sequence"],
  [11, "盛水最多的容器", "双指针", "container-with-most-water"],
  [206, "反转链表", "链表", "reverse-linked-list"],
  [94, "二叉树的中序遍历", "二叉树", "binary-tree-inorder-traversal"],
  [70, "爬楼梯", "动态规划", "climbing-stairs"],
  [200, "岛屿数量", "图论", "number-of-islands"],
  [46, "全排列", "回溯", "permutations"],
  [53, "最大子数组和", "普通数组", "maximum-subarray"],
  [21, "合并两个有序链表", "链表", "merge-two-sorted-lists"],
  [3, "无重复字符的最长子串", "滑动窗口", "longest-substring-without-repeating-characters"],
].map(([id, title, category, slug]) => ({ id, title, category, slug }));
const coreProblemGroups = [
  { title: "数组与窗口", ids: [128, 56, 54, 11, 15, 42, 3, 560, 239] },
  { title: "链表", ids: [206, 21, 141, 142, 234, 25, 23] },
  { title: "二叉树", ids: [94, 101, 102, 105, 236, 437] },
  { title: "搜索与回溯", ids: [200, 46, 39, 22, 79, 131] },
  { title: "基础 DP", ids: [70, 53, 121, 322, 139, 300] },
  { title: "二维 DP", ids: [5, 1143, 72] },
  { title: "综合收尾", ids: [337, 215, 347] },
];
const categories = ["学业 / 实验", "求职", "签证", "生活"];
const statuses = { planned: "已安排", tentative: "待定", suggested: "建议安排" };
const dayInfo = [
  ["先把重要的事启动", "户口证明、实验与请假。携程面试已改至明天 17:00，今天给项目复习留出至少一小时。"],
  ["材料准备日", "上午最后检查报告内容并打印材料；银行流水与开题准备，17:00 携程面试。"],
  ["开题答辩", "上午练习 1–2 遍 PPT 讲解，熟悉整体内容并思考常见问题；14:00 开题答辩，带好已打印的报告与审核表。"],
  ["去清华，见一见新机会", "日历记录 Apple 宣讲 19:00—20:00，记得带英文简历；今天也是 H 生日。银行流水备选日。"],
  ["nothing to lose，【不要快乐，要痛快】", "12:50–13:50 普拉提课，出门前带好瑜伽服；记录明月是草木的视频。和 lyq、dsy 喝酒暂定，等大家确认。"],
  ["周末双主线：年度复习与 MSRA 调研", "复习今年学过的内容；整理 MSRA 工作 update，比较组会方向，争取形成调研或 proposal，积累面试深度与广度。21:00 与 LYX 相约 TRIO Classic Cocktail Bar。澳大利亚签证申请已提交，留意审理通知。"],
  ["校友相聚的周日", "辽宁省实验中学北京校友会迎新会 · 正大中心南塔 18 层，13:00 起签到。"],
  ["新一周，LC 与报销", "日历中的“重启 LC”跨 11 月 1—2 日。暂放济州岛 KDD 会议报销：打印材料、交 Y 老师，后续等反馈。"],
  ["Turning Point", "暂无已确认安排。"],
  ["一周的中点", "暂无已确认安排。"],
  ["继续向前", "暂无已确认安排。"],
  ["一万零一夜，派对之约", "NeurIPS camera-ready 截止日为今天 AoE，对应北京时间明天 19:59；提前检查最终版本。21:00 派对开始，按自己的 MBTI 穿对应颜色的衣服；地点与散场时间待确认。"],
  ["立冬，camera-ready 截止", "NeurIPS 2026 camera-ready 北京时间 19:59 截止（11 月 6 日 AoE），在 OpenReview author console 提交。日历节气：立冬。"],
  ["下一段之前", "暂无已确认安排。"],
];
const travelDayInfo = {
  "2026-12-05": ["飞往悉尼，酒店取消节点", "18:30 从北京大兴出发；Meriton 房型页显示当地时间 15:00 前为暂定免费取消节点，最终以订单条款为准。"],
  "2026-12-06": ["抵达悉尼，入住 Meriton", "13:20 抵达悉尼 T1；前往 Mascot 的 Meriton Suites Sydney Airport，预计 15:00 后办理入住。"],
  "2026-12-12": ["退房并从悉尼回国", "09:20 从悉尼 T1 出发；建议约 05:45 退房，目标 06:20 前抵达国际航站楼。"],
};
const dates = Array.from({ length: 49 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 9, 26 + index));
  const iso = date.toISOString().slice(0, 10);
  const info = dayInfo[index] || travelDayInfo[iso] || ["把时间留给进展", "暂无已确认安排。"];
  return { iso, short: `${date.getUTCMonth() + 1}.${String(date.getUTCDate()).padStart(2, "0")}`, weekday: `周${"日一二三四五六"[date.getUTCDay()]}`, title: info[0], summary: info[1] };
});
const weekendReviewMaterialsNote = [
  "已找到的本机资料（~ 为用户主目录）：",
  "1. FSDP 笔记（FlatParameter、wrap policy、All-Gather）：\n~/Desktop/Research/2025-09/Summer/FSDP.md",
  "2. ZeRO 笔记（三阶段切分、显存计算、通信）：\n~/Desktop/Research/2025-09/Summer/学习材料-基础知识-并行-架构/ZeRO.md",
  "3. FSDP 幻灯片：\n~/Desktop/Research/2025-09/Summer/学习材料-基础知识-并行-架构/Fully Sharded Data Parallel -- Public - Google 幻灯片.pdf",
  "4. ZeRO 论文：\n~/Desktop/Research/2025-09/Summer/学习材料-基础知识-并行-架构/ZeRO.pdf",
  "5. verl FSDP 后端与 worker 文档：\n~/Desktop/Research/2025-09/Summer/verl/docs/workers/fsdp_workers.rst",
  "6. verl FSDP 扩展文档：\n~/Desktop/Research/2025-09/Summer/verl/docs/advance/fsdp_extension.rst",
  "7. 补充：通用 CPU 并行练习（非 FSDP 训练笔记）：\n~/Desktop/LLM-RL-agent/并行学习.ipynb",
].join("\n\n");
const seedTasks = [
  { id: "household", date: "2026-10-26", title: "派出所开户口证明", category: "签证", note: "出发前确认办理网点、办公时间及所需证件。" },
  { id: "experiment", date: "2026-10-26", title: "尝试把实验跑起来", category: "学业 / 实验", note: "记录启动结果、报错和下一步。" },
  { id: "mentor", date: "2026-10-26", title: "向 MSRA mentor 请周会假 · 晚上", category: "学业 / 实验", note: "晚上安排，具体时间未定。确认请假对应的会议日期，并同步本周进度。" },
  { id: "experiment-progress-1026", date: "2026-10-26", title: "检查实验进度 · 晚上", category: "学业 / 实验", note: "晚上检查实验运行进度，记录结果、报错和下一步。具体时间未定。" },
  { id: "revise-report-research", date: "2026-10-26", title: "修改开题 PPT · 突出研究内容 3 与 2 的区别和关系", category: "学业 / 实验", note: "修改开题 PPT 中的研究内容部分。\n修改重点：突出研究内容 3 与研究内容 2 的区别和关系。" },
  { id: "check-references", date: "2026-10-26", title: "检查参考文献格式", category: "学业 / 实验", note: "检查参考文献格式，统一文内引用与文献条目格式。" },
  { id: "review", date: "2026-10-26", title: "复习项目经历 · 至少 1 小时", category: "求职", note: "建议在面试前安排；梳理背景、个人贡献、技术选择与结果。" },
  { id: "insurance-algorithm-apply", date: "2026-10-26", title: "投递保险公司算法岗", category: "求职", note: "参考截图筛选众安、平安、中国人寿、阳光保险、中国太平的算法 / AI 岗位。\n检索：大模型、算法研究员、人工智能开发、寿险 AI 应用开发工程师；截图提及阳光岗位编号 J19660。\n投递前以各公司官网核实岗位有效性、2027 届批次与任职要求，准备简历并记录投递结果。" },
  { id: "fintech-apply", date: "2026-10-26", title: "投递金融科技公司岗位", category: "求职", note: "目标公司：蚂蚁、招银云创、金证科技、度小满、众安、万得、太衍基金。\n度小满关注北京、上海岗位；转发消息称可选两个志愿，投递前以官网要求为准。\n筛选岗位、准备简历并记录投递进度。个人内推链接和内推码不在公开页面展示；此事项不代表已完成投递。" },
  { id: "portfolio-kdd-photos", date: "2026-10-26", title: "在作品集中放入参加 KDD 会议的照片", category: "求职", note: "挑选 KDD 参会照片并加入作品集，补充会议名称、时间及参会经历。发布前检查照片中的他人肖像与隐私信息。" },
  { id: "yin-yoga", date: "2026-10-26", time: "12:10", title: "阴瑜伽", category: "生活", note: "12:10—13:10（北京时间）。\n归位瑜伽·融科馆，团教室。\n已预约。" },
  { id: "yoga-clothes-pack-1028", date: "2026-10-28", title: "带瑜伽训练服 · 今晚先装包", category: "生活", note: "今晚准备好瑜伽训练服并装进明天要带的包里；具体钟点未定。明天 10 月 29 日 13:00—14:00 在归位瑜伽·融科馆上哈他（脊柱）课，明早出门前再检查一次。" },
  { id: "yoga-clothes-check-1029", date: "2026-10-29", title: "带瑜伽训练服 · 早上出门前再检查", category: "生活", note: "早上出门前再次确认瑜伽训练服已带上，避免落在家里；具体钟点未定。今天 13:00—14:00 上课，归位瑜伽·融科馆，团教室。" },
  { id: "hatha-yoga-1029", date: "2026-10-29", time: "13:00", title: "哈他瑜伽（脊柱）", category: "生活", note: "预约截图：已预约。\n2026 年 10 月 29 日 13:00—14:00（北京时间）。\n归位瑜伽·融科馆，团教室。\n今晚先装好瑜伽训练服，明早出门前再检查。" },
  { id: "mingyueshicaomu-video-1030", date: "2026-10-30", title: "记录明月是草木的视频 · 不要快乐，要痛快", category: "生活", note: "今天记录明月是草木的视频《不要快乐，要痛快》，整理触动自己的内容和感想；具体时间未定。\nhttps://www.bilibili.com/video/BV1zMRcBME1u/" },
  { id: "yoga-clothes-check-1030", date: "2026-10-30", title: "带瑜伽服 · 出门前检查", category: "生活", note: "今天出门前确认瑜伽服已装包并带上，具体提醒钟点未定。12:50–13:50 在归位瑜伽·融科馆上普拉提课，普拉提团教室。" },
  { id: "pilates-1030", date: "2026-10-30", time: "12:50", title: "普拉提（多巴胺提升）2级", category: "生活", note: "预约截图：已预约。课程名称：小-普拉提（多巴胺提升）2级。\n2026 年 10 月 30 日（周五）12:50–13:50（北京时间）。\n归位瑜伽·融科馆，普拉提团教室。\n出门前带好瑜伽服。" },
  { id: "ctrip", date: "2026-10-27", time: "17:00", title: "携程面试", category: "求职", note: "改期确认：根据最新 Moka 招聘通知，携程校招面试改为 10.27（周二）17:00（北京时间），原 10.26 19:00 安排作废。结束时间未提供，疑问及联系方式见邮箱。提前检查面试通知、入口与设备。" },
  { id: "bytedance-followup", date: "2026-10-28", title: "跟进字节广告方向 · 等待评估结果", category: "求职", note: "10.26 更新：HR 已将简历转发给其他 HR；目前在广告方向等待评估。若评估通过，会有对应 HR 联系。目前尚未确认通过评估或获得面试。\n下一步：等待评估结果及 HR 联系；保留 10.28（周三）的进度跟进，具体时间未定。\n提醒：猎杀时刻之前不要焦躁，也可以自己主动投递和联系，别急。" },
  { id: "huawei-interview-followup", date: "2026-10-30", title: "跟进华为 · 争取面试或转推其他组", category: "求职", note: "联系上周对接的人，询问是否有面试机会；若当前组暂无机会，询问能否将简历转推给其他组。记录回复及下一步，不代表已获得面试。安排在 10.30（周五），具体联系时间未定。" },
  { id: "eyeshadow", date: "2026-10-27", title: "试试蓝色系眼影 · 携程面试前", category: "生活", note: "安排在 10.27（周二）17:00 的携程面试之前，具体准备时间未定。" },
  { id: "bank", date: "2026-10-27", title: "银行打印流水", category: "签证", note: "10.27 / 10.29 二选一，暂放 27 日。若改到 29 日，可编辑日期；确认流水时间范围、语言和盖章要求。" },
  { id: "neurips-invitation-reprint", date: "2026-10-27", title: "重新打印 NeurIPS 邀请函 · 先更正信息", category: "签证", status: "suggested", note: "暂放今天，具体时间可调整。\n1. 在会议账户中核对并更正个人信息，与护照保持一致。\n2. 重新生成并下载官方邀请函；如无法自行更正，联系会议主办方。\n3. 核对个人信息、悉尼会场与会议日期后，再打印并替换签证申请材料中的旧版本。\n不要直接修改原 PDF；此待办不代表已完成更正、打印或上传。" },
  { id: "experiment-progress-1027", date: "2026-10-27", title: "检查实验进度", category: "学业 / 实验", note: "检查实验运行进度，记录结果、报错和下一步。" },
  { id: "defense-rehearsal", date: "2026-10-27", title: "开题答辩排练计时", category: "学业 / 实验", note: "完整排练开题答辩并计时，记录总时长及需要调整的部分。" },
  { id: "report-final-check-1028", date: "2026-10-27", title: "最后检查一下报告内容 · 上午 · 打印前", category: "学业 / 实验", note: "周二上午，打印材料前最后检查一下开题报告内容，确认最终版本后再打印。具体钟点未定。" },
  { id: "print-report", date: "2026-10-27", title: "打印开题报告 7 份 · 上午", category: "学业 / 实验", note: "确认最终版本、页码及学院装订要求。" },
  { id: "print-report-review-form", date: "2026-10-27", title: "打印开题报告审核表 · 上午", category: "学业 / 实验", note: "确认使用学院要求的审核表版本。" },
  { id: "defense-ppt-practice-1028", date: "2026-10-28", title: "练习开题 PPT 讲解 1–2 遍 · 上午", category: "学业 / 实验", note: "今天上午完整练习 1–2 遍开题答辩 PPT 讲解，熟悉整体内容、研究思路和各部分衔接，为下午 14:00 的答辩与现场 defend 做准备。具体练习钟点未定。\n讲解时留意总时长和不够熟悉的页面，练完后梳理常见问题及回答要点：研究动机与意义、研究内容 2 和 3 的区别与关系、创新点、实验设计与评价指标、可行性、局限及后续计划。" },
  { id: "defense", date: "2026-10-28", time: "14:00", title: "开题答辩", category: "学业 / 实验", note: "带好开题报告；答辩地点与提前到场时间待补充。\n答辩提醒：用东北话人格，即使被喷了也能笑着面对。" },
  { id: "msra-mentor-leave-1028", date: "2026-10-28", title: "向 MSRA mentor 请假", category: "学业 / 实验", note: "今天联系 MSRA mentor 请假，说明请假安排并确认回复；具体会议与请假时段待确认。此事项不代表已发送或获批。" },
  { id: "experiment-progress-1028", date: "2026-10-28", title: "跟进实验进度 · 晚上", category: "学业 / 实验", note: "今晚跟进实验运行进度，查看结果与报错，记录当前情况和下一步。具体钟点未定。" },
  { id: "opd-math-inference-summary-1029", date: "2026-10-29", title: "阶段性总结 OPD-Math 训练集推理的问题和现状", category: "学业 / 实验", note: "阶段性梳理目前 OPD-Math 训练集推理的现状、主要问题、已有排查结果和下一步；区分已验证结论与待确认问题。安排在 10 月 29 日，具体时间未定。" },
  { id: "research-topic-meeting-notes-1029", date: "2026-10-29", title: "整理选题报告会议记录", category: "学业 / 实验", note: "整理选题报告会议中的讨论、反馈意见、修改要求及后续待办。安排在今天（10 月 29 日），具体时间未定。" },
  { id: "apple", date: "2026-10-29", title: "清华 Apple 开放日 · 带英文简历", category: "求职", note: "晚上参加，具体时间与场地待确认。出门前带好英文简历并核对入校要求。" },
  { id: "ant-interview-1029", date: "2026-10-29", time: "17:00", title: "蚂蚁集团面试 · 大模型智能体优化算法", category: "求职", note: "校园招聘视频面试，10.29（周四）17:00（北京时间）开始，结束时间未提供。面试入口及联系信息见原邮件；私人面试链接不在公开页面保存。提前检查设备、网络和邮件通知。" },
  { id: "ant-interview-review-1029", date: "2026-10-29", title: "复习八股 · 白天 · 准备蚂蚁面试", category: "求职", note: "提醒：千万认真！\n周四白天复习八股，为当天 17:00 的蚂蚁集团面试做准备，在面试前完成。具体复习钟点未定。" },
  { id: "ant-data-structures-review-1029", date: "2026-10-29", title: "复习数据结构 · 堆和队列 · 白天", category: "求职", note: "周四白天复习数据结构，重点是堆和队列，为当天 17:00 的蚂蚁集团面试做准备，在面试前完成。具体复习钟点未定。" },
  { id: "ant-jd-preparation-1029", date: "2026-10-29", title: "查看蚂蚁官网 JD · 白天 · 针对性准备面试", category: "求职", note: `周四白天去蚂蚁集团招聘官网查看“大模型智能体优化算法”岗位 JD，核对岗位职责与任职要求，再对应梳理项目经历、技术知识和面试准备重点。岗位信息以官网为准，不代表已完成查询或准备。安排在当天 17:00 蚂蚁面试前，具体钟点未定。\n蚂蚁官网 JD：${ANT_JD_URL}` },
  { id: "haiyou-group-meeting", date: "2026-10-29", time: "09:00", title: "海优组小组会", category: "学业 / 实验", note: "周四早上 09:00 参加海优组小组会（北京时间）。地点或会议链接、结束时间待确认。" },
  { id: "large-group-leave-1029", date: "2026-10-29", title: "给大组会请假", category: "学业 / 实验", note: "联系大组会负责人请假，并确认是否获批。具体会议时间待确认。" },
  { id: "baidu-followup-1029", date: "2026-10-30", title: "跟进上周百度面试结果 · 推进新流程", category: "求职", note: "跟进上周百度面试的反馈与结果，确认后续安排并推进新的招聘流程，记录回复和下一步。结果与新流程进度均待确认。" },
  { id: "defense-materials-submit-1030", date: "2026-10-30", title: "打印一份开题报告 · 交到教务", category: "学业 / 实验", note: "安排在周五（10 月 30 日），具体钟点未定。先确认教务接收时间及所需材料；具体清单及签字要求以教务通知为准。\n本次安排：打印一份开题报告，并交到教务。" },
  { id: "dongsi-cafe-work-1030", date: "2026-10-30", title: "去东四 / 雍和宫咖啡馆工作 · 二选一", category: "学业 / 实验", note: "安排在 10 月 30 日（周五），具体咖啡馆、到店时间及工作时段未定。\n地点：东四 / 雍和宫二选一。\n工作内容：阶段性整理最近的 hiring process，梳理各公司及岗位的当前阶段、已有反馈、待跟进事项和下一步。" },
  { id: "hapi-safe-yolo-1030", date: "2026-10-30", title: "hapi：改成 safe YOLO 模式", category: "学业 / 实验", note: "安排在明天（10 月 30 日，周五），具体时间未定。将 hapi 改成 safe YOLO 模式；此项为待办，尚未修改实际配置。" },
  { id: "autonomous-driving-apply-1030", date: "2026-10-30", title: "投递自动驾驶相关秋招", category: "求职", note: "安排在明天（10 月 30 日，周五），具体时间未定。筛选匹配岗位后投递，记录各公司的岗位、投递状态与下一步。以下链接与内推码来自你提供的信息，岗位资格及招聘状态以各招聘平台为准。\n\n地平线｜内推码：csfylp\nhttps://wecruit.hotjob.cn/SU62d915040dcad43c775ec12c/mc/position/campus?acotycoCode=csfylp&projectId=103302&recruitType=1&isLimitShowPostScope=1\n\n千里智驾｜内推码：DSZzw2TG\nhttps://app.mokahr.com/m/campus-recruitment/qianli1/147197?recommendCode=DSZzw2TG&hash=%23%2Fjobs#/jobs\n\n文远知行｜内推码：DS5CKs78\nhttps://app.mokahr.com/m/campus_apply/jingchi/2137?recommendCode=DS5CKs78#/jobs\n\nMomenta｜内推码：WD3RR9A\nhttps://momenta.jobs.feishu.cn/s/YW8H-3mF2ik\n\n小鹏集团｜内推码：994GMUS\nhttps://xiaopeng.jobs.feishu.cn/s/zVNs6fEOQbA\n\n滴滴｜内推码：DSrYFP7D\nhttps://app.mokahr.com/m/campus_apply/didiglobal/96064?recommendCode=DSrYFP7D#/jobs\n\n蔚来｜内推码：CV6ASCT\nhttps://nio.jobs.feishu.cn/s/iPsM1EDm\n\n卓驭｜内推码：EZB8HT\n秋招：https://we.zyt.com/campus/jobs\n人才计划：https://we.zyt.com/5/jobs\n\n27 届实习提前批秋招汇总：\nhttps://docs.qq.com/smartsheet/DRHVEc05MbE5CYUZa?tab=sc_JGxFAj" },
  { id: "shanghai-ai-lab-apply-1030", date: "2026-10-30", title: "投递上海人工智能实验室秋招", category: "求职", note: "安排在明天（10 月 30 日，周五），具体时间未定。\n你提供的岗位方向：科研、工程、产品、创新生态、战略、管理支撑；涉及 AI 基础研究、AI for Science、AI 安全可控、技术赋能与产业落地。\n筛选匹配岗位，准备简历并投递，记录岗位与投递结果。具体岗位要求及招聘状态以投递页面为准。\n投递链接：https://ea7i5czp.jsjform.com/f/xNXa1e?x_field_1=wbb" },
  { id: "kdd-submit-1029", date: "2026-10-29", title: "提交 KDD 报销材料", category: "学业 / 实验", note: "打印济州岛 KDD 会议报销材料并交给 Y 老师。材料清单与具体交接时间待确认。" },
  { id: "friends", date: "2026-10-30", title: "和 lyq、dsy 一起喝酒", category: "生活", status: "tentative", note: "周五可能相约，时间与地点待大家确认。" },
  { id: "multi-node-multi-gpu-prep-1030", date: "2026-10-30", title: "预习多机多卡训练知识点", category: "学业 / 实验", note: "安排在今天（10 月 30 日，周五），具体时间未定。\n预习重点：数据并行、张量并行与流水线并行的区别；DDP、FSDP 与 ZeRO 的基本思路；rank、local_rank、world_size 的含义；all-reduce、all-gather、reduce-scatter 的作用。可结合周末主线中已整理的本机学习资料。" },
  { id: "multi-node-multi-gpu-prep-1031", date: "2026-10-31", title: "预习多机多卡训练知识点", category: "学业 / 实验", note: `安排在明天（10 月 31 日，周六），具体时间未定。\n预习重点：torchrun 的多机启动参数（nnodes、nproc_per_node、node_rank、master_addr、master_port）；NCCL 与节点通信；全局 batch size、梯度累积和同步；checkpoint 保存恢复；常见网络、端口与通信卡住问题。结合 FSDP / ZeRO 笔记复习，不代表已实际启动训练。\n\n${parallelReviewDoubtsNote}` },
  { id: "pingan-assessment-1031", date: "2026-11-02", time: "21:00", title: "完成中国平安校招测评", category: "求职", status: "planned", note: "安排在 11 月 2 日（周一）21:00 开始，预计约 80 分钟。\n邮件明确截止时间：2026 年 11 月 2 日 12:45（北京时间），逾期视为自动放弃；今天完成，不再拖延。\n测评项目：16PF、平安 IQ（新），预计分别耗时 60 分钟、20 分钟，共约 80 分钟。\n先通过原邮件中的链接完善简历信息，再进入测评；使用与简历一致的登录信息。推荐 Chrome、Edge、Safari 或火狐浏览器。\n测评入口与个人登录信息见原邮件，不在公开网页保存。" },
  { id: "resume-microsoft-experience-1031", date: "2026-10-31", title: "修改简历中的微软经历", category: "求职", note: "安排在 10 月 31 日（周六），具体时间未定。修改简历中微软经历的描述。" },
  { id: "year-learning-review-weekend-1031", date: "2026-10-31", title: "周末主线：复习今年学的所有东西", category: "学业 / 实验", status: "suggested", note: `本周末的主线任务，暂放 10 月 31 日（周六），可延续到周日，具体时段未定。梳理今年学过的内容，按主题复习、查漏补缺，记录需要继续巩固的部分。\n全 Mac 通缉搜查：找出之前记录的关于并行训练、FSDP 的笔记和学习材料，汇总文件位置或链接，作为本周末复习资料。\n\n${weekendReviewMaterialsNote}\n\n${interviewReferenceNote}` },
  { id: "msra-update-proposal-weekend-1031", date: "2026-10-31", title: "周末主线：MSRA 工作 update · 方向调研 / proposal", category: "学业 / 实验", status: "suggested", note: "周末新增主线，暂放 10 月 31 日（周六），可延续到周日，具体时段未定；保留年度复习主线。\n1. 整理 MSRA 工作 update：已完成的工作、实验进展、问题与下一步。\n2. 复盘上周组会提到的几个方向，补齐会议记录与相关材料；具体候选方向待从记录中整理，不凭空补写。\n3. 让 AI 辅助检索和比较候选方向，从研究价值、新颖性、已有工作、可行性、资源与验证成本等方面给出依据，选出一个最 promising 的方向，人工核对结论与引用。\n4. 争取产出一份调研或 proposal：问题定义、相关工作、核心假设、方法、实验与评估计划、风险和下一步。\n5. 以面试为导向，积累技术深度和知识广度，整理可讲清的技术取舍、项目贡献、局限及追问。\n此项为周末待办，尚未完成方向选择或调研产出；内部材料不上传公开网站。" },
  { id: "trio-lyx-meet-1031", date: "2026-10-31", time: "21:00", title: "与 LYX 相约 TRIO Classic Cocktail Bar", category: "生活", note: "已约：10 月 31 日（周六）21:00，北京时间；结束时间未定。\n地点：TRIO Classic Cocktail Bar。\n地址（据截图）：将台路乙2号海润国际公寓1号楼商业2层。\n交通参考（据截图）：距地铁将台西站 B 口步行约 430 米。\n截图显示营业时间 18:30—次日 01:30，出发前可再确认。\n公开页面用 LYX 代替同行人姓名；已约见面，不代表已完成店内订位。" },
  { id: "visa-submit", date: "2026-10-28", title: "澳大利亚签证申请已提交", category: "签证", done: true, note: `10.28 更新：申请已提交，目前等待审理结果。留意邮箱与 ImmiAccount 通知，如收到补件要求再处理；尚未获知审批结果。\nImmiAccount 申请列表：${IMMIACCOUNT_URL}` },
  { id: "alumni-checkin", date: "2026-11-01", time: "13:00", title: "校友迎新会 · 签到、自由拍照合影", category: "生活", note: "13:00—13:30 签到与合影。\n地点：北京市朝阳区正大中心南塔 18 层。" },
  { id: "alumni-welcome", date: "2026-11-01", time: "13:30", title: "辽宁省实验中学北京校友会2026年迎新会", category: "生活", note: "13:30—17:30 迎新座谈交流。\n地点：北京市朝阳区正大中心南塔 18 层。\n主办单位：辽宁省实验中学北京校友会。\n活动不收取费用，会后聚餐另行收取餐费。" },
  { id: "alumni-dinner", date: "2026-11-01", time: "17:30", title: "校友迎新会 · 会后聚餐", category: "生活", note: "17:30—20:00 会后聚餐。\n餐费：在校校友 50 元/人，工作校友 100 元/人。\n聚餐具体地点待确认。" },
  { id: "denmark-meet-1101", date: "2026-11-01", time: "22:00", title: "与丹麦联系人见面 · 22:00–23:00", category: "生活", note: "周日晚上见面：2026 年 11 月 1 日，北京时间（UTC+8）22:00–23:00，按用户提供的东八区时间安排。\n时差待双方确认：11 月 1 日丹麦 Europe/Copenhagen 为冬令时 UTC+1，北京 22:00–23:00 对应丹麦 15:00–16:00；原消息中的丹麦 16:00–17:00 则对应北京时间 23:00–次日 00:00。\n见面对象、方式、地点或会议链接未提供，不补写；个人联系方式不在公开网页保存。" },
  { id: "dongchedi-hr-apply-1102", date: "2026-11-02", title: "回复懂车帝 HR · 确认岗位并投递", category: "求职", note: "周一待办，具体时段未定：回到原聊天回复懂车帝 HR，确认沟通中的具体岗位及投递方式，然后投递简历并记录结果。\n岗位名称、JD 链接、校招资格与截止时间尚未提供，先向 HR 核对，不自行补写。私人联系方式和聊天内容仅在原渠道查看，不上传公开网页。\n此项仅为待办，尚未回复 HR，也未实际投递。" },
  { id: "dongchedi-hr-followup-1103", date: "2026-11-03", title: "继续跟进懂车帝 HR", category: "求职", note: "明日待办：检查今天的回复和 HR 是否有新消息；若仍未推进，继续礼貌跟进，确认岗位、JD、投递入口和下一步。记录实际沟通结果；尚未完成。" },
  { id: "azure-company-permission-1102", date: "2026-11-02", title: "询问 Azure 权限事宜是否与公司一系列操作有关", category: "学业 / 实验", note: "今天待办，具体时段未定：询问 Azure 权限问题是否与公司相关的一系列操作有关，确认影响范围、责任边界和后续处理方式；尚未确认。" },
  { id: "tp2-dp4-visualize-1102", date: "2026-11-02", title: "搞清楚 TP=2、DP=4 的并行画像并可视化", category: "学业 / 实验", note: "今天待办：整理 TP=2、DP=4 时的进程/设备布局、参数与梯度同步关系、通信边界和全局 batch 计算，并查看 AI-Job-Research 中的可视化图。结论先按示意模型理解，具体框架实现和显存/通信细节待继续核对。" },
  { id: "supplementary-materials-1102", date: "2026-11-02", title: "补充材料", category: "学业 / 实验", note: "根据今天记录补充：\n1. 携程酒店发票。\n2. 会议注册费和版面费的信用卡支付记录。\n3. 住宿支付记录。\n4. 远山芙蓉：携程酒店发票。\n5. 护照首页。\n6. 出入境记录（移民局）。\n7. 询问老师使用哪个项目号报销，并将项目号写在第一页（用铅笔）。\n以上材料逐项核对，具体项目号和文件内容以老师/原始材料为准；尚未完成。" },
  { id: "microsoft-mentor-discussion-1103", date: "2026-11-03", title: "去微软跟 mentor 讨论 · 聊 OLE 新方向", category: "学业 / 实验", note: "今天待办：与 mentor 讨论 OLE 新方向，重点交流方向定义、研究价值、可行切入点、现有工作基础和下一步验证计划。具体会议时间和地点待确认；群聊截图中可见候选时间：yufei 上午 11–12 点、furong 下午 2–3 点、junmei 下午 3–4 点，这些是成员可用时间，不代表最终会议安排。" },
  { id: "ant-referral-reapply-1102", date: "2026-11-02", title: "蚂蚁集团内推 · 核对流程并尝试重新投递", category: "求职", note: "今天待办：通过内推链接查看之前的投递/面试流程，确认当前岗位和账号是否允许重新投递；蚂蚁内推说明为“今天截至、无限复活”，但具体规则以系统页面为准。\n内推链接：https://hrrecommend.antgroup.com/job-list.html?source=campus_external_recommend&code=27xrq1ECkESkdD9hAd5G5%2FmGMiKIYBWHkDCI7lr2Wd0%3D\n点击链接投递，无需填写内推码。尚未重新投递，不记录账号或登录信息。" },
  { id: "minimax-referral-1103", date: "2026-11-03", title: "Minimax 稀宇科技内推 · 投递", category: "求职", note: "明日待办：通过内推链接查看岗位并投递，记录岗位名称、投递结果和下一步。\n内推链接：https://vrfi1sk8a0.jobs.feishu.cn/s/KufNT74XkSk\n内推码：WK6Y2VF。内推码仅用于原招聘页面，不在公开网站单独展示；尚未投递。" },
  { id: "minimax-referral-followup-1104", date: "2026-11-04", title: "继续跟进 Minimax 稀宇科技内推", category: "求职", note: "后天待办：检查 11 月 3 日 Minimax 投递是否成功，补充岗位/流程记录；如未投递或页面有问题，再继续处理。\n内推链接：https://vrfi1sk8a0.jobs.feishu.cn/s/KufNT74XkSk\n内推码：WK6Y2VF；尚未确认投递结果。" },
  { id: "nvidia-official-apply-1103", date: "2026-11-03", title: "投递英伟达 · 官方招聘网站", category: "求职", note: "明日待办：进入英伟达官方招聘网站，筛选适合的 AI/研究/基础设施岗位，核对资格与截止时间后投递并记录岗位名称和结果。具体岗位尚未确定，不代表已投递。\n官网：https://www.nvidia.com/en-us/about-nvidia/careers/" },
  { id: "apple-official-apply-1103", date: "2026-11-03", title: "投递苹果 · 官方招聘网站", category: "求职", note: "明日待办：进入 Apple 官方招聘网站，筛选适合的机器学习/软件/研究岗位，核对资格与截止时间后投递并记录岗位名称和结果。具体岗位尚未确定，不代表已投递。\n官网：https://jobs.apple.com/zh-cn/search" },
  { id: "nvidia-official-followup-1104", date: "2026-11-04", title: "继续处理英伟达官网投递", category: "求职", note: "后天待办：检查 11 月 3 日英伟达岗位筛选/投递是否完成；若前一天未找到合适岗位，继续筛选并记录原因和下一步。\n官网：https://www.nvidia.com/en-us/about-nvidia/careers/" },
  { id: "apple-official-followup-1104", date: "2026-11-04", title: "继续处理苹果官网投递", category: "求职", note: "后天待办：检查 11 月 3 日 Apple 岗位筛选/投递是否完成；若前一天未找到合适岗位，继续筛选并记录原因和下一步。\n官网：https://jobs.apple.com/zh-cn/search" },
  { id: "book-sydney-flight-1104", date: "2026-11-04", title: "订机票 · 北京往返悉尼", category: "生活", note: "今天待办：确定并预订北京往返悉尼机票。当前重点核对去程 12 月 4 日或 5 日、返程 12 月 11 日或 12 日的方案，并比较总价、起降时间、中转时长、行李额度、退改规则和机场交通。下单前确认姓名与护照一致；尚未购票，不把搜索页临时报价视为最终价格。" },
  { id: "flight-cz-beijing-sydney-1205", date: "2026-12-05", time: "18:30", title: "南航 CZ3100 / CZ8091 · 北京大兴 → 悉尼", category: "生活", note: "航班行程截图：2026 年 12 月 5 日 18:30 从北京大兴国际机场（PKX）出发，CZ3100 经济舱，波音 777-300，21:40 到达广州白云国际机场 T2；广州中转 3 小时 10 分，无需领取及重新托运行李。12 月 6 日 00:50 乘 CZ8091，经济舱，波音 787-9，13:20 到达悉尼金斯福德史密斯机场 T1。所有时间均为当地时间；出发前以航空公司订单和通知为准。" },
  { id: "flight-cz-sydney-beijing-1212", date: "2026-12-12", time: "09:20", title: "南航 CZ3072 / CZ3171 · 悉尼 → 北京大兴", category: "生活", note: "航班行程截图：2026 年 12 月 12 日 09:20 从悉尼金斯福德史密斯机场 T1 出发，CZ3072 经济舱，空中客车 A330，16:25 到达深圳宝安国际机场 T3；深圳中转 15 小时 5 分，无需领取及重新托运行李。12 月 13 日 07:30 乘 CZ3171，经济舱，空中客车 A330-300，10:45 到达北京大兴国际机场。所有时间均为当地时间；出发前以航空公司订单和通知为准。" },
  { id: "neurips-poster-metadata-1115", date: "2026-11-15", title: "NeurIPS 2026 Poster 内部 DDL · 更新 Topic 并上传海报", category: "学业 / 实验", note: "论文：REVERSE: Reinforcing Evidence Verification and Search for Agentic Image Geolocation。\n\n必做：登录 NeurIPS 论文海报页，进入 Event Metadata，为论文选择一个最匹配的 Topic Area。官方 Topic 截止为 11 月 15 日 AoE，即北京时间 11 月 16 日 19:59；Topic 用于分组，海报位置确定后再修改不会重新分组。\n\n内部目标：11 月 15 日同时上传网页海报和缩略图。网页海报须为横版 PNG，最大 5120 × 2880 px、10 MB；缩略图须为 PNG，最大 320 × 256 px、5 MB；两者使用实色背景。上传后可能需 1–2 小时同步，应检查页面显示是否正确。官方对网页海报上传没有统一硬截止，最晚可在展示前两小时替换，但建议至少提前一天完成。\n\n实体海报需自行打印、运输、安装和撤下；主会板面尺寸以具体海报页或会场通知为准，只能使用会方批准的固定材料。\n海报页：https://neurips.cc/virtual/2026/poster/154894\n上传页：https://neurips.cc/PosterUpload" },
  { id: "claude-registration-call-1105", date: "2026-11-05", time: "22:30", title: "与蒋惟一连麦注册 Claude", category: "生活", note: "今晚 22:30 连麦注册 Claude；结束时间、连麦平台和账号准备事项待确认。涉及验证码、密码或付款信息时由本人直接在对应页面操作，不在公开日程或聊天中记录。" },
  { id: "graduate-image-collection-1106", date: "2026-11-06", title: "去毕业生图像采集 · 上午", category: "生活", note: "明天上午去毕业生图像采集。具体时间、地点、着装要求和所需证件待确认；出发前查看学校通知并带好身份证件。" },
  { id: "pilates-lower-limb-alignment-1104", date: "2026-11-04", time: "17:30", title: "普拉提（下肢排列正位）1级", category: "生活", note: "预约状态：已预约。\n上课时间：2026 年 11 月 4 日 17:30–18:30。\n预约学校：归位瑜伽·融科馆。\n教室：普拉提团教室。\n上课教练：刘济铭–天骄。\n课程码和取消操作以原预约页面为准。" },
  { id: "lixiang-agent-assessment-1104", date: "2026-11-04", title: "完成理想汽车在线测评 · Agent 算法工程师", category: "求职", note: "已收到理想汽车 2027 校园招聘 Agent 算法工程师岗位在线测评邀请。邮件要求在收到邮件后的 3 个自然日内完成；今天先接受并检查测评入口、电脑浏览器、摄像头、手机拍照和网速要求，尽早完成并记录结果。私人测评链接、HR 邮箱和个人信息不在公开网页保存。" },
  { id: "lixiang-agent-written-test-1104", date: "2026-11-04", title: "完成理想汽车在线笔试 · Agent 算法工程师", category: "求职", note: "已通过理想汽车 2027 校园招聘 Agent 算法工程师岗位简历评估，并收到在线笔试邀请。邮件要求在收到邮件后的 3 个工作日内完成；今天先接受并检查笔试环境，尽早安排作答并记录结果。私人笔试链接、HR 邮箱和二维码不在公开网页保存。" },
  { id: "kdd-reimbursement", date: "2026-11-02", title: "报销济州岛 KDD 会议 · 打印材料并交 Y 老师", category: "学业 / 实验", status: "suggested", note: `第二周待办，暂放 11 月 2 日（周一），并非已确认预约，具体办理日可调整。\n${KDD_PRINT_PREP_NOTE}\n1. 打印整合后的这一个文件。\n2. 把材料交给 Y 老师。\n3. 等 Y 老师反馈，再按反馈补充或修改材料。\n材料清单、交接时间与反馈日期待确认。` },
  { id: "huawei-agent-contact-1102", date: "2026-11-02", title: "跟进华为 BOSS 联系人 · AI Agent 研发工程师", category: "求职", note: "11 月 2 日（周一）待办，具体时段未定：先查看 BOSS 直聘原聊天是否有新消息；若已通过微信则发送简短跟进，确认是否收到简历、岗位是否仍开放及下一步。截图显示微信交换请求与附件简历已发送，不代表已安排面试。联系人姓名、手机号和私人聊天内容不在公开网站记录。\n\nJD（据用户截图，仅录入可见内容）：\n岗位：AI Agent 研发工程师，华为校招。\n地点：北京·海淀区·西北旺。\n薪资：40–70K·16薪，以招聘方最终确认为准。\n要求：在校/应届，本科；毕业时间 2026 年–2027 年。\n标签：C/C++、大模型算法、Python。\n岗位职责可见部分：AI Agent 系统设计研发；单 Agent / Multi-Agent 架构；任务拆解、协作、状态与上下文管理、动态路由；Tool / Skill 体系；Agentic RAG。截图后续内容被遮挡，不补写。\n\n跟进时确认：所属团队与业务场景、完整 JD、校招流程和下一步；尚未实际跟进。" },
  { id: "huawei-car-bu-research-contact-1102", date: "2026-11-02", title: "若 BOSS 无消息：联系华为车 BU 研究部 HR", category: "求职", note: `11 月 2 日（周一）条件待办：先检查 BOSS 直聘原联系人；若没有实质回复，再联系智能汽车解决方案研究部 HR。截图显示好友验证已通过，HR 表示欢迎投递；不代表已投递或进入面试。\n\n沟通重点：说明 2027 届应届身份和真实研究/项目方向，询问匹配岗位、岗位编号、工作地点、团队方向及校招下一步。\n研究方向据宣传页：智驾大模型、Agentic AI、座舱大模型、多模态感知与低时延高可靠控制；基础层含 AI 基础模型、AI 系统架构与 AI 安全；底层含训练/推理加速、AI Infra 与数据科学。\n岗位方向可重点询问：AI 模型工程师/研究员（大模型、后训练与强化学习、Agent、评测）、AI Infra 工程师/研究员（AI 训练系统、AI 技术应用）。工作地点列有上海、杭州、深圳、东莞、北京等，具体以岗位为准。\n官网投递：PC 端进入华为招聘官网，选择“校园招聘—应届生”；宣传页要求意向部门选择“智能汽车解决方案BU—智能驾驶解决方案BU研发管理部”。\n${HUAWEI_CAREER_URL}\nHR 姓名、微信和二维码不在公开网站记录。` },
  { id: "dji-online-exam-1102", date: "2026-11-02", time: "19:00", title: "DJI 大疆校招在线笔试 · 媒体算法类", category: "求职", note: "邮件邀请：DJI 大疆 2027“拓疆者”校园招聘在线考试。试卷名称：媒体算法类试题。\n考试时间：2026 年 11 月 2 日（周一）19:00–20:00，北京时间；考试时长 60 分钟。\n收到通知后即可登录进行设备调试和考前练习；务必提前登录，熟悉系统并完成设备准备、调试。\n考试平台：赛码在线考试系统。个人登录入口、账号和密码见原邮件，不在公开网页保存。" },
  { id: "neurips-camera-ready-2026", date: "2026-11-07", time: "19:59", title: "NeurIPS 2026 camera-ready DDL · 11.6 AoE", category: "学业 / 实验", note: "邮件通知：最终 camera-ready 版本须于 November 6 (AoE) 前在 OpenReview author console 提交。\nAoE 为 UTC−12：2026 年 11 月 6 日 23:59:59 对应北京时间 2026 年 11 月 7 日 19:59:59；日程按北京时间记为 11 月 7 日 19:59。\n提前检查最终版本，在作者控制台上传并确认提交成功，避免临近截止时操作。具体要求以邮件及作者控制台为准。\nOpenReview：https://openreview.net/" },
  { id: "neurips-camera-ready-progress-1102", date: "2026-11-02", title: "NeurIPS camera-ready 进度 · 梳理剩余修改", category: "学业 / 实验", note: "列出尚未完成的正文、实验、图表、引用和格式修改，标注负责人及阻塞项；记录今天实际完成内容。具体要求以 NeurIPS 通知和 OpenReview author console 为准，尚未视为完成。" },
  { id: "neurips-camera-ready-progress-1103", date: "2026-11-03", title: "NeurIPS camera-ready 进度 · 正文与实验核对", category: "学业 / 实验", note: "检查正文修改与实验结果是否一致，核对结论有没有超出证据；记录待补实验、待确认数字和合作者反馈。尚未视为完成。" },
  { id: "xiaohongshu-kv-cache-study-1103", date: "2026-11-03", title: "看小红书 KV Cache 科普短视频 · 学习原理", category: "学业 / 实验", note: "今天待办：在小红书看关于 KV Cache 的科普短视频，重点理解 Transformer 自回归推理中 Key/Value 的缓存与复用、prefill 和 decode 阶段的区别，以及显存占用与推理延迟的权衡。看完后用自己的话记录核心原理和仍不清楚的问题；尚未完成。" },
  { id: "heix-job-experience-comment-1103", date: "2026-11-03", title: "看黑X求职经验贴 · 发布表达困惑的评论", category: "求职", note: "今天待办：在黑X上阅读找工作相关经验贴，结合自己的求职情况梳理真正困惑的地方，再发布一条礼貌、具体、真实表达困惑的评论。不要公开个人联系方式、账号信息或其他敏感信息；尚未阅读或发布。" },
  { id: "follow-up-bytedance-ta-michael-zhao-1103", date: "2026-11-03", title: "跟进字节招聘 TA Michael Zhao · 询问 AI 岗位", category: "求职", note: "今天待办：联系字节跳动招聘 TA Michael Zhao，结合自己的背景询问 2027 届校招机会及合适的 AI 方向。其公开招聘信息涉及大模型算法、多模态生成、Agentic RL；个人简介还列出 AIGC 图像与视频生成、Agent SFT、多模态内容理解、Agent 开发和推理加速等方向。沟通后记录岗位、资格与下一步；尚未发送或收到回复。微信号等私人联系方式不在公开页面保存。" },
  { id: "core-notes-confusion-discussion-1103", date: "2026-11-03", title: "核心事项：查看手机《手记》里的困惑并深入探讨", category: "生活", note: "今天非常核心的重要环节：打开手机《手记》，逐项查看此前记录的困惑，选出最关键的问题进行深入探讨，并记录新的理解、仍未解决之处和可执行的下一步。手记原文及私人内容不在公开页面保存；尚未开始。" },
  { id: "continue-ddp-fsdp-study-1103", date: "2026-11-03", title: "继续学习并攻克 DDP 与 FSDP", category: "学业 / 实验", note: "今天继续学习 DDP 与 FSDP：结合已有笔记和资料，梳理两者在参数、梯度与优化器状态同步或分片上的差异，重点攻克仍不清楚的机制、通信流程和实际使用问题；用自己的话记录结论、待验证点与下一步实验。尚未完成。" },
  { id: "huawei-afternoon-discussion-1103", date: "2026-11-03", time: "15:30", title: "与华为人员线上沟通交流", category: "求职", note: "今天下午 15:30–16:30 线上交流。提前整理个人背景、研究方向、对岗位或团队的关键问题；交流后记录对方介绍、岗位匹配、待补材料与下一步。会议平台、会议 ID、口令、邮箱和私人联系方式不在公开页面保存。" },
  { id: "taikang-hr-contact-1103", date: "2026-11-03", title: "联系泰康 HR · 面试预计一至两周后安排", category: "求职", done: true, note: "今天已联系泰康 HR。HR 反馈预计一至两周后再约面试；当前尚未确认具体日期、时间、形式或面试轮次，后续留意通知并及时确认。联系人姓名和私人联系方式不在公开页面保存。" },
  { id: "taikang-online-interview-1122", date: "2026-11-22", time: "13:00", title: "泰康科技线上面试 · 13:00–13:30 时间窗口", category: "求职", note: "已确认可以参加 2026 年 11 月 22 日（周日）下午的线上面试。HR 提供的安排时间窗口为 13:00–13:30（北京时间）；具体开始时间与面试时长以后续通知为准。岗位、面试轮次和平台尚未提供，提前检查网络、摄像头与麦克风，并留意原沟通渠道的面试入口。联系人姓名、私人链接及聊天原文不在公开页面保存。" },
  { id: "resume-microsoft-tencent-reapply-1122", date: "2026-11-22", title: "加班更新简历：补充微软新工作，再投腾讯", category: "求职", note: "周日加班改出一版包含微软新工作经历的简历，再重新投递腾讯。先核对实际贡献与成果，避免写入保密信息；完成简历后确认目标岗位与重新投递规则，投递后记录实际状态。具体时间与岗位未定，尚未完成简历修改或重新投递；简历内容及工作细节不在公开页面保存。" },
  { id: "wjy-salary-discussion-1122", date: "2026-11-22", title: "和 wjy 讨论工作谈薪问题", category: "求职", note: "周日与 wjy 讨论工作谈薪问题，梳理关心的问题与沟通思路；具体时间和方式待确认，讨论后记录结论与下一步。尚未讨论；私人薪资信息及沟通原文不在公开页面保存。" },
  { id: "ceus-paper-revision-discussion-1125", date: "2026-11-25", title: "CEUS 论文返修 · 处理和讨论", category: "学业 / 实验", note: "周三处理并讨论 CEUS 论文返修：梳理审稿意见、待修改内容与需要讨论的问题，记录讨论结论和后续修改安排。具体时间、讨论对象及返修截止日期尚未提供；尚未完成处理或讨论。论文内容和审稿意见原文不在公开页面保存。" },
  { id: "huawei-interview-1125", date: "2026-11-25", title: "华为面试 · 时间待补充", category: "求职", note: "周三参加华为面试。具体时间、岗位、面试轮次与形式尚未提供，后续按邀请通知补充；提前准备项目经历与相关问题，并核对面试安排。尚未参加；私人面试链接和联系方式不在公开页面保存。" },
  { id: "pilates-strength-curve-1121", date: "2026-11-21", time: "18:00", title: "小-普拉提（力量曲线）2级 · 待预约", category: "生活", status: "tentative", note: "拟参加 2026 年 11 月 21 日（周六）18:00–19:00 的健身课（北京时间）。场馆：归位瑜伽·环宇荟馆；教室：教室1；教练：张凌薇-凌薇。截图显示“去预约”，不代表预约成功；先核对当天课程、名额与取消规则并完成预约，再确认出发安排。" },
  { id: "jwy-business-session-1121", date: "2026-11-21", title: "和 jwy 一起搞事业", category: "求职", note: "周六和 jwy 一起搞事业；具体时间、地点、讨论主题及产出待双方确认，不预设已有进展。" },
  { id: "apple-resume-apply-1121", date: "2026-11-21", title: "投简历 Apple", category: "求职", note: "周六待办：确认 Apple 的目标岗位、地点、申请资格和正式投递入口，准备对应简历，投递后记录实际状态。具体岗位和入口尚未提供，当前尚未投递。" },
  { id: "nvidia-neurips-register-1121", date: "2026-11-21", title: "报名 NVIDIA · NeurIPS Researcher Celebration", category: "学业 / 实验", note: `周六待办：通过下方 Luma 活动页申请报名，提交后留意主办方审核结果；尚未报名或获批。\n官方页面：NVIDIA Researcher Celebration at NeurIPS；活动时间为 2026 年 12 月 10 日 18:00–22:00，GMT+11（悉尼当地时间），地点 Hay Street Market。这是活动时间，不是周六报名任务的时间；行前再次核对页面与确认邮件。\n${NVIDIA_CELEBRATION_URL}` },
  { id: "naiveai-talent-apply-1121", date: "2026-11-21", title: "投递 NaiveAI · N次方人才计划", category: "求职", note: "周六待办：核验 NaiveAI「N次方人才计划」的官方申请入口与资格，准备简历和代表作品后投递。截图说明面向应届毕业生及实习生，强调 AI 协作、自驱力和判断力；研究者负责方向、约束与判断，AI 协助写代码、跑实验和分析结果。截图未显示投递网址或邮箱，不自行补写；当前尚未投递。" },
  { id: "modelbest-llm-intern-video-interview-1113", date: "2026-11-13", time: "11:00", title: "面壁智能视频面试 · 语言大模型算法实习生", category: "求职", note: "已收到面试邀请。面试形式：飞书视频面试；时间：2026 年 11 月 13 日 11:00（北京时间，GMT+08:00）。提前 10 分钟检查网络、麦克风和摄像头，并从原邮件进入私人面试链接；链接和 HR 联系方式不在公开页面保存。" },
  { id: "shanghai-ai-lab-agent-posttraining-original-1116", date: "2026-11-16", time: "15:00", title: "上海人工智能实验室视频面试 · 原邀约待确认", category: "求职", status: "tentative", note: "11 月 12 日收到的原邀约：上海人工智能实验室【校招】Agent 后训练算法青年研究员（智能体系中心），视频面试时间为 2026 年 11 月 16 日 15:00（北京时间，GMT+08:00）。11 月 16 日收到的最新邀请将同一岗位安排在 11 月 18 日 15:00；这条保留为今天的日程记录，是否已改期需以最新邮件或 HR 确认为准。私人面试链接、HR 电话与联系方式不在公开页面保存。" },
  { id: "shanghai-ai-lab-agent-posttraining-interview-1116", date: "2026-11-20", time: "16:00", title: "上海人工智能实验室视频面试 · Agent 后训练算法青年研究员", category: "求职", note: "已收到上海人工智能实验室【校招】Agent 后训练算法青年研究员（智能体系中心）职位的视频面试邀请。最新安排时间：2026 年 11 月 20 日（周五）16:00（北京时间，GMT+08:00）。使用飞书视频面试；提前 10 分钟检查网络、麦克风、摄像头并确认飞书可用。私人面试链接与 HR 联系方式不在公开页面保存。" },
  { id: "tiktok-technical-talk-tsinghua-1126", date: "2026-11-26", time: "15:00", title: "TikTok 技术交流讲座 · 清华 · 15:00 签到", category: "学业 / 实验", note: "海报活动时间为 11 月 26 日（周四）15:30；按当前日程年份记为 2026 年，时间按清华线下活动所在地北京时间安排。15:00–15:30 签到，15:30–16:00 主题分享一《从模型到应用：原生多模态与 Agentic 推荐探索》，16:00–16:30 主题分享二《大模型的能力边界：从视频理解到 GUI Agent 与 AutoResearch》，16:30–17:30 自由交流。\n地点：清华大学学生职业发展指导中心东风汽车厅。分享嘉宾：李岩、辛蕾。\n海报说明不限年级、不限专业，需扫描原海报报名二维码；报名后可按海报指引扫码进群。可携带简历到现场，分享结束后可与技术人员、业务 HR 交流。尚未报名或确认入场，行前核对报名结果及校园入校要求；不在公开页面保存报名个人信息或群二维码。" },
  { id: "dongchedi-llm-video-interview-1130", date: "2026-11-30", time: "11:00", title: "懂车帝视频面试 · 大模型算法工程师（LLM）", category: "求职", note: "已收到懂车帝大模型算法工程师（LLM）-校招【27届】职位的视频面试邀请。时间：2026 年 11 月 30 日（周一）11:00，北京时间（GMT+08:00）；结束时间未提供。考察通用业务问题、过往项目经历，以及代码实操中的编码功底、工程落地、问题排查、算法基础、代码规范和业务逻辑实现能力；同时关注价值观与软性技能。提前检查电脑、网络、摄像头、麦克风与编程环境，从原邮件进入飞书面试。如需改期，邮件要求提前 1 天联系 HR；私人面试链接和联系方式不在公开页面保存。" },
  { id: "dongchedi-llm-video-interview-1123", date: "2026-11-23", time: "14:00", title: "懂车帝视频面试 · 大模型算法工程师（LLM）", category: "求职", note: "已收到懂车帝大模型算法工程师（LLM）-校招【27届】职位的视频面试邀请。时间：2026 年 11 月 23 日（周一）14:00，北京时间（GMT+08:00）；结束时间未提供。考察通用业务问题、过往项目经历，以及代码实操中的编码功底、工程落地、问题排查、算法基础、代码规范和业务逻辑实现能力；同时关注价值观与软性技能。提前检查电脑、网络、摄像头、麦克风与编程环境，从原邮件进入飞书面试；私人面试链接和 HR 联系方式不在公开页面保存。" },
  { id: "dongchedi-llm-video-interview-1117", date: "2026-11-17", time: "15:00", title: "懂车帝视频面试 · 大模型算法工程师（LLM）", category: "求职", note: "已收到懂车帝大模型算法工程师（LLM）-校招【27届】职位的新一场视频面试邀请。时间：2026 年 11 月 17 日 15:00（北京时间，GMT+08:00）。考察内容包括通用业务问题、过往项目经历、代码实操、算法基础、代码规范、业务逻辑实现，以及价值观和软性技能。提前准备电脑与编程环境；私人面试链接和 HR 联系方式不在公开页面保存。" },
  { id: "alibaba-token-foundry-interview-1119", date: "2026-11-19", time: "17:00", title: "阿里巴巴 Token Foundry 视频面试 · 大模型后训练", category: "求职", note: "已收到阿里巴巴校园招聘视频面试通知。面试职位：算法工程师-大模型后训练（Post-training）；面试部门：Token Foundry-Token Foundry-集团合版；时间：2026 年 11 月 19 日 17:00（北京时间）。提前准备电脑、摄像头、麦克风和稳定网络，并从原邮件进入面试间；私人入口、电话和邮箱不在公开页面保存。" },
  { id: "neurips-camera-ready-progress-1104", date: "2026-11-04", title: "NeurIPS camera-ready 进度 · 图表、引用与格式", category: "学业 / 实验", note: "逐项检查图表编号和正文引用、参考文献、公式与版式；同时对照官方 camera-ready 要求，记录未解决问题。尚未视为完成。" },
  { id: "book-fitness-class-1104", date: "2026-11-04", title: "预约一节周三 / 周四的健身课", category: "生活", note: "周三待办：查看 11 月 4 日（周三）或 11 月 5 日（周四）的可约课程，选择时间合适的一节健身课并完成预约。课程类型、场馆和具体时间尚未确定，不代表已经预约成功。" },
  { id: "neurips-camera-ready-progress-1105", date: "2026-11-05", title: "NeurIPS camera-ready 进度 · 完整编译与通读", category: "学业 / 实验", note: "生成完整版本并通读，检查缺图、交叉引用、排版、明显错字和 PDF 可读性；将问题汇总为提交前清单。尚未视为完成。" },
  { id: "neurips-camera-ready-progress-1106", date: "2026-11-06", title: "NeurIPS camera-ready 进度 · 合作者确认与预提交", category: "学业 / 实验", note: "汇总合作者最终反馈，确认作者信息和提交材料；在 OpenReview author console 检查上传入口，尽量完成预提交或最终候选版本，避免拖到截止前。尚未视为提交成功。" },
  { id: "dongchedi-llm-video-interview-1106", date: "2026-11-06", time: "14:00", title: "懂车帝视频面试 · 大模型算法工程师（LLM）", category: "求职", note: "已收到面试邀请：大模型算法工程师（LLM）-校招【27届】。面试形式为视频面试，时间为 2026 年 11 月 6 日 14:00（北京时间，GMT+08:00）；结束时间未提供。提前检查设备、网络和摄像头，并从原邮件进入私人面试链接；链接不在公开网页保存。" },
  { id: "agent-role-senior-jd-outreach-1106", date: "2026-11-06", title: "Last dance？联系实验学长 · 询问 Agent 岗位", category: "求职", note: "周五待办：先把常见的字节跳动与 TikTok（TT）相关 JD 找出来阅读，重点看 Agent / 大模型方向的职责、要求与自身匹配点；再整理一句简洁、礼貌的信息发给实验学长，询问是否了解 Agent 相关岗位或团队机会。尚未查看 JD，也未发送消息；私人联系方式不在公开页面保存。" },
  { id: "neurips-camera-ready-progress-1107", date: "2026-11-07", title: "NeurIPS camera-ready 进度 · 最终检查并确认提交", category: "学业 / 实验", note: "今天北京时间 19:59:59 截止。核对最终 PDF、页面上的作者与材料信息，上传后确认系统显示提交成功并保存回执；不要只以本地文件完成作为提交完成。" },
  { id: "train-g105-beijing-shenyang-1107", date: "2026-11-07", time: "08:55", title: "G105 · 北京朝阳 → 沈阳北", category: "生活", note: "已购票。2026 年 11 月 7 日（周六）08:55 从北京朝阳站出发，11:24 到达沈阳北站；车次 G105，预计行程 2 小时 29 分。出发前核对检票口、身份证件和车站交通。" },
  { id: "neurips-camera-ready-progress-1108", date: "2026-11-08", title: "NeurIPS camera-ready 进度 · 确认状态并归档回执", category: "学业 / 实验", note: "截止已过：检查 OpenReview author console 中的最终提交状态，归档最终 PDF、提交时间和回执。此提醒不代表已经按时提交；若状态异常，按官方渠道处理。" },
  { id: "kdd-bytedance-hiring-outreach-1109", date: "2026-11-09", title: "联系两位 KDD 字节同行和周姐 · 询问是否招人", category: "求职", note: "下周一待办：不预设结果，分别礼貌联系之前 KDD 开会时加到的两位字节跳动同行，以及周姐，询问他们所在团队或熟悉的团队近期是否招聘，并了解适合的岗位方向。根据实际回复记录下一步；三人均尚未联系，私人联系方式不在公开页面保存。" },
  { id: "bytedance-advancement-plan-1117", date: "2026-11-21", title: "周末研究：字节流程如何推进 · 联系人表与 reconnect 对策", category: "求职", note: "本周末先研究并形成行动方案，不代表已有新进展或已完成联系。联系人姓名、微信号和聊天原文只在私人 Google Sheets 中整理，不写入公开网页。\n\n第一步｜盘点微信联系人\n把此前微信里与字节 / TikTok 机会有关的人全部列出，包括广告方向 HR / TA、实验学长、KDD 认识的同行、周姐及其他可能联系人。每行记录：联系人代号、认识渠道与关系强度、公司 / 团队、可推进职位及 JD、地点与招聘批次、上次联系时间和上下文、当前状态。\n\n第二步｜评估职位匹配\n对每个“联系人 × 职位”组合按 1–5 分评估匹配程度，并写证据：研究方向、Agent / 大模型 / 多模态 / 后训练 / 推理加速能力、工程栈、项目贡献和量化结果。另列硬性缺口、待补材料、流程风险和是否值得优先推进，筛出 2–3 个高优先级组合。\n\n第三步｜逐个设计 reconnect 对策\nA. 关系较强且岗位高匹配：带具体 JD 和一句话匹配依据，询问团队现状、合适对接人或是否方便转交简历。\nB. 曾有交流但较久未联系：先用共同经历恢复上下文，简短更新近况，再提出一个低负担、可明确回答的问题。\nC. 关系较弱或岗位不确定：先做信息咨询，不直接要求内推；请对方判断方向或推荐更合适的团队。\n每条消息采用“共同上下文 → 近况更新 → 为什么找对方 → 一个具体小请求 → 给对方退出空间”的结构，避免群发模板。\n\n第四步｜建立推进节奏\n为每个人写好消息草稿、发送日期、期望结果和下一步；无回复时至少等待 5–7 个工作日再礼貌跟进一次，仍无回复则暂停。最终形成私人推进表：联系人代号 / 职位 / 匹配分 / 证据 / 关系强度 / 当前状态 / reconnect 策略 / 发送时间 / 跟进节点 / 结果。工作表入口见事项下方链接。" },
  { id: "review-for-alibaba-interview-1118", date: "2026-11-18", title: "按照复习计划复习明天的面试", category: "求职", note: "按已有复习计划逐项准备 11 月 19 日 17:00 的阿里巴巴 Token Foundry 大模型后训练面试，标记已完成内容和仍薄弱的部分。重点回到计划本身，不临时扩张范围；结束前确认项目讲述、核心知识、代码环境、面试设备和明天的时间安排。尚未完成复习。" },
  { id: "withdraw-aud-campus-bank-1119", date: "2026-11-19", title: "去学校里的银行取澳元", category: "生活", note: "明天去学校里的银行取澳元。出发前确认网点营业时间、是否需要预约、澳元现钞库存、可取金额、汇率与手续费，并带好身份证件、银行卡及银行要求的材料；取款金额尚未提供，不自行补写。" },
  { id: "review-step-3-5-technical-report-1117", date: "2026-11-17", title: "复盘 Step 3.5 技术报告", category: "学业 / 实验", note: "重新通读 Step 3.5 技术报告，按问题定义、方法与关键设计、实验和证据、主要结论、局限与遗留问题整理复盘。标出仍不理解或证据不足的地方，最后用自己的话写一版可口述的要点和下一步；此项尚未完成。" },
  { id: "select-paper-to-reproduce-1117", date: "2026-11-17", title: "选一篇要复现的论文", category: "学业 / 实验", note: "从当前候选论文中选定一篇作为复现目标。比较与现有研究的相关性、代码与数据可得性、环境和算力要求、评测是否清晰、预期复现周期及失败风险。最终记录论文、代码仓库、依赖、首个可验证里程碑和选择理由；尚未完成选择。" },
  { id: "research-gui-code-agent-opd-1117", date: "2026-11-17", title: "继续调研 GUI Agent / Code Agent 的 OPD 工作", category: "学业 / 实验", note: "继续调研 GUI Agent / Code Agent 方向的 OPD 工作，不预设 OPD 的具体展开或已有结论。重点比较问题定义、环境与动作空间、数据和轨迹来源、训练信号、评测基准、代表性方法及与当前工作的关系。整理一张工作对照表，并列出最值得继续验证的问题和候选切入点；尚未完成。" },
  { id: "money-meeting-notes-1102", date: "2026-11-02", title: "整理昨天搞钱开会的笔记", category: "求职", note: "整理 11 月 1 日会议记录：参与者与背景、讨论的机会/岗位、关键信息、待核实事项、可执行的下一步和后续联系人。只记录已确认内容，未知信息标为待补充；尚未整理。" },
  { id: "pilates-strap-control-1102", date: "2026-11-02", time: "17:30", title: "普拉提（肩带灵活控制）1级", category: "生活", note: "预约状态：已预约。\n上课时间：2026 年 11 月 2 日 17:30–18:30。\n预约学校：归位瑜伽·融科馆。\n教室：普拉提团教室。\n上课教练：雷凤茜–岚岚。\n课程码和取消操作以原预约页面为准。" },
  { id: "amh-check-time-1103", date: "2026-11-03", title: "与实验学姐约查 AMH 的时间", category: "生活", note: "联系实验学姐，约定查 AMH 的具体时间、地点和注意事项；当前尚未确定预约时间。" },
  { id: "kalodata-ai-selection-1106", date: "2026-11-06", title: "Kalodata AI 选品", category: "求职", note: "周五待办：整理 Kalodata AI 选品相关机会、岗位/合作信息和下一步沟通材料；具体要求与产出待确认，尚未完成。" },
  { id: "funplus-agent-apply-1102", date: "2026-11-02", title: "投递 FunPlus · 27 校招 AI Agent 工程师", category: "求职", note: `周一待办，具体时段未定；先核验资格和开放状态，再投递。\nBOSS 列表可见：FunPlus；岗位标题“27校招-AI Agent 工程师-多…”（后半段截断）；上海；在校/应届，本科；校招标签。\nJD：${campusJdUrls["funplus-agent-apply-1102"]}\n完整职责、毕业时间窗口、岗位是否仍开放待确认，不补写隐藏内容。核对简历中的真实项目贡献，符合条件后投递并记录实际结果；尚未投递。` },
  { id: "xiaomi-agent-harness-apply-1102", date: "2026-11-02", title: "投递小米 · Agent Harness 研发工程师（校招）", category: "求职", note: `周一待办，具体时段未定；先核验资格和开放状态，再投递。\nBOSS 列表可见：小米；岗位标题“Agent Harness 研发工程师…”（后半段截断）；北京；在校/应届，本科；校招标签。\nJD：${campusJdUrls["xiaomi-agent-harness-apply-1102"]}\n具体校招批次、毕业时间窗口、完整职责和岗位是否仍开放待确认。核对 Agent 工程/平台相关真实项目贡献，符合条件后投递并记录实际结果；尚未投递。` },
  { id: "meriton-cancellation-policy-1116", date: "2026-11-16", title: "住宿改为 Meriton Sydney Airport · 核对订单", category: "生活", note: "当前住宿方案已改为 Meriton Suites Sydney Airport，地址 200 Coward St, Mascot NSW 2020。\n房型截图：两卧室套房，2 张特大床，最多 4 人，约 74 平方米，1–8 层，带阳台、厨房、室内洗衣、无限 Wi-Fi、制冷与供暖；页面会员价为 2,355 澳元，共 6 晚，含消费税。\n页面显示入住前一天 15:00 前可免费取消、预订需信用卡担保；是否已完成预订、实际床型、入住退房时间和最终取消条款必须以订单确认页为准。订单号及个人信息不在公开网站保存。" },
  { id: "meriton-cancellation-node-1205", date: "2026-12-05", time: "12:00", title: "暂定节点：Meriton 免费取消截止 · 悉尼 15:00 AEDT / 北京 12:00", category: "生活", status: "tentative", note: "按 12 月 6 日入住及房型页“入住前一天 15:00 前免费取消”推算，暂记悉尼当地时间 12 月 5 日 15:00（AEDT），对应北京时间 12:00。必须以订单确认页的日期、时区和费用条款为准，建议提前一天完成决定。" },
  { id: "meriton-checkin-1206", date: "2026-12-06", time: "15:00", title: "入住 Meriton Suites Sydney Airport · 两卧室套房", category: "生活", note: "当前方案：2026 年 12 月 6 日入住、12 月 12 日退房，共 6 晚。地址：200 Coward St, Mascot NSW 2020。\n航班 13:20 抵达悉尼 T1；预留入境、取行李和机场交通后，预计 15:00 左右到店，实际入住时间以酒店确认为准。\nMascot Station 步行约 8 分钟 / 450 米；前往 ICC Sydney 约 32 分钟，歌剧院约 35–45 分钟，Bondi Beach 约 45–60 分钟，Taronga Zoo 约 50–65 分钟，Long Reef 约 75–95 分钟。上述均为公共交通估计，出发时查看实时导航。" },
  { id: "meriton-checkout-flight-1212", date: "2026-12-12", time: "05:45", title: "Meriton 退房 · 前往悉尼 T1 乘返程航班", category: "生活", note: "返程航班 09:20 从悉尼国际航站楼 T1 出发。建议约 05:45 退房并优先打车，目标 06:20 前抵达 T1，预留国际航班值机、托运和安检时间。具体退房规定、车辆时间和航班状态需前一晚再次确认。" },
  { id: "wiml-neurips-sydney-1208", date: "2026-12-08", time: "08:00", title: "WiML Workshop · 悉尼 · 开始时间待确认", category: "学业 / 实验", status: "tentative", note: "21st Women in Machine Learning Workshop，2026 年 12 月 8 日，ICC Sydney。主题包括技术分享、poster、mentoring 和学术/工业界职业交流；重点支持女性与非二元性别研究者，报名页欢迎 ML 社群各阶段、各方向参与者。\n\n时间存在来源差异：NeurIPS 悉尼官方日程为 08:00–17:00；Luma 为 09:00–17:00 GMT+11（AEDT），描述仍称具体时间待公布。当前仅暂按较早的官方 08:00 排程，不能视为最终开始时间；对应北京时间为 05:00/06:00–14:00。NeurIPS 会场名为 Grand Ballroom 1，Luma 写 Grand Ballroom B1，需确认房间命名。\n\n主办方要求 NeurIPS Conference Sessions & Tutorials 完整票及 WiML 参与登记；参与表免费不等于主会免票。尚未报名或确认入场。行前确认开始时间、房间及名额，并避开本人论文展示。\n悉尼报名：https://luma.com/4qq0pvil\n官方日程：https://neurips.cc/virtual/2026/affinity-event/137772\n主办方：https://sites.google.com/wimlworkshop.org/wimlworkshopneurips2026/home\n信息核验日期：2026-11-20。" },
].map(task => ({ time: "", status: "planned", done: false, ...task }));

const calendarSnapshot = [
  { uid: "D91300D7-5347-4941-8E09-446E3001DBB9", calendar: "朋友", title: "PARTY XL dress code", start: "2026-11-06T21:00:00+08:00", end: "2026-11-06T23:00:00+08:00", allDay: false, notes: "", category: "生活" },
  { uid: "16A9FE21-4672-43C3-BB29-43991F9D9348", calendar: "个人", title: "携程面试", start: "2026-10-26T19:00:00+08:00", end: "2026-10-26T20:00:00+08:00", allDay: false, notes: "试试蓝色眼影？", taskId: "ctrip" },
  { uid: "25BDF481-98AE-46CC-9321-5C19DC93A76D", calendar: "个人", title: "实验北京校友会", start: "2026-11-01T13:00:00+08:00", end: "2026-11-01T17:00:00+08:00", allDay: false, notes: "北京市朝阳区 正大中心 南塔18层", taskId: "alumni-welcome", discrepancy: "日历时间为 13:00—17:00；以你提供的活动流程为准：13:00 签到，13:30—17:30 交流，17:30—20:00 聚餐。" },
  { uid: "FA5231E4-BC69-4FF4-BEC1-CDA48C751B99", calendar: "工作", title: "Apple清华宣讲", start: "2026-10-29T19:00:00+08:00", end: "2026-10-29T20:00:00+08:00", allDay: false, notes: "", taskId: "apple" },
  { uid: "29EE7DA6-EF43-469E-8910-11A99D062C6C", calendar: "工作", title: "开题答辩", start: "2026-10-26T00:00:00+08:00", end: "2026-10-29T00:00:00+08:00", allDay: true, notes: "", taskId: "defense", discrepancy: "日历为 10.26—10.28 全天跨日标记；保留你确认的 10.28 14:00 答辩，不重复添加全天事项。" },
  { uid: "D1431B25-32E3-4EF8-801A-EB9CD98FA07E", calendar: "工作", title: "重启LC", start: "2026-11-01T00:00:00+08:00", end: "2026-11-03T00:00:00+08:00", allDay: true, notes: "", category: "求职" },
  { uid: "1AC5CD55-4C93-42E8-9117-7780A7345AE5", calendar: "工作", title: "打印开题报告", start: "2026-10-26T00:00:00+08:00", end: "2026-10-28T00:00:00+08:00", allDay: true, notes: "", taskId: "print-report", discrepancy: "日历为 10.26—10.27 全天跨日标记；保留你确认的 10.27 打印 7 份。" },
  { uid: "BEC32F75-B5A8-4A9B-9CD0-E004A7CC626A", calendar: "创意", title: "注册Neurips 签证 机票", start: "2026-10-23T00:00:00+08:00", end: "2026-10-31T00:00:00+08:00", allDay: true, notes: "10.22 10.23 连发两封表单追问", category: "签证" },
  { uid: "12A0B1CE-F344-47A8-B0A3-8064A5D254BA", calendar: "大麦", title: "H 生日", start: "2026-10-29T00:00:00+08:00", end: "2026-10-30T00:00:00+08:00", allDay: true, notes: "", category: "生活" },
  { uid: "5E5F1DD8-7484-4223-B338-F755E9FADABE", calendar: "中国大陆节假日", title: "立冬", start: "2026-11-07T00:00:00+08:00", end: "2026-11-08T00:00:00+08:00", allDay: true, notes: "", category: "生活" },
];

const element = id => document.getElementById(id);
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
const isDate = value => dates.some(day => day.iso === value);
function validState(value) {
  if (!value || ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108].includes(value.version) || !Array.isArray(value.tasks) || value.tasks.length > 2000 || !value.days || typeof value.days !== "object" || Array.isArray(value.days)) return false;
  if (value.core40 !== undefined && (!Array.isArray(value.core40) || value.core40.length > 40 || new Set(value.core40).size !== value.core40.length || !value.core40.every(id => coreProblems.some(problem => problem.id === id)))) return false;
  const ids = new Set();
  for (const task of value.tasks) {
    if (!task || typeof task.id !== "string" || !/^[a-zA-Z0-9-]{1,100}$/.test(task.id) || ids.has(task.id) || !isDate(task.date) || typeof task.title !== "string" || !task.title.trim() || task.title.length > 160 || !categories.includes(task.category) || !Object.hasOwn(statuses, task.status) || typeof task.done !== "boolean" || typeof task.note !== "string" || task.note.length > 2000 || typeof task.time !== "string" || (task.time !== "" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(task.time)) || (task.sourceUrl !== undefined && (typeof task.sourceUrl !== "string" || !/^https:\/\/[^\s]+$/.test(task.sourceUrl)))) return false;
    ids.add(task.id);
  }
  return Object.entries(value.days).every(([date, note]) => isDate(date) && note && typeof note === "object" && typeof note.flight === "boolean" && typeof note.flightNote === "string" && (note.hotelCheck === undefined || typeof note.hotelCheck === "boolean") && (note.hotelNote === undefined || typeof note.hotelNote === "string") && typeof note.note === "string");
}
let state = { version: 2, tasks: seedTasks, days: {} };
let storageWarning = "";
let needsMigration = false;
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (!validState(parsed)) throw new Error("Invalid saved data");
    state = parsed;
    if (state.version === 1) {
      const existingIds = new Set(state.tasks.map(task => task.id));
      state.tasks.push(...seedTasks.filter(task => task.id.startsWith("alumni-") && !existingIds.has(task.id)));
      state.version = 2;
      needsMigration = true;
    }
  }
} catch { storageWarning = "本地数据无法读取，当前显示初始计划；原数据未被自动覆盖。可尝试恢复备份。"; }
if (!storageWarning && state.version === 2) {
  for (const event of calendarSnapshot) {
    const start = new Date(event.start);
    const end = new Date(event.end);
    const formatDate = value => new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit" }).format(value);
    const range = event.allDay ? `${formatDate(start)}—${formatDate(new Date(end.getTime() - 1))} 全天` : `${formatDate(start)} ${event.start.slice(11, 16)}—${event.end.slice(11, 16)}`;
    const note = [`Mac 日历 · ${event.calendar} / ${event.title}`, range, event.notes ? `日历备注：${event.notes}` : "", event.discrepancy || ""].filter(Boolean).join("\n");
    if (event.taskId) {
      const task = state.tasks.find(item => item.id === event.taskId);
      if (task) {
        if (event.taskId === "apple" && task.date === "2026-10-29" && task.time === "") task.time = "19:00";
        const original = seedTasks.find(item => item.id === event.taskId);
        if (event.taskId === "apple" && task.note === original.note) task.note = "日历记录 19:00—20:00；出门前带好英文简历并核对入校要求，具体场地待确认。";
        task.note = `${task.note}${task.note ? "\n\n" : ""}${note}`;
      }
      continue;
    }
    for (const day of dates) {
      const dayStart = new Date(`${day.iso}T00:00:00+08:00`);
      const dayEnd = new Date(dayStart.getTime() + 86400000);
      if (start >= dayEnd || end <= dayStart) continue;
      const id = `mac-${event.uid}-${day.iso}`;
      if (!state.tasks.some(task => task.id === id)) state.tasks.push({ id, date: day.iso, time: event.allDay ? "" : event.start.slice(11, 16), title: `${event.title}${event.allDay ? " · 全天" : ""}`, category: event.category, status: "planned", done: false, note });
    }
  }
  state.version = 3;
  needsMigration = true;
}
if (!storageWarning && state.version === 3) {
  const party = state.tasks.find(task => task.id === "mac-D91300D7-5347-4941-8E09-446E3001DBB9-2026-11-06");
  if (party) {
    party.title = "「一万零一夜」派对 · 庆祝出生第 10001 天";
    const invitation = [
      "邀请函补充：",
      "时间：11 月 6 日（周五）晚上 21:00 开始。邀请函未注明结束时间；原日历的 23:00 仅作参考，实际散场时间待确认。",
      "Dress Code：MBTI。根据自己的 MBTI，穿着对应颜色的衣服；具体颜色对应关系邀请函未列出，需向主办方确认。",
      "现场提供免费小食。完成现场 Bingo 游戏，可获得一杯饮品。",
      "地点：邀请函未注明，待向主办方确认。入场费用也未注明。",
      "出发前准备：确认地点与入场安排，选好 MBTI 对应颜色的衣服，并安排好晚间返程。",
    ].join("\n");
    party.note = `${party.note}${party.note ? "\n\n" : ""}${invitation}`;
  }
  state.version = 4;
  needsMigration = true;
}
if (!storageWarning && state.version === 4) {
  if (!state.tasks.some(task => task.id === "kdd-reimbursement")) state.tasks.push({ ...seedTasks.find(task => task.id === "kdd-reimbursement") });
  state.version = 5;
  needsMigration = true;
}
if (!storageWarning && state.version === 5) {
  const interview = state.tasks.find(task => task.id === "ctrip");
  if (interview) {
    interview.title = "携程面试";
    interview.note = interview.note.replace("你在聊天中记为“携程笔试”，日历记为“携程面试”；保留笔试名称，类型与结束时间请核对通知。", "").replaceAll("笔试", "面试").trim();
  }
  const review = state.tasks.find(task => task.id === "review");
  if (review) review.note = review.note.replaceAll("笔试", "面试");
  state.version = 6;
  needsMigration = true;
}
if (!storageWarning && state.version === 6) {
  for (const task of state.tasks) {
    let anonymize;
    if (task.id === "kdd-reimbursement") anonymize = text => text.replace(/\p{Script=Han}(?=老师)/gu, "Y ");
    if (task.id === "mac-12A0B1CE-F344-47A8-B0A3-8064A5D254BA-2026-10-29") anonymize = text => text.replace(/\p{Script=Han}哥/gu, "H ");
    if (task.id === "mac-D91300D7-5347-4941-8E09-446E3001DBB9-2026-11-06") anonymize = text => text.replace(/PARTY\p{Script=Han}{2}/gu, "PARTY XL");
    if (anonymize) { task.title = anonymize(task.title); task.note = anonymize(task.note); }
  }
  state.version = 7;
  needsMigration = true;
}
if (!storageWarning && state.version === 7) {
  if (!state.tasks.some(task => task.id === "yin-yoga")) state.tasks.push({ ...seedTasks.find(task => task.id === "yin-yoga") });
  state.version = 8;
  needsMigration = true;
}
if (!storageWarning && state.version === 8) {
  for (const id of ["revise-report-research", "check-references", "defense-rehearsal", "print-report"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 9;
  needsMigration = true;
}
if (!storageWarning && state.version === 9) {
  for (const id of ["experiment-progress-1026", "experiment-progress-1027", "mentor"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  const mentor = state.tasks.find(task => task.id === "mentor");
  mentor.date = "2026-10-26";
  mentor.time = "";
  mentor.title = "向 MSRA mentor 请周会假 · 晚上";
  state.version = 10;
  needsMigration = true;
}
if (!storageWarning && state.version === 10) {
  for (const id of ["insurance-algorithm-apply", "kdd-submit-1029"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 11;
  needsMigration = true;
}
if (!storageWarning && state.version === 11) {
  if (!state.tasks.some(task => task.id === "print-report-review-form")) state.tasks.push({ ...seedTasks.find(task => task.id === "print-report-review-form") });
  state.version = 12;
  needsMigration = true;
}
if (!storageWarning && state.version === 12) {
  for (const id of ["fintech-apply", "portfolio-kdd-photos"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 13;
  needsMigration = true;
}
if (!storageWarning && state.version === 13) {
  const report = state.tasks.find(task => task.id === "revise-report-research");
  if (report) {
    report.title = seedTasks.find(task => task.id === "revise-report-research").title;
    const focus = "修改重点：突出研究内容 3 与研究内容 2 的区别和关系。";
    const note = `${report.note}${report.note ? "\n" : ""}${focus}`;
    if (!report.note.includes(focus) && note.length <= 2000) report.note = note;
  }
  state.version = 14;
  needsMigration = true;
}
if (!storageWarning && state.version === 14) {
  for (const id of ["haiyou-group-meeting", "large-group-leave-1029", "baidu-followup-1029"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 15;
  needsMigration = true;
}
if (!storageWarning && state.version === 15) {
  for (const id of ["bytedance-followup", "huawei-interview-followup", "ctrip"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  const interview = state.tasks.find(task => task.id === "ctrip");
  interview.date = "2026-10-27";
  interview.time = "17:00";
  const latest = seedTasks.find(task => task.id === "ctrip").note;
  const note = `${latest}${interview.note ? `\n\n${interview.note}` : ""}`;
  if (!interview.note.includes(latest) && note.length <= 2000) interview.note = note;
  state.version = 16;
  needsMigration = true;
}
if (!storageWarning && state.version === 16) {
  for (const id of ["eyeshadow", "bytedance-followup", "huawei-interview-followup", "ant-interview-1029"]) {
    const seed = seedTasks.find(task => task.id === id);
    const task = state.tasks.find(task => task.id === id);
    if (!task) {
      state.tasks.push({ ...seed });
      continue;
    }
    task.date = seed.date;
    if (id === "eyeshadow") {
      task.title = seed.title;
      task.time = "";
      const note = `${seed.note}${task.note ? `\n\n${task.note}` : ""}`;
      if (!task.note.includes(seed.note) && note.length <= 2000) task.note = note;
    } else if (id !== "ant-interview-1029") {
      task.note = task.note.replace("跟进事项暂放今天，具体联系时间可调整。", id === "bytedance-followup" ? "安排在 10.28（周三），具体联系时间未定。" : "安排在 10.29（周四），具体联系时间未定。").replace("此前在会议中接触的几个组", "此前接触的几个组");
    }
  }
  state.version = 17;
  needsMigration = true;
}
if (!storageWarning && state.version === 17) {
  const seed = seedTasks.find(task => task.id === "bytedance-followup");
  const followup = state.tasks.find(task => task.id === seed.id);
  if (followup) {
    followup.title = seed.title;
    const note = `${seed.note}${followup.note ? `\n\n此前记录（以本次更新为准）：\n${followup.note}` : ""}`;
    if (!followup.note.includes(seed.note) && note.length <= 2000) followup.note = note;
  } else {
    state.tasks.push({ ...seed });
  }
  state.version = 18;
  needsMigration = true;
}
if (!storageWarning && state.version === 18) {
  state.core40 = state.core40 || [];
  state.version = 19;
  needsMigration = true;
}
if (!storageWarning && state.version === 19) {
  if (!state.tasks.some(task => task.id === "ant-interview-review-1029")) state.tasks.push({ ...seedTasks.find(task => task.id === "ant-interview-review-1029") });
  state.version = 20;
  needsMigration = true;
}
if (!storageWarning && state.version === 20) {
  if (!state.tasks.some(task => task.id === "ant-jd-preparation-1029")) state.tasks.push({ ...seedTasks.find(task => task.id === "ant-jd-preparation-1029") });
  state.version = 21;
  needsMigration = true;
}
if (!storageWarning && state.version === 21) {
  const defense = state.tasks.find(task => task.id === "defense");
  if (defense) {
    const reminder = "答辩提醒：用东北话人格，即使被喷了也能笑着面对。";
    const note = `${defense.note}${defense.note ? "\n" : ""}${reminder}`;
    if (!defense.note.includes(reminder) && note.length <= 2000) defense.note = note;
  }
  state.version = 22;
  needsMigration = true;
}
if (!storageWarning && state.version === 22) {
  const preparation = state.tasks.find(task => task.id === "ant-jd-preparation-1029");
  if (preparation && !preparation.note.includes(ANT_JD_URL)) {
    const note = `${preparation.note}${preparation.note ? "\n" : ""}蚂蚁官网 JD：${ANT_JD_URL}`;
    if (note.length <= 2000) preparation.note = note;
  }
  state.version = 23;
  needsMigration = true;
}
if (!storageWarning && state.version === 23) {
  for (const id of ["print-report", "print-report-review-form"]) {
    const task = state.tasks.find(task => task.id === id);
    if (!task) continue;
    task.date = "2026-10-28";
    task.time = "";
    if (!task.title.includes("上午") && task.title.length <= 155) task.title += " · 上午";
    const reminder = "改为 10.28（周三）上午，最后检查报告内容后打印，具体钟点未定。";
    const note = `${task.note}${task.note ? "\n" : ""}${reminder}`;
    if (!task.note.includes(reminder) && note.length <= 2000) task.note = note;
  }
  if (!state.tasks.some(task => task.id === "report-final-check-1028")) {
    const index = state.tasks.findIndex(task => task.id === "print-report");
    state.tasks.splice(index < 0 ? state.tasks.length : index, 0, { ...seedTasks.find(task => task.id === "report-final-check-1028") });
  }
  state.version = 24;
  needsMigration = true;
}
if (!storageWarning && state.version === 24) {
  for (const id of ["report-final-check-1028", "print-report", "print-report-review-form"]) {
    const task = state.tasks.find(task => task.id === id);
    if (!task) continue;
    task.date = "2026-10-27";
    task.time = "";
    task.note = task.note.replaceAll("改为 10.28（周三）上午，", "改为 10.27（周二）上午，").replace("周三上午，打印材料前", "周二上午，打印材料前");
  }
  state.version = 25;
  needsMigration = true;
}
if (!storageWarning && state.version === 25) {
  if (!state.tasks.some(task => task.id === "ant-data-structures-review-1029")) {
    const index = state.tasks.findIndex(task => task.id === "ant-interview-review-1029");
    state.tasks.splice(index < 0 ? state.tasks.length : index + 1, 0, { ...seedTasks.find(task => task.id === "ant-data-structures-review-1029") });
  }
  state.version = 26;
  needsMigration = true;
}
if (!storageWarning && state.version === 26) {
  if (!state.tasks.some(task => task.id === "neurips-invitation-reprint")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "neurips-invitation-reprint") });
  }
  state.version = 27;
  needsMigration = true;
}
if (!storageWarning && state.version === 27) {
  const application = state.tasks.find(task => task.id === "visa-submit");
  if (application && !application.note.includes(IMMIACCOUNT_URL)) {
    const note = `${application.note}${application.note ? "\n" : ""}ImmiAccount 申请列表（登录后选择现有申请继续检查）：${IMMIACCOUNT_URL}`;
    if (note.length <= 2000) application.note = note;
  }
  state.version = 28;
  needsMigration = true;
}
if (!storageWarning && state.version === 28) {
  const application = state.tasks.find(task => task.id === "visa-submit");
  if (application) {
    const seed = seedTasks.find(task => task.id === "visa-submit");
    application.title = seed.title;
    application.date = seed.date;
    application.time = "";
    application.status = "planned";
    application.done = true;
    const update = seed.note.split("\n")[0];
    const note = `${application.note}${application.note ? "\n\n" : ""}${update}`;
    if (!application.note.includes(update) && note.length <= 2000) application.note = note;
  }
  state.version = 29;
  needsMigration = true;
}
if (!storageWarning && state.version === 29) {
  if (!state.tasks.some(task => task.id === "defense-ppt-practice-1028")) {
    const index = state.tasks.findIndex(task => task.id === "defense");
    state.tasks.splice(index < 0 ? state.tasks.length : index, 0, { ...seedTasks.find(task => task.id === "defense-ppt-practice-1028") });
  }
  state.version = 30;
  needsMigration = true;
}
if (!storageWarning && state.version === 30) {
  const followup = state.tasks.find(task => task.id === "bytedance-followup");
  if (followup) {
    const reminder = seedTasks.find(task => task.id === "bytedance-followup").note.split("\n").at(-1);
    const note = `${followup.note}${followup.note ? "\n" : ""}${reminder}`;
    if (!followup.note.includes(reminder) && note.length <= 2000) followup.note = note;
  }
  state.version = 31;
  needsMigration = true;
}
if (!storageWarning && state.version === 31) {
  for (const id of ["msra-mentor-leave-1028", "experiment-progress-1028"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 32;
  needsMigration = true;
}
if (!storageWarning && state.version === 32) {
  if (!state.tasks.some(task => task.id === "neurips-camera-ready-2026")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "neurips-camera-ready-2026") });
  }
  state.version = 33;
  needsMigration = true;
}
if (!storageWarning && state.version === 33) {
  for (const id of ["yoga-clothes-pack-1028", "yoga-clothes-check-1029", "hatha-yoga-1029"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 34;
  needsMigration = true;
}
if (!storageWarning && state.version === 34) {
  if (!state.tasks.some(task => task.id === "opd-math-inference-summary-1029")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "opd-math-inference-summary-1029") });
  }
  state.version = 35;
  needsMigration = true;
}
if (!storageWarning && state.version === 35) {
  if (!state.tasks.some(task => task.id === "pingan-assessment-1031")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "pingan-assessment-1031") });
  }
  state.version = 36;
  needsMigration = true;
}
if (!storageWarning && state.version === 36) {
  for (const id of ["baidu-followup-1029", "huawei-interview-followup"]) {
    const task = state.tasks.find(task => task.id === id);
    if (task) {
      task.date = "2026-10-30";
      if (id === "huawei-interview-followup") task.note = task.note.replaceAll("10.29（周四）", "10.30（周五）");
    }
  }
  if (!state.tasks.some(task => task.id === "defense-materials-submit-1030")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "defense-materials-submit-1030") });
  }
  state.version = 37;
  needsMigration = true;
}
if (!storageWarning && state.version === 37) {
  for (const id of ["research-topic-meeting-notes-1029", "dongsi-cafe-work-1030", "shanghai-ai-lab-apply-1030"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 38;
  needsMigration = true;
}
if (!storageWarning && state.version === 38) {
  const task = state.tasks.find(task => task.id === "dongsi-cafe-work-1030");
  if (task) {
    const seed = seedTasks.find(task => task.id === "dongsi-cafe-work-1030");
    task.title = seed.title;
    const reminder = seed.note.split("\n").slice(1).join("\n");
    const note = `${task.note}${task.note ? "\n" : ""}${reminder}`;
    if (!task.note.includes(reminder) && note.length <= 2000) task.note = note;
  }
  state.version = 39;
  needsMigration = true;
}
if (!storageWarning && state.version === 39) {
  const seed = seedTasks.find(task => task.id === "defense-materials-submit-1030");
  const task = state.tasks.find(task => task.id === seed.id);
  if (task) {
    task.title = seed.title;
    task.date = seed.date;
    const reminder = seed.note.split("\n").at(-1);
    const note = `${task.note}${task.note ? "\n" : ""}${reminder}`;
    if (!task.note.includes(reminder) && note.length <= 2000) task.note = note;
  } else {
    state.tasks.push({ ...seed });
  }
  state.version = 40;
  needsMigration = true;
}
if (!storageWarning && state.version === 40) {
  if (!state.tasks.some(task => task.id === "hapi-safe-yolo-1030")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "hapi-safe-yolo-1030") });
  }
  state.version = 41;
  needsMigration = true;
}
if (!storageWarning && state.version === 41) {
  if (!state.tasks.some(task => task.id === "autonomous-driving-apply-1030")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "autonomous-driving-apply-1030") });
  }
  state.version = 42;
  needsMigration = true;
}
if (!storageWarning && state.version === 42) {
  if (!state.tasks.some(task => task.id === "dji-online-exam-1102")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "dji-online-exam-1102") });
  }
  state.version = 43;
  needsMigration = true;
}
if (!storageWarning && state.version === 43) {
  if (!state.tasks.some(task => task.id === "resume-microsoft-experience-1031")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "resume-microsoft-experience-1031") });
  }
  state.version = 44;
  needsMigration = true;
}
if (!storageWarning && state.version === 44) {
  for (const id of ["mingyueshicaomu-video-1030", "yoga-clothes-check-1030", "pilates-1030", "year-learning-review-weekend-1031"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 45;
  needsMigration = true;
}
if (!storageWarning && state.version === 45) {
  const task = state.tasks.find(item => item.id === "year-learning-review-weekend-1031");
  const reminder = "全 Mac 通缉搜查：找出之前记录的关于并行训练、FSDP 的笔记和学习材料，汇总文件位置或链接，作为本周末复习资料。";
  if (task && !task.note.includes(reminder)) task.note = `${task.note}\n${reminder}`;
  state.version = 46;
  needsMigration = true;
}
if (!storageWarning && state.version === 46) {
  const task = state.tasks.find(item => item.id === "year-learning-review-weekend-1031");
  if (task && !task.note.includes(weekendReviewMaterialsNote)) task.note = `${task.note}\n\n${weekendReviewMaterialsNote}`;
  state.version = 47;
  needsMigration = true;
}
if (!storageWarning && state.version === 47) {
  state.tasks = state.tasks.filter(task => !(task.id === "kdd-submit-1030" && task.date === "2026-10-30"));
  for (const id of ["multi-node-multi-gpu-prep-1030", "multi-node-multi-gpu-prep-1031"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 48;
  needsMigration = true;
}
if (!storageWarning && state.version === 48) {
  const task = state.tasks.find(item => item.id === "year-learning-review-weekend-1031");
  const url = "https://github.com/LambdaLabsML/distributed-training-guide";
  const reference = `主要参考资料：Lambda Labs 分布式训练指南（周末年度学习复习）。\n${url}`;
  if (task && !task.note.includes(url) && task.note.length + reference.length + 2 <= 2000) task.note = `${task.note}\n\n${reference}`;
  state.version = 49;
  needsMigration = true;
}
if (!storageWarning && state.version === 49) {
  for (const id of ["msra-update-proposal-weekend-1031", "trio-lyx-meet-1031"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 50;
  needsMigration = true;
}
if (!storageWarning && state.version === 50) {
  const task = state.tasks.find(item => item.id === "kdd-reimbursement");
  if (task && !task.note.includes(KDD_PRINT_PREP_NOTE)) {
    const note = task.note.includes("1. 先打印报销材料。")
      ? task.note.replace("1. 先打印报销材料。", `${KDD_PRINT_PREP_NOTE}\n1. 打印整合后的这一个文件。`)
      : `${task.note}\n\n${KDD_PRINT_PREP_NOTE}`;
    if (note.length <= 2000) task.note = note;
  }
  state.version = 51;
  needsMigration = true;
}
if (!storageWarning && state.version === 51) {
  if (!state.tasks.some(task => task.id === "huawei-agent-contact-1102")) {
    state.tasks.push({ ...seedTasks.find(task => task.id === "huawei-agent-contact-1102") });
  }
  state.version = 52;
  needsMigration = true;
}
if (!storageWarning && state.version === 52) {
  const task = state.tasks.find(item => item.id === "multi-node-multi-gpu-prep-1031");
  if (task && !task.note.includes(parallelReviewDoubtsNote)) {
    const note = `${task.note}\n\n${parallelReviewDoubtsNote}`;
    if (note.length <= 2000) task.note = note;
  }
  state.version = 53;
  needsMigration = true;
}
if (!storageWarning && state.version === 53) {
  const task = state.tasks.find(item => item.id === "year-learning-review-weekend-1031");
  if (task && !task.note.includes(interviewReferenceUrl) && task.note.length + interviewReferenceNote.length + 2 <= 2000) {
    task.note = `${task.note}\n\n${interviewReferenceNote}`;
  }
  state.version = 54;
  needsMigration = true;
}
if (!storageWarning && state.version === 54) {
  for (const id of Object.keys(campusJdUrls)) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 55;
  needsMigration = true;
}
if (!storageWarning && state.version === 55) {
  for (const id of ["denmark-meet-1101", "dongchedi-hr-apply-1102"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 56;
  needsMigration = true;
}
if (!storageWarning && state.version === 56) {
  const task = state.tasks.find(item => item.id === "pingan-assessment-1031");
  if (task) {
    task.date = "2026-11-01";
    task.time = "21:00";
    task.title = "完成中国平安校招测评";
    task.status = "planned";
    task.note = task.note
      .replace("本周末完成，暂放 10 月 31 日（周六），具体钟点未定。", "安排在 11 月 1 日（周日）21:00 开始，预计约 80 分钟。")
      .replace("尽量周末完成，不拖到截止前。", "今晚完成，不拖到截止前。");
  }
  state.version = 57;
  needsMigration = true;
}
if (!storageWarning && state.version === 57) {
  for (const id of ["quest-cancellation-policy-1101", "quest-cancellation-node-1201", "quest-checkin-1206", "quest-checkout-return-1211", "friend-stay-return-1211", "return-china-option-1212"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  for (const note of Object.values(state.days)) {
    if (note.hotelCheck === undefined) note.hotelCheck = false;
    if (note.hotelNote === undefined) note.hotelNote = "";
  }
  state.version = 58;
  needsMigration = true;
}
if (!storageWarning && state.version === 58) {
  const bossTask = state.tasks.find(task => task.id === "huawei-agent-contact-1102");
  if (bossTask) {
    if (bossTask.title === "添加华为招聘联系人 QL · AI Agent 研发工程师") bossTask.title = "跟进华为 BOSS 联系人 · AI Agent 研发工程师";
    bossTask.note = bossTask.note
      .replace("11 月 2 日（周一）待办，具体时段未定：从 BOSS 直聘聊天中查看华为招聘联系人 QL 的联系方式，添加微信并确认通过；", "11 月 2 日（周一）待办，具体时段未定：先查看 BOSS 直聘原聊天是否有新消息；若已通过微信则发送简短跟进，确认是否收到简历、岗位是否仍开放及下一步；")
      .replace("添加后确认：所属团队与业务场景、完整 JD、校招流程和下一步沟通安排；尚未实际添加联系人。", "跟进时确认：所属团队与业务场景、完整 JD、校招流程和下一步沟通安排；尚未实际跟进。");
  }
  if (!state.tasks.some(task => task.id === "huawei-car-bu-research-contact-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "huawei-car-bu-research-contact-1102") });
  state.version = 59;
  needsMigration = true;
}
if (!storageWarning && state.version === 59) {
  for (const id of ["neurips-camera-ready-progress-1102", "neurips-camera-ready-progress-1103", "neurips-camera-ready-progress-1104", "neurips-camera-ready-progress-1105", "neurips-camera-ready-progress-1106", "neurips-camera-ready-progress-1107", "neurips-camera-ready-progress-1108"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 60;
  needsMigration = true;
}
if (!storageWarning && state.version === 60) {
  if (!state.tasks.some(task => task.id === "money-meeting-notes-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "money-meeting-notes-1102") });
  state.version = 61;
  needsMigration = true;
}
if (!storageWarning && state.version === 61) {
  if (!state.tasks.some(task => task.id === "amh-check-time-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "amh-check-time-1103") });
  state.version = 62;
  needsMigration = true;
}
if (!storageWarning && state.version === 62) {
  const task = state.tasks.find(item => item.id === "pingan-assessment-1031");
  if (task) {
    task.date = "2026-11-02";
    task.time = "21:00";
    task.note = task.note.replaceAll("11 月 1 日（周日）", "11 月 2 日（周一）").replace("今晚完成，不拖到截止前。", "今天完成，不再拖延。");
  }
  if (!state.tasks.some(task => task.id === "kalodata-ai-selection-1106")) state.tasks.push({ ...seedTasks.find(task => task.id === "kalodata-ai-selection-1106") });
  state.version = 63;
  needsMigration = true;
}
if (!storageWarning && state.version === 63) {
  state.version = 64;
  needsMigration = true;
}
if (!storageWarning && state.version === 64) {
  if (!state.tasks.some(task => task.id === "pilates-strap-control-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "pilates-strap-control-1102") });
  state.version = 65;
  needsMigration = true;
}
if (!storageWarning && state.version === 65) {
  if (!state.tasks.some(task => task.id === "dongchedi-hr-followup-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "dongchedi-hr-followup-1103") });
  state.version = 66;
  needsMigration = true;
}
if (!storageWarning && state.version === 66) {
  if (!state.tasks.some(task => task.id === "azure-company-permission-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "azure-company-permission-1102") });
  state.version = 67;
  needsMigration = true;
}
if (!storageWarning && state.version === 67) {
  if (!state.tasks.some(task => task.id === "tp2-dp4-visualize-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "tp2-dp4-visualize-1102") });
  state.version = 68;
  needsMigration = true;
}
if (!storageWarning && state.version === 68) {
  if (!state.tasks.some(task => task.id === "supplementary-materials-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "supplementary-materials-1102") });
  state.version = 69;
  needsMigration = true;
}
if (!storageWarning && state.version === 69) {
  if (!state.tasks.some(task => task.id === "microsoft-mentor-discussion-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "microsoft-mentor-discussion-1103") });
  state.version = 70;
  needsMigration = true;
}
if (!storageWarning && state.version === 70) {
  if (!state.tasks.some(task => task.id === "ant-referral-reapply-1102")) state.tasks.push({ ...seedTasks.find(task => task.id === "ant-referral-reapply-1102") });
  state.version = 71;
  needsMigration = true;
}
if (!storageWarning && state.version === 71) {
  for (const id of ["minimax-referral-1103", "minimax-referral-followup-1104"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 72;
  needsMigration = true;
}
if (!storageWarning && state.version === 72) {
  for (const id of ["nvidia-official-apply-1103", "apple-official-apply-1103", "nvidia-official-followup-1104", "apple-official-followup-1104"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 73;
  needsMigration = true;
}
if (!storageWarning && state.version === 73) {
  if (!state.tasks.some(task => task.id === "train-g105-beijing-shenyang-1107")) state.tasks.push({ ...seedTasks.find(task => task.id === "train-g105-beijing-shenyang-1107") });
  state.version = 74;
  needsMigration = true;
}
if (!storageWarning && state.version === 74) {
  if (!state.tasks.some(task => task.id === "xiaohongshu-kv-cache-study-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "xiaohongshu-kv-cache-study-1103") });
  state.version = 75;
  needsMigration = true;
}
if (!storageWarning && state.version === 75) {
  state.tasks = state.tasks.filter(task => task.id !== "mouze-hot-spring-yz-1105");
  if (!state.tasks.some(task => task.id === "dongchedi-llm-video-interview-1106")) state.tasks.push({ ...seedTasks.find(task => task.id === "dongchedi-llm-video-interview-1106") });
  state.version = 76;
  needsMigration = true;
}
if (!storageWarning && state.version === 76) {
  if (!state.tasks.some(task => task.id === "heix-job-experience-comment-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "heix-job-experience-comment-1103") });
  state.version = 77;
  needsMigration = true;
}
if (!storageWarning && state.version === 77) {
  if (!state.tasks.some(task => task.id === "book-fitness-class-1104")) state.tasks.push({ ...seedTasks.find(task => task.id === "book-fitness-class-1104") });
  state.version = 78;
  needsMigration = true;
}
if (!storageWarning && state.version === 78) {
  for (const id of ["agent-role-senior-jd-outreach-1106", "kdd-bytedance-hiring-outreach-1109"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 79;
  needsMigration = true;
}
if (!storageWarning && state.version === 79) {
  if (!state.tasks.some(task => task.id === "follow-up-bytedance-ta-michael-zhao-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "follow-up-bytedance-ta-michael-zhao-1103") });
  const kddOutreach = state.tasks.find(task => task.id === "kdd-bytedance-hiring-outreach-1109");
  const updatedKddOutreach = seedTasks.find(task => task.id === "kdd-bytedance-hiring-outreach-1109");
  if (kddOutreach && updatedKddOutreach) {
    kddOutreach.title = updatedKddOutreach.title;
    kddOutreach.note = updatedKddOutreach.note;
  }
  state.version = 80;
  needsMigration = true;
}
if (!storageWarning && state.version === 80) {
  if (!state.tasks.some(task => task.id === "core-notes-confusion-discussion-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "core-notes-confusion-discussion-1103") });
  state.version = 81;
  needsMigration = true;
}
if (!storageWarning && state.version === 81) {
  for (const id of ["continue-ddp-fsdp-study-1103", "huawei-afternoon-discussion-1103"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 82;
  needsMigration = true;
}
if (!storageWarning && state.version === 82) {
  const mentorDiscussion = state.tasks.find(task => task.id === "microsoft-mentor-discussion-1103");
  const updatedMentorDiscussion = seedTasks.find(task => task.id === "microsoft-mentor-discussion-1103");
  if (mentorDiscussion && updatedMentorDiscussion) {
    mentorDiscussion.title = updatedMentorDiscussion.title;
    mentorDiscussion.note = updatedMentorDiscussion.note;
  }
  state.version = 83;
  needsMigration = true;
}
if (!storageWarning && state.version === 83) {
  if (!state.tasks.some(task => task.id === "taikang-hr-contact-1103")) state.tasks.push({ ...seedTasks.find(task => task.id === "taikang-hr-contact-1103") });
  state.version = 84;
  needsMigration = true;
}
if (!storageWarning && [84, 85, 86, 87, 88].includes(state.version)) {
  for (const id of ["modelbest-llm-intern-video-interview-1113", "shanghai-ai-lab-agent-posttraining-interview-1116", "dongchedi-llm-video-interview-1117", "alibaba-token-foundry-interview-1119"]) {
    if (!state.tasks.some(task => task.id === id)) state.tasks.push({ ...seedTasks.find(task => task.id === id) });
  }
  state.version = 89;
  needsMigration = true;
}
if (!storageWarning && state.version === 89) {
  const poster = state.tasks.find(task => task.id === "neurips-poster-metadata-1115");
  const updatedPoster = seedTasks.find(task => task.id === "neurips-poster-metadata-1115");
  if (poster && updatedPoster) {
    poster.title = updatedPoster.title;
    poster.note = updatedPoster.note;
  } else if (updatedPoster) {
    state.tasks.push({ ...updatedPoster });
  }
  state.version = 90;
  needsMigration = true;
}
if (!storageWarning && state.version === 90) {
  const interview = state.tasks.find(task => task.id === "shanghai-ai-lab-agent-posttraining-interview-1116");
  const updatedInterview = seedTasks.find(task => task.id === "shanghai-ai-lab-agent-posttraining-interview-1116");
  if (interview && updatedInterview) {
    interview.date = updatedInterview.date;
    interview.time = updatedInterview.time;
    interview.title = updatedInterview.title;
    interview.note = updatedInterview.note;
  } else if (updatedInterview) {
    state.tasks.push({ ...updatedInterview });
  }
  state.version = 91;
  needsMigration = true;
}
if (!storageWarning && state.version === 91) {
  const originalInvitation = seedTasks.find(task => task.id === "shanghai-ai-lab-agent-posttraining-original-1116");
  if (originalInvitation && !state.tasks.some(task => task.id === originalInvitation.id)) {
    state.tasks.push({ ...originalInvitation });
  }
  state.version = 92;
  needsMigration = true;
}
if (!storageWarning && state.version === 92) {
  const obsoleteHotelIds = new Set(["quest-cancellation-policy-1101", "quest-cancellation-node-1201", "quest-checkin-1206", "quest-checkout-return-1211", "friend-stay-return-1211", "return-china-option-1212"]);
  state.tasks = state.tasks.filter(task => !obsoleteHotelIds.has(task.id));
  for (const id of ["meriton-cancellation-policy-1116", "meriton-cancellation-node-1205", "meriton-checkin-1206", "meriton-checkout-flight-1212"]) {
    const task = seedTasks.find(item => item.id === id);
    if (task && !state.tasks.some(item => item.id === id)) state.tasks.push({ ...task });
  }
  state.version = 93;
  needsMigration = true;
}
if (!storageWarning && state.version === 93) {
  const advancementPlan = seedTasks.find(task => task.id === "bytedance-advancement-plan-1117");
  if (advancementPlan && !state.tasks.some(task => task.id === advancementPlan.id)) {
    state.tasks.push({ ...advancementPlan });
  }
  state.version = 94;
  needsMigration = true;
}
if (!storageWarning && state.version === 94) {
  for (const id of ["review-step-3-5-technical-report-1117", "select-paper-to-reproduce-1117", "research-gui-code-agent-opd-1117"]) {
    const task = seedTasks.find(item => item.id === id);
    if (task && !state.tasks.some(item => item.id === id)) state.tasks.push({ ...task });
  }
  state.version = 95;
  needsMigration = true;
}
if (!storageWarning && state.version === 95) {
  const advancementPlan = state.tasks.find(task => task.id === "bytedance-advancement-plan-1117");
  const updatedPlan = seedTasks.find(task => task.id === "bytedance-advancement-plan-1117");
  if (advancementPlan && updatedPlan) {
    advancementPlan.title = updatedPlan.title;
    advancementPlan.note = updatedPlan.note;
  } else if (updatedPlan) {
    state.tasks.push({ ...updatedPlan });
  }
  state.version = 96;
  needsMigration = true;
}
if (!storageWarning && state.version === 96) {
  const advancementPlan = state.tasks.find(task => task.id === "bytedance-advancement-plan-1117");
  const updatedPlan = seedTasks.find(task => task.id === "bytedance-advancement-plan-1117");
  if (advancementPlan && updatedPlan) {
    advancementPlan.date = updatedPlan.date;
    advancementPlan.title = updatedPlan.title;
    advancementPlan.note = updatedPlan.note;
  } else if (updatedPlan) {
    state.tasks.push({ ...updatedPlan });
  }
  for (const id of ["review-for-alibaba-interview-1118", "withdraw-aud-campus-bank-1119"]) {
    const task = seedTasks.find(item => item.id === id);
    if (task && !state.tasks.some(item => item.id === id)) state.tasks.push({ ...task });
  }
  state.version = 97;
  needsMigration = true;
}
if (!storageWarning && state.version === 97) {
  const interview = state.tasks.find(task => task.id === "shanghai-ai-lab-agent-posttraining-interview-1116");
  const updatedInterview = seedTasks.find(task => task.id === "shanghai-ai-lab-agent-posttraining-interview-1116");
  if (interview && updatedInterview) {
    interview.date = updatedInterview.date;
    interview.time = updatedInterview.time;
    interview.title = updatedInterview.title;
    interview.note = updatedInterview.note;
  } else if (updatedInterview) {
    state.tasks.push({ ...updatedInterview });
  }
  state.version = 98;
  needsMigration = true;
}
if (!storageWarning && state.version === 98) {
  for (const id of ["taikang-online-interview-1122", "pilates-strength-curve-1121", "jwy-business-session-1121", "apple-resume-apply-1121", "nvidia-neurips-register-1121", "naiveai-talent-apply-1121"]) {
    const task = seedTasks.find(item => item.id === id);
    if (task && !state.tasks.some(item => item.id === id)) state.tasks.push({ ...task });
  }
  state.version = 99;
  needsMigration = true;
}
if (!storageWarning && state.version === 99) {
  const workshop = seedTasks.find(task => task.id === "wiml-neurips-sydney-1208");
  if (workshop && !state.tasks.some(task => task.id === workshop.id)) {
    state.tasks.push({ ...workshop });
  }
  state.version = 100;
  needsMigration = true;
}
if (!storageWarning && state.version === 100) {
  const task = seedTasks.find(item => item.id === "resume-microsoft-tencent-reapply-1122");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 101;
  needsMigration = true;
}
if (!storageWarning && state.version === 101) {
  const task = seedTasks.find(item => item.id === "wjy-salary-discussion-1122");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 102;
  needsMigration = true;
}
if (!storageWarning && state.version === 102) {
  const task = seedTasks.find(item => item.id === "dongchedi-llm-video-interview-1123");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 103;
  needsMigration = true;
}
if (!storageWarning && state.version === 103) {
  const task = seedTasks.find(item => item.id === "ceus-paper-revision-discussion-1125");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 104;
  needsMigration = true;
}
if (!storageWarning && state.version === 104) {
  const task = seedTasks.find(item => item.id === "huawei-interview-1125");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 105;
  needsMigration = true;
}
if (!storageWarning && state.version === 105) {
  const task = seedTasks.find(item => item.id === "dongchedi-llm-video-interview-1130");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 106;
  needsMigration = true;
}
if (!storageWarning && state.version === 106) {
  const task = seedTasks.find(item => item.id === "tiktok-technical-talk-tsinghua-1126");
  if (task && !state.tasks.some(item => item.id === task.id)) state.tasks.push({ ...task });
  state.version = 107;
  needsMigration = true;
}
if (!storageWarning && state.version === 107) {
  const neuripsActivities = [
  {
    "id": "neurips26-rlsd",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Spotlight · Self-Distilled RLVR (RLSD) · #S4120",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4120",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/152431"
  },
  {
    "id": "neurips26-sspo",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · Step-Level Self-Distilled Policy Optimization (SSPO) · #S2018",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2018",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154780"
  },
  {
    "id": "neurips26-hyperagents",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · Hyperagents (DGM-H) · #S1210",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S1210",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/153670"
  },
  {
    "id": "neurips26-survive-collapse",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · Survive or Collapse · #S4711",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4711",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154070"
  },
  {
    "id": "neurips26-fgse",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · When Should Agents Remember? (FGSE) · #S4111",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4111",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154558"
  },
  {
    "id": "neurips26-memento",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · Memento No More · #S2013",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2013",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/156781"
  },
  {
    "id": "neurips26-test-driven",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Spotlight · Test-Driven Code Generation · #S4524",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4524",
    "sourceUrl": "https://arxiv.org/abs/2602.06098"
  },
  {
    "id": "neurips26-codescaler",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · CodeScaler · #S4617",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4617",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/149471"
  },
  {
    "id": "neurips26-wlts",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Spotlight · WLTS · #S4105",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4105",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/155253"
  },
  {
    "id": "neurips26-seta-env",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · SETA-Env · #S2818",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2818",
    "sourceUrl": "https://openreview.net/pdf/907f9d04fcc50a290133702505d0400659c3fb27.pdf"
  },
  {
    "id": "neurips26-care-kd",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · CaRE-KD · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4。资料未给出展板号，现场核对导览牌。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/149862"
  },
  {
    "id": "neurips26-memrl",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · MemRL · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4。资料未给出展板号，现场核对导览牌。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154245"
  },
  {
    "id": "neurips26-clawbenchpro",
    "date": "2026-12-08",
    "time": "10:00",
    "title": "Poster · ClawBenchPro · #S3015",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 1 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S3015",
    "sourceUrl": "https://neurips.cc/virtual/2026/loc/sydney/events/evaluations-datasets-2026"
  },
  {
    "id": "neurips26-fopd",
    "date": "2026-12-08",
    "time": "17:00",
    "title": "Poster · f-OPD · #S4614",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 2 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S4614",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/150017"
  },
  {
    "id": "neurips26-skillopt",
    "date": "2026-12-08",
    "time": "17:00",
    "title": "Spotlight · SkillOpt · #S1301",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 2 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S1301",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/151264"
  },
  {
    "id": "neurips26-frontiersmith",
    "date": "2026-12-08",
    "time": "17:00",
    "title": "Spotlight · FrontierSmith · #S1419",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 2 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S1419",
    "sourceUrl": "https://arxiv.org/abs/2605.14445"
  },
  {
    "id": "neurips26-aem",
    "date": "2026-12-08",
    "time": "17:00",
    "title": "Poster · AEM · #S2911",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 2 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S2911",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154854"
  },
  {
    "id": "neurips26-taco",
    "date": "2026-12-08",
    "time": "17:00",
    "title": "Poster · TACO · #S206",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 2 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S206",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/152178"
  },
  {
    "id": "neurips26-moe-pruning-oral",
    "date": "2026-12-08",
    "time": "",
    "title": "Oral · Pruning and Distilling Mixture-of-Experts into Dense Language Models",
    "category": "学业 / 实验",
    "status": "tentative",
    "done": false,
    "note": "资料将该论文列为 Oral，但具体时段标注待定；同时提及 12/08 晚 Session 2。此处不推定时间，请以官方排期为准。",
    "sourceUrl": "https://neurips.cc/virtual/2026/oral/150473"
  },
  {
    "id": "neurips26-smart-oral",
    "date": "2026-12-08",
    "time": "16:30",
    "title": "Oral · SMART: LLM-Free Multi-Agent Teaming",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Orals 1E · Parkside 1；资料建议 16:30 听 SMART。该 Oral 时段整体为 15:30–17:00。",
    "sourceUrl": "https://neurips.cc/virtual/2026/session/176400"
  },
  {
    "id": "neurips26-antisd",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · Anti-Self-Distillation (AntiSD) · #S4109",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4109",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/149938"
  },
  {
    "id": "neurips26-agentlens",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · AgentLens · #S414",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S414",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/138951"
  },
  {
    "id": "neurips26-gcc",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · Git Context Controller (GCC) · #S4710",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4710",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/152398"
  },
  {
    "id": "neurips26-swe-atlas",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · SWE Atlas · #S4925",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4925",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/138955"
  },
  {
    "id": "neurips26-swe-chain",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · SWE-Chain · #S415",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S415",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/139028"
  },
  {
    "id": "neurips26-old-logits",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · Missing Old Logits · #S2813",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2813",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/148513"
  },
  {
    "id": "neurips26-seirenes",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · Seirênes · #S2715",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2715",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/153276"
  },
  {
    "id": "neurips26-attacker-poster",
    "date": "2026-12-09",
    "time": "10:00",
    "title": "Poster · The Attacker in the Mirror · Session 3",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 3 · 10:00–13:00 · ICC Sydney Halls 1–4。资料未提供展板号；该论文同日下午 16:15–16:30 在 Parkside 1 进行 Oral 2E。",
    "sourceUrl": "https://neurips.cc/virtual/2026/oral/151514"
  },
  {
    "id": "neurips26-ophsd",
    "date": "2026-12-09",
    "time": "17:00",
    "title": "Poster · On-Policy Harness Self-Distillation (OPHSD) · #S4100",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 4 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S4100",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/149380"
  },
  {
    "id": "neurips26-skim",
    "date": "2026-12-09",
    "time": "17:00",
    "title": "Poster · SKIM · #S4006",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 4 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S4006",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/152785"
  },
  {
    "id": "neurips26-aru",
    "date": "2026-12-09",
    "time": "17:00",
    "title": "Poster · ARU · #S1302",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 4 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S1302",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154471"
  },
  {
    "id": "neurips26-m2a",
    "date": "2026-12-09",
    "time": "17:00",
    "title": "Poster · M2A · #S1308",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 4 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S1308",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/153004"
  },
  {
    "id": "neurips26-preping",
    "date": "2026-12-09",
    "time": "17:00",
    "title": "Poster · PREPING · #S2019",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 4 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S2019",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/153705"
  },
  {
    "id": "neurips26-oral-2a",
    "date": "2026-12-09",
    "time": "15:30",
    "title": "Orals 2A · LLM Training, Scaling & Efficient Reasoning",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "15:30–17:00 · TikTok Entertainment Centre。资料将该场标注为 LLM Training, Scaling & Efficient Reasoning。",
    "sourceUrl": "https://qrsntu.org/service/neurips26/schedule/"
  },
  {
    "id": "neurips26-attacker-oral",
    "date": "2026-12-09",
    "time": "16:15",
    "title": "Oral · The Attacker in the Mirror",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "16:15–16:30 · Parkside 1 · Orals 2E。论文也列在当天 Session 3 Poster；展板号未提供。",
    "sourceUrl": "https://neurips.cc/virtual/2026/oral/151514"
  },
  {
    "id": "neurips26-vopd",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · vOPD · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4。资料注明展板号待贴。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/149290"
  },
  {
    "id": "neurips26-eventlens",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · EventLens (Multi-Teacher OPD) · #S3502",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S3502",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/153545"
  },
  {
    "id": "neurips26-src",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · See, Read, Compare (SRC) · #S4618",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S4618",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/152566"
  },
  {
    "id": "neurips26-swe-git-bench",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · SWE-Git-Bench · #S314",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S314",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/139812"
  },
  {
    "id": "neurips26-learning-to-commit",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · Learning to Commit · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4。资料未提供展板号，现场核对导览牌。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/150227"
  },
  {
    "id": "neurips26-scope",
    "date": "2026-12-10",
    "time": "10:00",
    "title": "Poster · SCOPE · #S2103",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 5 · 10:00–13:00 · ICC Sydney Halls 1–4 · #S2103",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/148234"
  },
  {
    "id": "neurips26-ssd",
    "date": "2026-12-10",
    "time": "17:00",
    "title": "Poster · Speculative Self-Distillation (SSD) · #S4001",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 6 · 17:00–20:00 · ICC Sydney Halls 1–4 · #S4001",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/155356"
  },
  {
    "id": "neurips26-swe-crafter",
    "date": "2026-12-10",
    "time": "17:00",
    "title": "Poster · SWE-Crafter · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 6 · 17:00–20:00 · ICC Sydney Halls 1–4。资料未提供展板号，现场核对导览牌。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/155568"
  },
  {
    "id": "neurips26-gasp",
    "date": "2026-12-10",
    "time": "17:00",
    "title": "Poster · GASP · 展板号待确认",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "Poster Session 6 · 17:00–20:00 · ICC Sydney Halls 1–4。资料仅标注 12/10 晚，展板号未提供。",
    "sourceUrl": "https://neurips.cc/virtual/2026/poster/154688"
  },
  {
    "id": "neurips26-oral-3a",
    "date": "2026-12-10",
    "time": "15:30",
    "title": "Orals 3A · LLM Agents & Program Synthesis",
    "category": "学业 / 实验",
    "status": "planned",
    "done": false,
    "note": "15:30–17:00 · TikTok Entertainment Centre。资料标注该 Oral Session 共 5 篇论文。",
    "sourceUrl": "https://qrsntu.org/service/neurips26/event/176406/"
  }
];
  for (const activity of neuripsActivities) {
    if (!state.tasks.some(item => item.id === activity.id)) state.tasks.push({ ...activity });
  }
  state.version = 108;
  needsMigration = true;
}
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
let selectedDate = isDate(today) ? today : dates[0].iso;
let period = "all";
let editingId = null;
let noticeTimer;
function icons() { if (window.lucide) window.lucide.createIcons(); }
function notify(message) { element("notice").textContent = message; element("notice").hidden = false; clearTimeout(noticeTimer); noticeTimer = setTimeout(() => { element("notice").hidden = true; }, 6000); }
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); element("save-status").textContent = "已保存到当前浏览器"; }
  catch { element("save-status").textContent = "保存失败，请用底部备份导出数据"; notify("浏览器存储不可用，请及时导出备份。关闭页面可能丢失修改。"); }
}
function tasksFor(date) { return state.tasks.filter(task => task.date === date).sort((first, second) => (first.time || "99").localeCompare(second.time || "99")); }
function renderCore40() {
  const completed = state.core40 || [];
  element("core40-progress-label").textContent = `${completed.length} / 40 已完成`;
  element("core40-progress").value = completed.length;
  let number = 0;
  element("core40-rows").innerHTML = coreProblemGroups.map((group, groupIndex) => {
    const finished = group.ids.filter(id => completed.includes(id)).length;
    const heading = `<tr class="core40-group"><th colspan="4"><strong>${groupIndex + 1}. ${escapeHtml(group.title)}</strong><span>${finished} / ${group.ids.length} 已完成</span></th></tr>`;
    const rows = group.ids.map(id => {
      const problem = coreProblems.find(item => item.id === id);
      number += 1;
      return `<tr class="${completed.includes(problem.id) ? "done" : ""}"><td><input type="checkbox" data-problem="${problem.id}" aria-label="完成 ${escapeHtml(problem.title)}" ${completed.includes(problem.id) ? "checked" : ""}></td><td class="problem-number">${String(number).padStart(2, "0")}</td><th scope="row"><a href="https://leetcode.cn/problems/${problem.slug}/" target="_blank" rel="noopener noreferrer">${escapeHtml(problem.title)}</a><small>LC ${problem.id}</small></th><td>${escapeHtml(problem.category)}</td></tr>`;
    }).join("");
    return heading + rows;
  }).join("");
}
element("core40-rows").addEventListener("change", event => {
  const id = Number(event.target.dataset.problem);
  if (!coreProblems.some(problem => problem.id === id)) return;
  const completed = new Set(state.core40 || []);
  if (event.target.checked) completed.add(id); else completed.delete(id);
  state.core40 = [...completed];
  persist(); renderCore40();
});
function matches(task) { return (element("category").value === "all" || task.category === element("category").value) && (!element("hide-done").checked || !task.done); }
function renderDays() {
  let count = 0;
  element("days").innerHTML = dates.map((day, index) => {
    const tasks = tasksFor(day.iso);
    const visible = tasks.filter(matches);
    const hidden = (period !== "all" && day.iso.slice(5, 7) !== period) || ((element("category").value !== "all" || element("hide-done").checked) && !visible.length);
    if (!hidden) count++;
    const complete = tasks.filter(task => task.done).length;
    return `<button class="day-card ${day.iso === selectedDate ? "active" : ""}" data-date="${day.iso}" aria-pressed="${day.iso === selectedDate}" ${hidden ? "hidden" : ""}><div class="date"><b>${day.short}</b><span>${day.weekday} · DAY ${String(index + 1).padStart(2, "0")}</span></div><div class="day-main"><h3>${escapeHtml(day.title)}</h3><p class="day-summary">${escapeHtml(day.summary)}</p>${visible.map(task => `<div class="event ${task.time ? "fixed" : ""} ${task.done ? "done" : ""}"><time>${task.time || (task.id === "apple" || task.id === "friends" ? "晚上" : "灵活")}</time><i class="event-dot"></i><span class="event-title">${escapeHtml(task.title)}${task.status !== "planned" ? `<span class="tag">${statuses[task.status]}</span>` : ""}</span></div>`).join("")}${!tasks.length ? '<p class="small muted">留白 · 暂无已确认安排</p>' : `<p class="day-completion">${complete} / ${tasks.length} 已完成</p>`}</div><i class="chevron" data-lucide="chevron-right"></i></button>`;
  }).join("");
  element("empty-list").hidden = count !== 0;
  const done = state.tasks.filter(task => task.done).length;
  element("progress-label").textContent = `${done} / ${state.tasks.length} 事项已完成`;
  element("progress").value = state.tasks.length ? done / state.tasks.length * 100 : 0;
  icons();
}
function renderDetail() {
  const index = dates.findIndex(day => day.iso === selectedDate);
  const day = dates[index];
  element("day-number").textContent = String(index + 1).padStart(2, "0");
  element("detail-date").textContent = `2026 年 ${day.short.replace(".", " 月 ")} 日 · ${day.weekday}`;
  element("detail-title").textContent = day.title;
  element("detail-summary").textContent = day.summary;
  element("prev-day").disabled = index === 0;
  element("next-day").disabled = index === dates.length - 1;
  const tasks = tasksFor(selectedDate);
  element("tasks").innerHTML = tasks.length ? tasks.map(task => `<div class="task ${task.done ? "done" : ""}"><input type="checkbox" id="check-${task.id}" data-check="${task.id}" ${task.done ? "checked" : ""}><div class="task-body"><label class="task-heading" for="check-${task.id}">${escapeHtml(task.title)}</label><p class="task-meta ${task.time ? "fixed" : ""}">${task.time || "灵活安排"} · ${escapeHtml(task.category)}${task.status !== "planned" ? ` · ${statuses[task.status]}` : ""}</p>${task.note ? `<p class="task-note">${escapeHtml(task.note)}</p>` : ""}${task.sourceUrl ? `<p class="task-note"><a href="${escapeHtml(task.sourceUrl)}" target="_blank" rel="noopener noreferrer">来源 · 查看论文 / 官方日程</a></p>` : ""}${task.id === "bytedance-advancement-plan-1117" ? `<p class="task-note"><a href="${BYTEDANCE_PROGRESS_SHEET_URL}" target="_blank" rel="noopener noreferrer">Google Sheets · 字节推进联系人表</a></p>` : ""}${task.id === "nvidia-neurips-register-1121" ? `<p class="task-note"><a href="${NVIDIA_CELEBRATION_URL}" target="_blank" rel="noopener noreferrer">Luma · NVIDIA 活动报名</a></p>` : ""}${task.id === "ant-jd-preparation-1029" ? `<p class="task-note"><a href="${ANT_JD_URL}" target="_blank" rel="noopener noreferrer">蚂蚁官网 JD</a></p>` : ""}${campusJdUrls[task.id] ? `<p class="task-note"><a href="${campusJdUrls[task.id]}" target="_blank" rel="noopener noreferrer">BOSS 直聘 · 查看岗位 JD</a></p>` : ""}${task.id === "huawei-car-bu-research-contact-1102" ? `<p class="task-note"><a href="${HUAWEI_CAREER_URL}" target="_blank" rel="noopener noreferrer">华为招聘官网 · 校园招聘</a></p>` : ""}${task.id === "visa-submit" ? `<p class="task-note"><a href="${IMMIACCOUNT_URL}" target="_blank" rel="noopener noreferrer">ImmiAccount · 继续检查申请草稿</a></p>` : ""}</div><div class="task-actions"><button class="icon-button" data-edit="${task.id}" title="编辑事项" aria-label="编辑 ${escapeHtml(task.title)}"><i data-lucide="pencil"></i></button><button class="icon-button" data-delete="${task.id}" title="删除事项" aria-label="删除 ${escapeHtml(task.title)}"><i data-lucide="trash-2"></i></button></div></div>`).join("") : '<p class="muted small">今天先留白。</p>';
  const note = state.days[selectedDate] || { flight: false, flightNote: "", hotelCheck: false, hotelNote: "", note: "" };
  element("flight-check").checked = note.flight;
  element("flight-note").value = note.flightNote;
  element("hotel-cancel-routine").hidden = selectedDate > "2026-12-05";
  element("hotel-cancel-check").checked = note.hotelCheck || false;
  element("hotel-cancel-note").value = note.hotelNote || "";
  element("day-note").value = note.note;
  element("save-status").textContent = "仅保存在当前浏览器";
  document.querySelector(".detail-panel").scrollTop = 0;
  icons();
}
function selectDay(date, scroll = false) {
  selectedDate = date;
  renderDays(); renderDetail();
  if (scroll && matchMedia("(max-width: 650px)").matches) document.querySelector(".detail-panel").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
element("days").addEventListener("click", event => { const card = event.target.closest("[data-date]"); if (card) selectDay(card.dataset.date, true); });
document.querySelectorAll("[data-period]").forEach(button => button.addEventListener("click", () => {
  period = button.dataset.period;
  document.querySelectorAll("[data-period]").forEach(tab => { tab.classList.toggle("active", tab === button); tab.setAttribute("aria-pressed", String(tab === button)); });
  if (period !== "all" && selectedDate.slice(5, 7) !== period) selectDay(dates.find(day => day.iso.slice(5, 7) === period).iso);
  else renderDays();
}));
["category", "hide-done"].forEach(id => element(id).addEventListener("change", renderDays));
for (const [id, offset] of [["prev-day", -1], ["next-day", 1]]) element(id).addEventListener("click", () => {
  const index = dates.findIndex(day => day.iso === selectedDate) + offset;
  if (dates[index]) {
    if (period !== "all" && dates[index].iso.slice(5, 7) !== period) document.querySelector('[data-period="all"]').click();
    selectDay(dates[index].iso);
  }
});
element("tasks").addEventListener("change", event => {
  const task = state.tasks.find(item => item.id === event.target.dataset.check);
  if (task) { task.done = event.target.checked; persist(); renderDays(); event.target.closest(".task").classList.toggle("done", task.done); }
});
function openTask(task) {
  editingId = task?.id || null;
  element("dialog-title").textContent = task ? "编辑事项" : "添加事项";
  for (const [field, value] of Object.entries({ title: task?.title || "", date: task?.date || selectedDate, time: task?.time || "", category: task?.category || categories[0], status: task?.status || "planned", note: task?.note || "" })) element(`task-${field}`).value = value;
  element("task-dialog").showModal();
  element("task-title").focus();
}
element("add-task").addEventListener("click", () => openTask());
element("close-dialog").addEventListener("click", () => element("task-dialog").close());
element("tasks").addEventListener("click", event => {
  const edit = event.target.closest("[data-edit]");
  const remove = event.target.closest("[data-delete]");
  if (edit) openTask(state.tasks.find(task => task.id === edit.dataset.edit));
  if (remove) {
    const task = state.tasks.find(item => item.id === remove.dataset.delete);
    if (confirm(`删除“${task.title}”？`)) { state.tasks = state.tasks.filter(item => item.id !== task.id); persist(); renderDays(); renderDetail(); }
  }
});
element("task-form").addEventListener("submit", event => {
  event.preventDefault();
  const task = { id: editingId || `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, done: false };
  for (const field of ["title", "date", "time", "category", "status", "note"]) task[field] = element(`task-${field}`).value.trim();
  if (!task.title || !isDate(task.date)) { notify("请填写事项，并选择当前计划范围内的日期。"); return; }
  const index = state.tasks.findIndex(item => item.id === editingId);
  if (index >= 0) { task.done = state.tasks[index].done; if (state.tasks[index].sourceUrl) task.sourceUrl = state.tasks[index].sourceUrl; state.tasks[index] = task; } else state.tasks.push(task);
  persist(); element("task-dialog").close();
  if (period !== "all" && task.date.slice(5, 7) !== period) document.querySelector('[data-period="all"]').click();
  selectDay(task.date);
});
function saveDayNote() {
  state.days[selectedDate] = { flight: element("flight-check").checked, flightNote: element("flight-note").value, hotelCheck: element("hotel-cancel-check").checked, hotelNote: element("hotel-cancel-note").value, note: element("day-note").value };
  persist();
}
["flight-note", "hotel-cancel-note", "day-note"].forEach(id => element(id).addEventListener("input", saveDayNote));
["flight-check", "hotel-cancel-check"].forEach(id => element(id).addEventListener("change", saveDayNote));
element("export").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
  const link = document.createElement("a"); link.href = url; link.download = `AussieGo-${new Date().toISOString().slice(0, 10)}.json`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
element("import").addEventListener("click", () => element("import-file").click());
element("import-file").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (file.size > 5000000) throw new Error("File too large");
    const imported = JSON.parse(await file.text());
    if (!validState(imported)) throw new Error("Invalid backup");
    if (confirm("恢复备份会替换当前所有事项与笔记。继续吗？")) { state = imported; persist(); renderDays(); renderDetail(); renderCore40(); notify("备份已恢复。"); }
  } catch { notify("无法恢复：请选择有效的 AussieGo JSON 备份（不超过 5 MB）。"); }
  event.target.value = "";
});
element("print").addEventListener("click", () => window.print());
document.querySelectorAll("[data-map-query]").forEach(button => button.addEventListener("click", () => {
  const query = button.dataset.mapQuery;
  const title = button.dataset.mapTitle;
  document.querySelectorAll("[data-map-query]").forEach(stop => {
    const active = stop === button;
    stop.classList.toggle("active", active);
    stop.setAttribute("aria-pressed", String(active));
  });
  element("map-location-title").textContent = title;
  element("photo-map").title = `${title} Google 地图`;
  element("photo-map").src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  element("map-open-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}));
const longReefPoints = [
  { name: "Griffith Park", coordinates: [-33.7404725, 151.3042300] },
  { name: "Fisherman's Beach", coordinates: [-33.7364970, 151.3059931] },
  { name: "Long Reef Headland", coordinates: [-33.7419800, 151.3171101] },
  { name: "Long Reef Boardwalk", coordinates: [-33.7430119, 151.3105947] },
  { name: "Long Reef Beach", coordinates: [-33.7448357, 151.3046623] },
];
if (window.L && element("long-reef-map")) {
  const longReefMap = L.map("long-reef-map", { scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(longReefMap);
  const routeCoordinates = [
    longReefPoints[0].coordinates,
    longReefPoints[1].coordinates,
    [-33.7387229, 151.3067440],
    [-33.7391262, 151.3116108],
    [-33.7416102, 151.3148736],
    longReefPoints[2].coordinates,
    longReefPoints[3].coordinates,
    [-33.7442956, 151.3078348],
    longReefPoints[4].coordinates,
  ];
  const longReefMarkers = longReefPoints.map((point, index) => L.marker(point.coordinates, {
    icon: L.divIcon({ className: "", html: `<span class="route-marker">${index + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }),
  }).addTo(longReefMap).bindPopup(`<strong>${index + 1}. ${point.name}</strong><br><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${point.name}, Collaroy NSW`)}" target="_blank" rel="noopener noreferrer">在 Google Maps 打开</a>`));
  L.polyline(routeCoordinates, { color: "#20211e", weight: 8, opacity: .72, lineCap: "round", lineJoin: "round" }).addTo(longReefMap);
  const longReefRoute = L.polyline(routeCoordinates, { color: "#f4f0e7", weight: 4, opacity: 1, dashArray: "9 7", lineCap: "round" }).addTo(longReefMap);
  longReefMap.fitBounds(longReefRoute.getBounds(), { padding: [35, 35] });
  document.querySelectorAll("[data-long-reef-point]").forEach(button => button.addEventListener("click", () => {
    const index = Number(button.dataset.longReefPoint);
    longReefMap.flyTo(longReefPoints[index].coordinates, 16, { duration: .7 });
    longReefMarkers[index].openPopup();
  }));
  setTimeout(() => longReefMap.invalidateSize(), 0);
} else if (element("long-reef-map")) {
  element("long-reef-map").innerHTML = '<p>交互地图暂时无法加载，请使用上方 Google Maps 路线。</p>';
}
renderDays(); renderDetail(); renderCore40();
if (needsMigration) persist();
if (storageWarning) notify(storageWarning); const cityWalkPoints = [{ name: "Central Station（悉尼中央车站）", coordinates: [-33.8832, 151.2067], url: "https://transportnsw.info/" }, { name: "Queen Victoria Building（QVB 维多利亚女王大厦）", coordinates: [-33.8717, 151.2067], url: "https://www.qvb.com.au/" }, { name: "Circular Quay（环形码头）", coordinates: [-33.8614, 151.2108], url: "https://transportnsw.info/stop?q=200020" }, { name: "The Rocks & La Renaissance Patisserie", coordinates: [-33.8592, 151.2082], url: "http://www.larenaissance.com.au/" }, { name: "岩石区海滨观景（远眺悉尼歌剧院 & 海港大桥）", coordinates: [-33.8587, 151.2101], url: "https://www.sydneyoperahouse.com/" }]; if (window.L && element("city-walk-map")) { const cityWalkMap = L.map("city-walk-map", { scrollWheelZoom: false }); L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(cityWalkMap); const cityWalkRouteCoords = [cityWalkPoints[0].coordinates, [-33.8780, 151.2062], cityWalkPoints[1].coordinates, [-33.8678, 151.2073], [-33.8636, 151.2086], cityWalkPoints[2].coordinates, [-33.8602, 151.2088], cityWalkPoints[3].coordinates, cityWalkPoints[4].coordinates]; const cityWalkMarkers = cityWalkPoints.map((point, index) => L.marker(point.coordinates, { icon: L.divIcon({ className: "", html: `<span class="route-marker">${index + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }) }).addTo(cityWalkMap).bindPopup(`<strong>${index + 1}. ${point.name}</strong><br><a href="${point.url}" target="_blank" rel="noopener noreferrer">官方网站 ↗</a>`)); L.polyline(cityWalkRouteCoords, { color: "#20211e", weight: 8, opacity: .72, lineCap: "round", lineJoin: "round" }).addTo(cityWalkMap); const cityWalkRoute = L.polyline(cityWalkRouteCoords, { color: "#f4f0e7", weight: 4, opacity: 1, dashArray: "9 7", lineCap: "round" }).addTo(cityWalkMap); cityWalkMap.fitBounds(cityWalkRoute.getBounds(), { padding: [35, 35] }); document.querySelectorAll("[data-city-walk-point]").forEach(button => button.addEventListener("click", () => { const index = Number(button.dataset.cityWalkPoint); cityWalkMap.flyTo(cityWalkPoints[index].coordinates, 16, { duration: .7 }); cityWalkMarkers[index].openPopup(); })); setTimeout(() => cityWalkMap.invalidateSize(), 0); } else if (element("city-walk-map")) { element("city-walk-map").innerHTML = '<p>交互地图暂时无法加载，请使用上方 Google Maps 路线。</p>'; }
