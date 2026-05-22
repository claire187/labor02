// 全套闯关题库（四关各 8 题）

export const LEVELS = [
  {
    id: "de",
    name: "以劳树德｜德行关卡",
    tagline: "劳动尽责担当，点滴里见品行。",
    hero: "./assets/de-card.jpg",
    scene: "./assets/de-card.jpg",
    questions: [
      {
        text: "值日时故意偷懒，把任务推给同学做，这种做法对吗？",
        options: ["对", "错"],
        answerIndex: 1,
        explain: "劳动应当尽责担当，推诿劳动缺乏劳动品德。",
      },
      {
        text: "借用劳动工具用完后，主动擦拭整理并归位摆放，值得学习？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "爱护工具、用后归位，体现责任感与规则意识。",
      },
      {
        text: "看到他人辛苦劳作，出言嘲讽取笑，违背劳动美德？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "尊重劳动者是基本礼貌，嘲讽会伤害他人也损害自身品格。",
      },
      {
        text: "班级集体大扫除，主动承担脏乱的劳动区域，体现奉献精神？",
        options: ["对", "错"],
        answerIndex: 0,
        explain: "主动承担“难活脏活”，体现担当与集体意识。",
      },
      {
        text: "觉得体力劳动低人一等，不愿动手做事，想法错误？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "劳动没有高低贵贱，肯动手、会劳动是成长的重要能力。",
      },
      {
        text: "劳动中不小心损坏物品，主动承认并尝试弥补，品行端正？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "敢承担、会补救，比逃避更体现责任与诚信。",
      },
      {
        text: "只做表面劳动，应付检查就草草结束，不算真诚劳动？",
        options: ["对", "错"],
        answerIndex: 0,
        explain: "劳动重在真实投入与过程质量，敷衍会影响集体与自我成长。",
      },
      {
        text: "主动帮助长辈分担家务，是尊重劳动的表现？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "家务劳动同样重要，分担家务体现孝亲与责任。",
      },
    ],
  },
  {
    id: "zhi",
    name: "以劳增智｜智慧关卡",
    tagline: "劳动有方法，巧手更聪明。",
    hero: "./assets/zhi-card.jpg",
    scene: "./assets/zhi-card.jpg",
    questions: [
      {
        text: "清理桌面水渍，最合适的工具是？",
        options: ["干抹布", "扫把", "剪刀"],
        answerIndex: 0,
        explain: "水渍需要吸水清理，干抹布更合适。",
      },
      {
        text: "垃圾分类中，废旧书本属于哪一类？",
        options: ["可回收物", "厨余垃圾", "有害垃圾"],
        answerIndex: 0,
        explain: "纸类可回收，便于资源再利用。",
      },
      {
        text: "收纳衣物时，哪种折叠方式更节省衣柜空间？",
        options: ["平铺堆放", "竖向折叠收纳", "随意团放"],
        answerIndex: 1,
        explain: "竖向折叠更省空间，也方便拿取。",
      },
      {
        text: "给绿植浇水，最佳浇水时间一般是？",
        options: ["正午烈日下", "早晚时段", "深夜"],
        answerIndex: 1,
        explain: "早晚蒸发少、温差小，更利于植物吸收。",
      },
      {
        text: "擦拭玻璃不留水渍，搭配哪种方式效果更好？",
        options: ["干湿布交替擦", "只用水猛冲", "干布干擦"],
        answerIndex: 0,
        explain: "先湿擦带走污渍，再干擦收尾，减少水痕。",
      },
      {
        text: "搬运较轻书本摞放，稳妥做法是？",
        options: ["分层堆叠整齐", "一次性高高堆起", "随意堆叠"],
        answerIndex: 0,
        explain: "分层整齐更稳，减少滑落与磕碰。",
      },
      {
        text: "厨房处理果皮菜叶，应投入哪个垃圾桶？",
        options: ["厨余垃圾", "其他垃圾", "可回收物"],
        answerIndex: 0,
        explain: "果皮菜叶属于厨余垃圾，可堆肥处理。",
      },
      {
        text: "整理图书，常规按照什么顺序摆放更易查找？",
        options: ["类别大小排序", "胡乱堆放", "按颜色摆放"],
        answerIndex: 0,
        explain: "按类别（再按大小/编号）更利于检索和管理。",
      },
    ],
  },
  {
    id: "ti",
    name: "以劳强体｜体魄关卡",
    tagline: "劳动要安全，身体更强健。",
    hero: "./assets/ti-card.jpg",
    scene: "./assets/ti-card.jpg",
    questions: [
      {
        text: "长时间弯腰劳作，间隔多久起身活动身体为宜？",
        options: ["十几分钟", "数小时不动", "劳作结束再休息"],
        answerIndex: 0,
        explain: "间隔活动能减轻肌肉负担，保护腰背。",
      },
      {
        text: "户外田间劳作，首要做好哪项防护？",
        options: ["防晒防暑", "佩戴首饰", "穿拖鞋作业"],
        answerIndex: 0,
        explain: "户外劳作要防晒、防暑、补水，避免中暑与晒伤。",
      },
      {
        text: "搬运重物时，正确发力部位是？",
        options: ["腿部发力", "腰部猛力扭转", "单手拉扯"],
        answerIndex: 0,
        explain: "下蹲用腿发力更安全，避免伤腰。",
      },
      {
        text: "劳动出汗后，立刻大口喝冰水是否健康？",
        options: ["不健康", "健康", "无所谓"],
        answerIndex: 0,
        explain: "应小口温水补给，避免刺激肠胃与血管。",
      },
      {
        text: "高空擦拭窗户外侧，必须做好防护措施？",
        options: ["必须防护", "不用在意", "胆大即可"],
        answerIndex: 0,
        explain: "高空作业风险高，必须有安全防护与成人指导。",
      },
      {
        text: "体力劳动能有效锻炼肌肉、增强身体素质？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "合理劳动可增强力量与耐力，但要注意安全与休息。",
      },
      {
        text: "劳作过程中身体酸痛，应当立刻停下休息调整？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "出现不适要及时休息，必要时寻求帮助。",
      },
      {
        text: "穿宽松合脚的衣物劳动，能避免磕碰受伤？",
        options: ["对", "错"],
        answerIndex: 0,
        explain: "合适衣物与鞋子能减少绊倒、划伤等意外。",
      },
    ],
  },
  {
    id: "mei",
    name: "以劳育美｜美育关卡",
    tagline: "劳动创美好，生活更有品味。",
    hero: "./assets/mei-card.jpg",
    scene: "./assets/mei-card.jpg",
    questions: [
      {
        text: "整齐洁净的教室环境，是劳动创造出的美感？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "整洁本身就是一种美，来自每个人的用心劳动。",
      },
      {
        text: "修剪花草造型，能打造自然美观的校园景致？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "园艺劳动让环境更有层次与观赏性。",
      },
      {
        text: "杂乱无章的物品摆放，无法呈现生活美感？",
        options: ["对", "错"],
        answerIndex: 0,
        explain: "有秩序的摆放让空间更舒适，也更美观。",
      },
      {
        text: "手工编织、泥塑创作，属于劳动催生的艺术美？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "手作是劳动与审美的结合，能表达创造力。",
      },
      {
        text: "规整道路、美化宣传栏，劳动让校园颜值提升？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "公共空间的美来自大家共同维护。",
      },
      {
        text: "用心打理居家空间，整洁布局自带生活美学？",
        options: ["对", "错"],
        answerIndex: 0,
        explain: "整洁有序让生活更舒心，也体现审美。",
      },
      {
        text: "统一规范摆放运动器材，兼具秩序美与实用美？",
        options: ["是", "否"],
        answerIndex: 0,
        explain: "规范摆放既美观又便于使用和安全管理。",
      },
      {
        text: "亲手制作劳动手作礼物，饱含心意独具美感？",
        options: ["正确", "错误"],
        answerIndex: 0,
        explain: "亲手制作体现心意，劳动让礼物更有温度。",
      },
    ],
  },
];

export const MEDALS = {
  base: {
    title: "勤劳小达人",
    subtitle: "劳动最光荣",
  },
  full: {
    title: "五育劳动之星",
    subtitle: "以劳树德·以劳增智·以劳强体·以劳育美",
  },
};
