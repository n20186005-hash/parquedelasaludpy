export const locales = ["zh", "en", "gn", "es"] as const;

export type Locale = (typeof locales)[number];

type TextCard = { title: string; body: string };

export const siteMeta = {
  name: "Parque de la Salud",
  domain: "parquedelasaludpy.com",
  mapsUrl: "https://maps.app.goo.gl/Uy3fRfUqajTgif866",
  address: "Doctor Manuel Peña, Augusto Roa Bastos y, Asunción 8000, Paraguay",
  addressZh: "巴拉圭亚松森 Doctor Manuel Peña 与 Augusto Roa Bastos 街交汇处，邮编 8000",
  plusCode: "PCFC+P4 Asunción, Paraguay",
  plusCodeZh: "PCFC+P4 亚松森 巴拉圭",
  phone: "+595212231413",
  rating: "4.7",
  reviewCount: "6,404",
  type: "公园",
  heroImage: "/gallery/parquedelasaludpy-22.jpg",
  ogImage: "/gallery/parquedelasaludpy-22.jpg",
  galleryImages: Array.from({ length: 22 }, (_, index) => ({
    src: `/gallery/parquedelasaludpy-${index + 1}.jpg`,
    index: index + 1,
  })),
} as const;

const languageNames: Record<Locale, string> = {
  zh: "中文",
  en: "English",
  gn: "Avañe'ẽ",
  es: "Español",
};

export type PageContent = {
  localeName: string;
  title: string;
  description: string;
  nav: {
    overview: string;
    science: string;
    experience: string;
    gallery: string;
    practical: string;
    faq: string;
    links: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    summary: string;
    ratingLabel: string;
    typeLabel: string;
    addressLabel: string;
    phoneLabel: string;
    plusCodeLabel: string;
    mapsCta: string;
    galleryCta: string;
  };
  metricsTitle: string;
  metrics: Array<{ label: string; value: string }>;
  story: {
    title: string;
    intro: string;
    cards: TextCard[];
  };
  insights: {
    title: string;
    intro: string;
    cards: TextCard[];
  };
  technical: {
    title: string;
    intro: string;
    rows: Array<{ dimension: string; value: string; note: string }>;
  };
  routeProfile: {
    title: string;
    intro: string;
    stages: Array<{ title: string; elevation: string; body: string }>;
  };
  astronomy: {
    title: string;
    intro: string;
    cards: TextCard[];
  };
  faq: {
    title: string;
    intro: string;
    groups: Array<{
      category: string;
      items: Array<{ question: string; answer: string }>;
    }>;
  };
  photos: {
    title: string;
    intro: string;
    mapsCta: string;
    altPrefix: string;
  };
  reviews: {
    title: string;
    intro: string;
    mapsCta: string;
    themes: TextCard[];
  };
  transport: {
    title: string;
    intro: string;
    cards: TextCard[];
  };
  visit: {
    title: string;
    cards: TextCard[];
  };
  // 首屏决策信息卡（P0：把 horario/ubicación/acceso/km/servicios 前置）
  quickFacts?: {
    title: string;
    items: Array<{ label: string; value: string; note?: string }>;
    verifiedLabel: string;
    verifiedValue: string;
    sourceLabel: string;
    sourceValue: string;
  };
  // 首页强内链到西语子页面（P1）
  explore?: {
    title: string;
    links: Array<{ title: string; description: string; href: string }>;
  };
  editorial: {
    title: string;
    body: string;
  };
  science: {
    title: string;
    intro: string;
    modules: Array<{
      number: string;
      tag: string;
      title: string;
      intro: string;
      blocks: Array<{ heading: string; text: string }>;
    }>;
  };
  links: {
    title: string;
    intro: string;
    items: Array<{ title: string; href: string; description: string }>;
  };
  footer: {
    copyright: string;
    disclaimer: string;
    mapsLabel: string;
  };
};

export const localizedPath = (locale: Locale) => (locale === "zh" ? "/zh/" : `/${locale}/`);

// x-default 指向西班牙语主版本（巴拉圭本地搜索为主），其余语言版本映射到对应 es 路径。
export const xDefaultPath = (path: string): string => {
  if (!path || path === "/") return "/es/";
  const matched = path.match(/^\/(zh|en|gn|es)\/(.*)$/);
  if (matched) return `/es/${matched[2]}`;
  return "/es/";
};

export const alternateLinks = locales.map((locale) => ({
  locale,
  label: languageNames[locale],
  href: localizedPath(locale),
}));

export const contentByLocale: Record<Locale, PageContent> = {
  zh: {
    localeName: "中文",
    title: "Parque de la Salud | 巴拉圭亚松森城市健康公园指南",
    description:
      "面向中文、英文、瓜拉尼文与西班牙文访客的 Parque de la Salud 单页科普指南，涵盖地理背景、城市生态、交通方式、现场照片与官方延伸链接。",
    nav: {
      overview: "概览",
      science: "深度科普",
      experience: "动线",
      gallery: "照片",
      practical: "实用信息",
      faq: "问答",
      links: "官方链接",
    },
    hero: {
      eyebrow: "巴拉圭亚松森 | 城市绿洲与公共健康公园",
      headline: "Parque de la Salud",
      summary:
        "本站以非盈利景点科普为目标，聚焦 Parque de la Salud 的地理位置、城市生态、到访方式与现场照片，不承载预订、促销或商业背书。",
      ratingLabel: "Google 评分",
      typeLabel: "类型",
      addressLabel: "地址",
      phoneLabel: "电话",
      plusCodeLabel: "Plus Code",
      mapsCta: "在 Google 地图上查看位置",
      galleryCta: "查看现场照片",
    },
    metricsTitle: "基础信息",
    metrics: [
      { label: "场所定位", value: "亚松森中心城区的公共绿地与休闲公园" },
      { label: "核心体验", value: "林荫步道、草坪花园、亲子与社区活动" },
      { label: "城市背景", value: "巴拉圭首都，IPS 医疗园区周边" },
      { label: "适合人群", value: "家庭、散步者、自然观察与城市旅人" },
    ],
    story: {
      title: "历史、背景与城市语境",
      intro:
        "Parque de la Salud 是亚松森城市肌理中的一片公共绿意，它的意义不只在于植被与步道，更在于它把「健康、自然与城市生活」连接起来。",
      cards: [
        {
          title: "名称与缘起",
          body:
            "「Parque de la Salud」在西班牙语中意为「健康公园」。它依托巴拉圭社会保险局（IPS）的医疗园区而存在，最初被设想为陪伴医院与诊疗空间的疗愈性绿地——让看病、陪护与康复的人也能拥有一处安静的自然环境。",
        },
        {
          title: "城市绿肺的角色",
          body:
            "亚松森位于巴拉圭河东岸，属亚热带湿润气候。随着城市密度上升，这类公共公园成为调节微气候、提供遮荫与休憩的「城市绿肺」，也是邻里日常散步与周末聚会的场所。",
        },
        {
          title: "市民文化与日常",
          body:
            "今天，公园由绿地、步道与开放空间组成，承载晨练、亲子、遛狗与社区活动。它既是医疗园区的缓冲带，也是普通市民共享的城市客厅，体现了「健康不只属于医院」的公共理念。",
        },
      ],
    },
    insights: {
      title: "自然与生态观察",
      intro: "可以从植被、城市生物与微气候三个维度理解这片城市绿地。",
      cards: [
        {
          title: "树木与遮荫",
          body:
            "园内以乔木、草坪与花境为主，为炎热的亚松森午后提供连续遮荫。行道树与林地共同降低地表温度，是城市热岛中的清凉节点。",
        },
        {
          title: "城市生物",
          body:
            "绿地吸引鸟类、昆虫与小型城市动物。观察麻雀、鸽类与传粉昆虫在花境间的活动，是理解城市生物多样性的入门。",
        },
        {
          title: "微气候与雨水",
          body:
            "植被与透水地面帮助滞留雨水、补充地下水分，并改善局部空气质量。这类低干预的绿地管理，正契合「健康公园」的生态定位。",
        },
      ],
    },
    technical: {
      title: "基础空间与地理数据",
      intro:
        "以下结构化数据概括 Parque de la Salud 的名称、城市归属、地址、气候与管理背景，帮助访客以地理学视角快速理解其空间特征。",
      rows: [
        { dimension: "名称", value: "Parque de la Salud", note: "西班牙语意为「健康公园」" },
        { dimension: "所在城市", value: "亚松森（Asunción）", note: "巴拉圭首都" },
        { dimension: "详细地址", value: "Doctor Manuel Peña, Augusto Roa Bastos y", note: "邮编 8000" },
        { dimension: "Plus Code", value: "PCFC+P4", note: "亚松森中心城区" },
        { dimension: "场所类型", value: "城市公园 / 公共绿地", note: "服务于市民与访客" },
        { dimension: "管理机构", value: "巴拉圭社会保险局（IPS）", note: "与 IPS 医疗园区相邻" },
        { dimension: "气候带", value: "亚热带湿润气候", note: "夏季湿热、冬季温和" },
        { dimension: "访客评分", value: "4.7 / 5", note: "约 6,404 条公开评价" },
      ],
    },
    routeProfile: {
      title: "走进公园：空间动线",
      intro:
        "Parque de la Salud 不是远郊目的地，而是一处嵌在城市街区中的连续绿地。理解它的空间序列，能让你更从容地安排散步与停留。",
      stages: [
        {
          title: "入口与林荫道",
          elevation: "第 1 段 · 城市街角",
          body: "从周边街区进入公园，首先是一段林荫步道，连接医疗园区与开放草坪。清晨与傍晚是人流最温和的时段。",
        },
        {
          title: "中央草坪与花园",
          elevation: "第 2 段 · 核心绿地",
          body: "沿步道进入中央草坪与花境区，这里适合铺开野餐垫、带孩子玩耍或静坐阅读。开放空间也是社区活动的常用场地。",
        },
        {
          title: "休憩角与回程",
          elevation: "第 3 段 · 林下空间",
          body: "公园边缘设有坐凳与遮荫区，可远眺城市肌理后原路返回。全程平缓、无障碍友好，适合各年龄层慢行。",
        },
      ],
    },
    astronomy: {
      title: "气候与最佳到访时段",
      intro:
        "远离河海之后，城市公园的真正价值在于日常的光线与季节节律。理解它们，能让到访更舒适。",
      cards: [
        {
          title: "亚热带的季节",
          body: "亚松森属亚热带湿润气候，夏季（约 11 月至 3 月）炎热多雨，冬季（约 6 月至 8 月）温和干爽。凉爽的旱季往往更适合长时间户外活动。",
        },
        {
          title: "一日中的最佳时段",
          body: "清晨与傍晚气温最宜人、光线柔和，是散步与摄影的好时机；正午阳光强烈，建议多在林荫下活动并补充水分。",
        },
        {
          title: "光线与摄影",
          body: "清晨的斜射光让树影与草坪更有层次，傍晚的金色时刻适合拍摄城市天际线。若以拍照为主，时段选择往往比「是否晴天」更重要。",
        },
      ],
    },
    faq: {
      title: "常见地理与出行释疑",
      intro:
        "为了帮助您做出合理的行程决策，我们基于实地地理条件与高频到访反馈，将常见问题归纳为以下三个核心维度：",
      groups: [
        {
          category: "一、地理与场所",
          items: [
            {
              question: "Parque de la Salud 是什么类型的场所？",
              answer:
                "它是一处城市公共公园 / 绿地，与 IPS 医疗园区相邻，兼具疗愈性自然空间与市民休闲功能，并非商业游乐场。",
            },
            {
              question: "它在亚松森的什么位置？",
              answer:
                "位于中心城区，地址为 Doctor Manuel Peña 与 Augusto Roa Bastos 街交汇处（邮编 8000），可用 Plus Code PCFC+P4 精确定位。",
            },
            {
              question: "园内有什么自然价值？",
              answer:
                "乔木、草坪与花境为城市提供遮荫、生物栖息与雨水滞留，是理解城市生态的小型样本，也契合「健康公园」的定位。",
            },
          ],
        },
        {
          category: "二、交通与到达",
          items: [
            {
              question: "从机场怎么到？",
              answer:
                "最近的机场是亚松森的 Silvio Pettirossi 国际机场（ASU），可经市区道路或网约车前往公园，车程约数十分钟。",
            },
            {
              question: "公共交通方便吗？",
              answer:
                "多条市区公交线路途经 Hospital de Clínicas 一带，下车后步行即可到达；具体线路与班次建议以当地实时信息为准。",
            },
            {
              question: "自驾与停车方便吗？",
              answer:
                "公园嵌入城区街巷，周边以街区停车为主；高峰期车位有限，建议预留步行接驳时间，并留意单行与收费时段。",
            },
          ],
        },
        {
          category: "三、安全与游玩建议",
          items: [
            {
              question: "适合带老人和儿童吗？",
              answer:
                "园路平缓、无障碍友好，适合家庭散步；儿童应在草坪与看护区域活动，注意防晒、补水与看护。",
            },
            {
              question: "需要担心天气吗？",
              answer:
                "夏季午后有雷阵雨与高温，建议清晨或傍晚前往并携带饮水、防晒；冬季更舒适，但仍建议备一件薄外套。",
            },
            {
              question: "现场有哪些设施？",
              answer:
                "以开放草坪、步道、坐凳与遮荫区为主；餐饮与医疗配套集中在周边街区与 IPS 园区，建议自备饮水。",
            },
          ],
        },
      ],
    },
    photos: {
      title: "现场照片",
      intro:
        "涵盖林荫步道、中央草坪、花境与城市天际线的现场影像，可作为到访前的视觉参考。首屏背景同样取自这组现场图库。",
      mapsCta: "在 Google 地图上查看位置",
      altPrefix: "Parque de la Salud 现场照片",
    },
    reviews: {
      title: "访客观察",
      intro: "来自访客的高频反馈被归纳为三个具体的观察维度，帮助建立合理的到访预期。",
      mapsCta: "在 Google 地图上查看位置",
      themes: [
        {
          title: "绿意与安宁",
          body:
            "高评分首先来自「城市中心却很安静」的对比：连续的树荫与开阔草坪，让看病或通勤之余的人有一处可以喘息的自然空间。",
        },
        {
          title: "社区客厅",
          body:
            "公园被许多访客视为邻里见面的公共场所，晨练、亲子与遛狗在此交织，是这条街区区别于纯医疗功能的记忆点。",
        },
        {
          title: "体验随天气变化",
          body:
            "实际体验受气温与降雨影响明显：干爽的凉季更适合长时间停留，炎热的夏季午后则建议清晨或傍晚前往。",
        },
      ],
    },
    transport: {
      title: "怎么到这里",
      intro:
        "Parque de la Salud 位于亚松森中心城区，通常需要先抵达市区，再完成最后一段步行或短驳。",
      cards: [
        {
          title: "区域机场",
          body:
            "最近的机场是亚松森的 Silvio Pettirossi 国际机场（ASU），位于都会区内的 Luque 一带，到公园车程约数十分钟。",
        },
        {
          title: "自驾抵达",
          body:
            "从市中心沿市区道路前往 Doctor Manuel Peña 与 Augusto Roa Bastos 交汇处，公园嵌于街区之中，周边以街区停车为主。",
        },
        {
          title: "公交加步行",
          body:
            "多条市区公交线路途经 Hospital de Clínicas 一带，下车后步行即可到达公园；具体线路与班次以当地实时信息为准。",
        },
        {
          title: "出租车与网约车",
          body:
            "亚松森的出租车与网约车（如 Bolt、Uber 等）覆盖城区，直达公园周边街角最为省心，适合携带老人或儿童的家庭。",
        },
      ],
    },
    visit: {
      title: "到访建议",
      cards: [
        {
          title: "最佳时段",
          body: "若以散步与摄影为主，建议优先考虑清晨或傍晚。凉季（约 6 月至 8 月）更舒适，适合较长时间停留。",
        },
        {
          title: "绿意兼顾",
          body: "上午可在中央草坪与花境区放松，午后多在林荫下活动。正午阳光强烈，注意补水与防晒。",
        },
        {
          title: "停留时长",
          body: "含步行与休憩，安排 1–2 小时较从容；若叠加周边 IPS 园区或街区探访，可预留半天。",
        },
        {
          title: "现场安全",
          body: "城市公园注意防晒、补水；留意当日高温与雷阵雨提示；带少量现金以备街边消费；贵重物品随身保管。",
        },
      ],
    },
    editorial: {
      title: "编辑说明",
      body:
        "本站以非盈利景点科普为目标，因此页面优先提供位置、环境语境、交通方式、现场照片与官方资料，而不是商业导流、价格刺激或夸张宣传语。",
    },
    science: {
      title: "深度科普：跨学科视野下的 Parque de la Salud",
      intro:
        "作为独立的非盈利科普站点，我们不满足于表面风光。以下四个模块从植物学、疗愈景观学、微气候水文与语言文化志四个角度，还原这座「亚松森城市绿肺」的真实百科厚度。",
      modules: [
        {
          number: "01",
          tag: "植物学",
          title: "植物学与亚松森城市生态学",
          intro:
            "Parque de la Salud 不只是「有树有草」的休闲绿地。从城市生态学视角看，它是嵌入亚松森高密度城区的活体样本——一片被认真保留下来的南美大西洋森林（Bosque Atlántico）城市残迹。",
          blocks: [
            {
              heading: "本土植被与物种多样性",
              text:
                "园内保留着巴拉圭原生乔木群落，其中就包括被称为 Tajy 的粉红风铃木（Lapacho，巴拉圭国树之一）。在亚热带湿润气候下，这些乔木遵循明显的物候节律——旱季末至春季集中开花，为传粉昆虫提供关键蜜源，并对本地土壤表现出良好适应性。",
            },
            {
              heading: "城市生物廊道",
              text:
                "公园与亚松森植物园（Jardín Botánico）等绿地共同构成城市野生动物（鸟类、传粉昆虫与小型哺乳动物）的迁徙走廊与避难所。对一座以水泥街区为主的首都而言，这片连续绿意是生物多样性的「踏脚石」。",
            },
            {
              heading: "本土与外来物种的平衡",
              text:
                "作为人工干预的城市公园，其植被管理体系需要主动防范外来入侵物种，维持本土生态群落的健康。园内的生态苗圃（Vivero）专门培育林木、观赏植物与本土药用植物，并沿步道为树木配挂植物学标签，成为公众自然认知的入口。",
            },
          ],
        },
        {
          number: "02",
          tag: "疗愈景观学",
          title: "疗愈景观学与医疗建筑史",
          intro:
            "「健康（Salud）」二字并非装饰。从环境心理学与公共卫生史两条线索，可以读懂这座公园被设计的深层逻辑。",
          blocks: [
            {
              heading: "疗愈花园的设计理念",
              text:
                "公园的步道材质、色彩搭配、芳香植物与近旁水景的声音，都参照「环境心理学」原则，用以降低康复期患者与访客的焦虑、心率与血压。这是一种把自然当作「被动医疗」的疗愈景观学（Therapeutic Landscapes）实践。",
            },
            {
              heading: "从「治愈」到「预防」的医学逻辑",
              text:
                "公园由巴拉圭社会保险局（IPS）于 2007 年 12 月 14 日落成启用，位于圣多明各街区（Barrio Santo Domingo），紧邻 IPS 中央医院。它象征着公共卫生政策从「疾病治疗」向「预防与身心健康」转向的空间标志。",
            },
            {
              heading: "为康复者而设的纯步行空间",
              text:
                "为保障康复期患者、Vida Plena 长者俱乐部成员与散步者的安全与宁静，园区实行严格的「纯步行」管理，禁止自行车驶入；并专设护理站（Puesto de enfermería），由专业人员提供免费的血压、血糖与体重监测，把疾病预防无缝衔接进自然空间。",
            },
          ],
        },
        {
          number: "03",
          tag: "微气候与水文",
          title: "微气候调节与地质水文",
          intro:
            "作为仅次于亚松森植物园的第二大绿地，Parque de la Salud 在城市的气象与水利层面都扮演着「基础设施」角色。",
          blocks: [
            {
              heading: "缓解城市热岛效应",
              text:
                "茂密的树冠层通过蒸腾作用（Transpiration）持续带走热量，在周边硬化街区之间形成显著的「冷岛效应」，有效削弱城市热岛（UHI）带来的高温与不适。",
            },
            {
              heading: "城市海绵与雨水径流控制",
              text:
                "亚松森夏季多暴雨。公园的透水地表、草坪与深根系植物像海绵一样吸收降水，延缓地表径流，从而减轻周边街区下水道系统的排涝压力——这是一种低成本的「基于自然的解决方案」。",
            },
            {
              heading: "土壤与地质基底",
              text:
                "园内保留约 6 公顷原始自然植被（Vegetación natural virgen），被市政府与 IPS 共同确立为自然保护区（Reserva Natural）与城市自然遗产（Patrimonio Natural）。深厚的土壤层与根系网络，正是其生态与水利功能得以发挥的地质基础。",
            },
          ],
        },
        {
          number: "04",
          tag: "语言学",
          title: "语言学与地方文化志",
          intro:
            "在科普植物与动物的同时，引入西班牙语与瓜拉尼语（Avañe'ẽ）的双语词源，能让我们看见原住民对自然更深的理解。",
          blocks: [
            {
              heading: "双语语境下的自然认知",
              text:
                "瓜拉尼语中，粉红风铃木被称为 Tajy——这类原住民词汇往往凝结着对物种物候、用途与生态关系的长期观察。双语植物标签不仅是语言保护，也是一种更厚重的自然科普。",
            },
            {
              heading: "前工业时代的土地使用",
              text:
                "在 IPS 医疗园区与公园建立之前，这片土地属于亚松森城市扩张边缘的普通地表肌理。理解其从自然基底到制度性绿地（institutional green space）的变迁，是地理志层面不可或缺的一页。",
            },
            {
              heading: "城市绿地的文化意义",
              text:
                "当一座公园被命名为「健康公园」，它同时承载着公共卫生、市民日常与在地语言三重叙事。这种跨学科的「地方感」，正是深度科普希望传递的价值。",
            },
          ],
        },
      ],
    },
    links: {
      title: "官方延伸链接",
      intro:
        "以下站点可用于继续了解亚松森与巴拉圭在政务、旅游、环境与城市绿地方面的权威公共信息。",
      items: [
        {
          title: "巴拉圭社会保险局（IPS - Instituto de Previsión Social）",
          href: "https://www.ips.gov.py/",
          description:
            "IPS 为巴拉圭社会保险局，是 Parque de la Salud 的直接官方管理与维护机构，是最具权威性的首选出站链接。",
        },
        {
          title: "巴拉圭国家旅游局（SENATUR - Secretaría Nacional de Turismo）",
          href: "https://senatur.gov.py/",
          description:
            "SENATUR 为巴拉圭官方的国家级旅游管理部门，适合作为地标百科类页面的权威旅游引用源。",
        },
        {
          title: "亚松森市政府（Municipalidad de Asunción）",
          href: "https://www.asuncion.gov.py/",
          description:
            "亚松森市的官方政务网站，涵盖该市的市政公园、基础设施与城市生态建设信息。",
        },
        {
          title: "Visit Paraguay（巴拉圭官方旅游门户）",
          href: "https://visitparaguay.travel/",
          description:
            "面向全球游客的官方旅游指南网站，提供该国核心景点的官方介绍。",
        },
        {
          title: "巴拉圭环境与可持续发展部（MADES - Ministerio del Ambiente y Desarrollo Sostenible）",
          href: "https://www.mades.gov.py/",
          description:
            "负责国家生态、城市绿地及环境保护的国家级部门，非常契合「健康公园」的生态与科普属性。",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Parque de la Salud 指南 · 保留所有权利。",
      disclaimer:
        "本网站是一个独立的第三方非盈利科普指南项目，我们与巴拉圭政府或任何官方机构均无隶属关系。",
      mapsLabel: "Google Maps →",
    },
  },
  en: {
    localeName: "English",
    title: "Parque de la Salud | Urban Health Park Guide in Asunción, Paraguay",
    description:
      "A four-language guide to Parque de la Salud with geographic context, urban ecology, transport options, on-site photos, and official reference links.",
    nav: {
      overview: "Overview",
      science: "Deep science",
      experience: "Experience",
      gallery: "Photos",
      practical: "Practical info",
      faq: "FAQ",
      links: "Official links",
    },
    hero: {
      eyebrow: "Asunción, Paraguay | An urban green space and public health park",
      headline: "Parque de la Salud",
      summary:
        "This is a non-profit educational guide to Parque de la Salud. It focuses on the park's location, urban ecology, how to get there, and on-site photos, without bookings, promotions, or commercial endorsements.",
      ratingLabel: "Google rating",
      typeLabel: "Type",
      addressLabel: "Address",
      phoneLabel: "Phone",
      plusCodeLabel: "Plus Code",
      mapsCta: "View on Google Maps",
      galleryCta: "Browse photos",
    },
    metricsTitle: "Key facts",
    metrics: [
      { label: "Place", value: "A public green space and leisure park in central Asunción" },
      { label: "Experience", value: "Tree-lined paths, lawns and gardens, family and community life" },
      { label: "City context", value: "Capital of Paraguay, beside the IPS health campus" },
      { label: "Best for", value: "Families, walkers, nature watchers and city visitors" },
    ],
    story: {
      title: "History, background and city context",
      intro:
        "Parque de la Salud is a patch of public green within Asunción's urban fabric. Its meaning goes beyond trees and paths: it connects health, nature and city life.",
      cards: [
        {
          title: "Name and origin",
          body:
            "Parque de la Salud means 'Park of Health' in Spanish. It exists alongside the health campus of the Instituto de Previsión Social (IPS), Paraguay's social security institute, and was first imagined as a therapeutic green space next to the hospital and clinics—a calm natural environment for patients, companions and recovery.",
        },
        {
          title: "Role as an urban lung",
          body:
            "Asunción sits on the east bank of the Paraguay River in a humid subtropical climate. As the city has densified, parks like this one regulate the microclimate, provide shade and rest, and serve as neighbourhood gathering places.",
        },
        {
          title: "Civic culture and everyday life",
          body:
            "Today the park is made of green areas, paths and open space that host morning exercise, families, dog-walkers and community events. It is both a buffer for the health campus and a shared civic living room, expressing the public idea that health belongs to more than the hospital.",
        },
      ],
    },
    insights: {
      title: "Nature and ecology notes",
      intro: "Read this urban green through three dimensions: vegetation, city wildlife and microclimate.",
      cards: [
        {
          title: "Trees and shade",
          body:
            "The park is dominated by trees, lawns and flower beds that give continuous shade during Asunción's hot afternoons. The tree canopy lowers surface temperature and forms a cool node within the urban heat island.",
        },
        {
          title: "City wildlife",
          body:
            "Green space attracts birds, insects and small urban animals. Watching sparrows, pigeons and pollinators among the flower beds is a simple entry point to urban biodiversity.",
        },
        {
          title: "Microclimate and rainwater",
          body:
            "Vegetation and permeable ground help retain rain, recharge soil moisture and improve local air quality. This low-intervention management fits the ecological meaning of a 'health park'.",
        },
      ],
    },
    technical: {
      title: "Basic spatial and geographic data",
      intro:
        "The structured data below summarizes Parque de la Salud's name, city, address, climate and management to help visitors read the place geographically.",
      rows: [
        { dimension: "Name", value: "Parque de la Salud", note: "'Park of Health' in Spanish" },
        { dimension: "City", value: "Asunción", note: "Capital of Paraguay" },
        { dimension: "Address", value: "Doctor Manuel Peña, Augusto Roa Bastos y", note: "Postal code 8000" },
        { dimension: "Plus Code", value: "PCFC+P4", note: "Central Asunción" },
        { dimension: "Type", value: "Urban park / public green", note: "For residents and visitors" },
        { dimension: "Managed by", value: "IPS (Instituto de Previsión Social)", note: "Beside the IPS health campus" },
        { dimension: "Climate", value: "Humid subtropical", note: "Hot rainy summer, mild winter" },
        { dimension: "Visitor rating", value: "4.7 / 5", note: "About 6,404 public reviews" },
      ],
    },
    routeProfile: {
      title: "Walking the park: spatial sequence",
      intro:
        "Parque de la Salud is not a remote destination but a continuous green woven into city blocks. Reading its sequence helps you plan a calm walk and rest.",
      stages: [
        {
          title: "Entrance and tree-lined avenue",
          elevation: "Stage 1 · City corner",
          body: "Enter from the surrounding blocks into a shaded promenade that links the health campus with the open lawn. Early morning and dusk are the gentlest times.",
        },
        {
          title: "Central lawn and gardens",
          elevation: "Stage 2 · Core green",
          body: "Follow the path to the central lawn and flower beds—good for a picnic mat, children at play, or quiet reading. The open space is also used for community events.",
        },
        {
          title: "Rest corners and return",
          elevation: "Stage 3 · Under the trees",
          body: "The park edge has benches and shaded spots to look back at the city fabric before returning the same way. The route is flat and accessibility-friendly for all ages.",
        },
      ],
    },
    astronomy: {
      title: "Climate and best time to visit",
      intro:
        "Away from river and sea, the real value of a city park lies in daily light and seasonal rhythm. Understanding them makes a visit more comfortable.",
      cards: [
        {
          title: "Subtropical seasons",
          body: "Asunción has a humid subtropical climate. Summer (roughly November to March) is hot and rainy; winter (roughly June to August) is mild and dry. The cooler dry season is often better for longer outdoor time.",
        },
        {
          title: "Best hours of the day",
          body: "Early morning and dusk are the most pleasant and softly lit—good for walking and photography. Midday sun is strong; stay in shade and hydrate.",
        },
        {
          title: "Light and photography",
          body: "Morning side-light gives the tree shadows and lawn more depth; the golden hour at dusk suits the city skyline. For photography, timing often matters more than 'whether it is sunny'.",
        },
      ],
    },
    faq: {
      title: "Common geography and travel questions",
      intro:
        "To help you make informed travel decisions, we have organized the most common questions into three core dimensions based on geographical conditions and visitor feedback:",
      groups: [
        {
          category: "1. Geography and place",
          items: [
            {
              question: "What kind of place is Parque de la Salud?",
              answer:
                "It is an urban public park / green space next to the IPS health campus, combining a therapeutic natural setting with civic recreation rather than a commercial amusement venue.",
            },
            {
              question: "Where in Asunción is it?",
              answer:
                "In the central city, at Doctor Manuel Peña and Augusto Roa Bastos (postal code 8000); locate it with Plus Code PCFC+P4.",
            },
            {
              question: "What is its natural value?",
              answer:
                "Trees, lawns and flower beds provide shade, habitat and rain retention—a small sample of urban ecology that fits the 'health park' idea.",
            },
          ],
        },
        {
          category: "2. Transport and access",
          items: [
            {
              question: "How do I get from the airport?",
              answer:
                "The nearest airport is Silvio Pettirossi International (ASU) in Asunción; reach the park by city road or rideshare in tens of minutes.",
            },
            {
              question: "Is public transport convenient?",
              answer:
                "Several city bus lines pass the Hospital de Clínicas area; alight and walk. Check live local info for lines and timetables.",
            },
            {
              question: "Driving and parking?",
              answer:
                "The park sits within city streets with block parking; spaces are limited at peak times, so allow walking time and watch one-way and paid periods.",
            },
          ],
        },
        {
          category: "3. Safety and visit tips",
          items: [
            {
              question: "Good for seniors and children?",
              answer:
                "Paths are flat and accessibility-friendly, good for family walks; children should use the lawn and supervised areas, with sun and hydration care.",
            },
            {
              question: "Worried about weather?",
              answer:
                "Summer afternoons bring heat and thunderstorms; prefer morning or dusk and bring water and sun protection; winter is more comfortable but a light layer helps.",
            },
            {
              question: "What facilities are on site?",
              answer:
                "Mostly open lawn, paths, benches and shade; food and medical support are in surrounding blocks and the IPS campus—bring your own water.",
            },
          ],
        },
      ],
    },
    photos: {
      title: "On-site photos",
      intro:
        "Images of shaded promenades, the central lawn, flower beds and the city skyline, for a visual reference before visiting. The hero background comes from the same on-site set.",
      mapsCta: "View on Google Maps",
      altPrefix: "Parque de la Salud on-site photo",
    },
    reviews: {
      title: "Visitor observations",
      intro: "High-frequency visitor feedback is summarized into three concrete reading points to help set reasonable expectations.",
      mapsCta: "View on Google Maps",
      themes: [
        {
          title: "Green and calm",
          body:
            "Ratings are tied to the contrast of 'quiet in the city centre': continuous shade and open lawn give people a natural place to breathe between medical visits or commutes.",
        },
        {
          title: "A civic living room",
          body:
            "Many visitors read the park as a public meeting place where morning exercise, families and dog-walkers mix—what sets this block apart from a purely medical function.",
        },
        {
          title: "Conditions shift with weather",
          body:
            "The experience varies clearly with heat and rain: the dry cool season suits longer stays, while hot summer afternoons are better at dawn or dusk.",
        },
      ],
    },
    transport: {
      title: "How to get here",
      intro:
        "Parque de la Salud is in central Asunción. Usually you first reach the city centre, then finish with a short walk or transfer.",
      cards: [
        {
          title: "Regional airport",
          body:
            "The nearest airport is Silvio Pettirossi International (ASU) in Asunción, in the Luque area of the metro; to the park takes tens of minutes by car.",
        },
        {
          title: "Self-drive",
          body:
            "From the centre, follow city roads to Doctor Manuel Peña and Augusto Roa Bastos; the park is woven into the blocks with street parking around it.",
        },
        {
          title: "Bus plus walk",
          body:
            "Several city bus lines pass the Hospital de Clínicas area; alight and walk to the park. Check live local info for lines and timetables.",
        },
        {
          title: "Taxi and rideshare",
          body:
            "Taxis and rideshare apps (such as Bolt and Uber) cover the city and drop you at the park's corner—easiest for families with seniors or children.",
        },
      ],
    },
    visit: {
      title: "Plan your visit",
      cards: [
        {
          title: "Best timing",
          body: "For walking and photography, prefer early morning or late afternoon. The cool season (roughly June to August) is more comfortable for longer stays.",
        },
        {
          title: "Green and rest",
          body: "In the morning, relax on the central lawn and flower beds; in the afternoon stay under the tree canopy. Midday sun is strong, so hydrate and use shade.",
        },
        {
          title: "Suggested duration",
          body: "Including a walk and rest, 1–2 hours is comfortable; with the nearby IPS campus or city blocks, allow half a day.",
        },
        {
          title: "On-site safety",
          body: "Urban park means sun protection and water; watch heat and thunderstorm notices; carry some cash for street vendors; keep valuables with you.",
        },
      ],
    },
    editorial: {
      title: "Editorial note",
      body:
        "As a non-profit attraction guide, this site prioritizes location, environmental context, transport, on-site photos, and official references over booking prompts or promotional language.",
    },
    science: {
      title: "Deep science: Parque de la Salud across disciplines",
      intro:
        "As an independent non-profit guide, we go beyond the surface. The four modules below read the park through botany, therapeutic landscapes, microclimate and cultural geography.",
      modules: [
        {
          number: "01",
          tag: "Botany",
          title: "Botany and Asunción's urban ecology",
          intro:
            "Parque de la Salud is more than 'trees and grass'. Through urban ecology it reads as a living sample embedded in Asunción's dense fabric — a preserved urban remnant of the South American Atlantic Forest (Bosque Atlántico).",
          blocks: [
            {
              heading: "Native vegetation and species diversity",
              text:
                "The park preserves native Paraguayan tree communities, including the Tajy — the pink trumpet tree (Lapacho), among Paraguay's national trees. Under the humid subtropical climate these trees follow clear phenology: a concentrated flowering from late dry season into spring, feeding pollinators and adapting well to local soils.",
            },
            {
              heading: "An urban biological corridor",
              text:
                "Together with green spaces such as the Jardín Botánico, the park forms a migration corridor and refuge for urban wildlife — birds, pollinators and small mammals. In a capital of concrete blocks, this continuous green acts as a biodiversity 'stepping stone'.",
            },
            {
              heading: "Balancing native and introduced species",
              text:
                "As a managed urban park, its vegetation system must actively prevent invasive species and keep native communities healthy. An on-site nursery (Vivero) propagates trees, ornamentals and native medicinal plants, and botanical labels along the paths are an entry point to public nature literacy.",
            },
          ],
        },
        {
          number: "02",
          tag: "Healing landscapes",
          title: "Healing landscapes and medical architecture",
          intro:
            "The word 'Salud' is not decoration. Two threads — environmental psychology and public-health history — reveal the deeper logic of the park's design.",
          blocks: [
            {
              heading: "Therapeutic garden design",
              text:
                "Path materials, colour palettes, aromatic plants and the sound of nearby water are arranged by environmental-psychology principles to lower anxiety, heart rate and blood pressure for recovering patients and visitors. This is therapeutic-landscape practice that treats nature as 'passive medicine'.",
            },
            {
              heading: "From 'cure' to 'prevention'",
              text:
                "Inaugurated by Paraguay's social-security institute (IPS) on 14 December 2007 in Barrio Santo Domingo, beside the IPS Central Hospital, the park signals a shift in public health from 'disease treatment' toward 'prevention and wellbeing' made tangible in space.",
            },
            {
              heading: "A car-free space for recovery",
              text:
                "To protect recovering patients, members of the Vida Plena senior club and ordinary walkers, the park enforces strict pedestrian-only management — bicycles are banned. A nursing post (Puesto de enfermería) offers free blood-pressure, glucose and weight checks, weaving prevention into the green space.",
            },
          ],
        },
        {
          number: "03",
          tag: "Microclimate",
          title: "Microclimate and hydrology",
          intro:
            "As the second-largest green space after the Jardín Botánico, Parque de la Salud plays an 'infrastructure' role in the city's meteorology and water management.",
          blocks: [
            {
              heading: "Cooling the urban heat island",
              text:
                "Dense canopy transpires continuously, carrying heat away and producing a clear 'cold-island' effect amid the hardened surrounding blocks, softening the high temperatures and discomfort of the urban heat island (UHI).",
            },
            {
              heading: "An urban sponge for stormwater",
              text:
                "Asunción gets heavy summer storms. Permeable surfaces, lawns and deep-rooted plants absorb rainfall like a sponge, delaying surface runoff and easing pressure on the neighbourhood drainage system — a low-cost nature-based solution.",
            },
            {
              heading: "Soil and geological substrate",
              text:
                "About 6 hectares of virgin natural vegetation (Vegetación natural virgen) are protected as a Natural Reserve (Reserva Natural) and urban natural heritage (Patrimonio Natural) by the municipality and IPS. The deep soil layer and root network are the geological basis for its ecological and hydrological function.",
            },
          ],
        },
        {
          number: "04",
          tag: "Linguistics",
          title: "Linguistics and local cultural geography",
          intro:
            "Pairing Spanish with Guaraní (Avañe'ẽ) etymology while explaining plants and animals lets us see the deeper indigenous understanding of nature.",
          blocks: [
            {
              heading: "Nature cognition in two languages",
              text:
                "In Guaraní the pink trumpet tree is called Tajy — such indigenous words often condense long observation of a species' phenology, uses and ecology. Bilingual plant labels are both language preservation and a richer form of science communication.",
            },
            {
              heading: "Pre-industrial land use",
              text:
                "Before the IPS health campus and the park, this land sat at the expanding edge of Asunción's urban fabric. Tracing its change from natural substrate to institutional green space is an essential page of local geographical history.",
            },
            {
              heading: "The cultural meaning of urban green",
              text:
                "When a park is named 'Park of Health', it carries three intertwined narratives — public health, civic life and an indigenous language. This cross-disciplinary 'sense of place' is exactly what deep science communication hopes to convey.",
            },
          ],
        },
      ],
    },
    links: {
      title: "Official reference links",
      intro:
        "These resources help extend the page to Asunción and Paraguay's authoritative public information on government, tourism, environment and urban green space.",
      items: [
        {
          title: "IPS — Instituto de Previsión Social",
          href: "https://www.ips.gov.py/",
          description:
            "IPS is Paraguay's social security institute and the direct official manager and maintainer of Parque de la Salud—the most authoritative outbound link.",
        },
        {
          title: "SENATUR — National Tourism Secretariat",
          href: "https://senatur.gov.py/",
          description:
            "SENATUR is Paraguay's official national tourism authority, a suitable authoritative travel reference for a landmark encyclopaedia page.",
        },
        {
          title: "Municipalidad de Asunción",
          href: "https://www.asuncion.gov.py/",
          description:
            "The official government site of Asunción city, covering municipal parks, infrastructure and urban ecology.",
        },
        {
          title: "Visit Paraguay",
          href: "https://visitparaguay.travel/",
          description:
            "The official tourism portal for global visitors, providing official introductions to the country's core attractions.",
        },
        {
          title: "MADES — Ministry of Environment and Sustainable Development",
          href: "https://www.mades.gov.py/",
          description:
            "The national body for ecology, urban green space and environmental protection, fitting the ecological and educational character of a 'health park'.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Parque de la Salud Guide. All rights reserved.",
      disclaimer:
        "This website is an independent third-party non-profit educational guide and has no institutional affiliation with the Government of Paraguay or any official authority.",
      mapsLabel: "Google Maps →",
    },
  },
  gn: {
    localeName: "Avañe'ẽ",
    title: "Parque de la Salud | Asunción, Paraguay arandu kuatia",
    description:
      "Marandu Parque de la Salud rehegua irundy ñe’ẽme: chino, inglés, avañe’ẽ ha castellano. Ehecha moõpa opyta, mba’éichapa ikatu reho, ha umi ta’anga.",
    nav: {
      overview: "Marandu",
      science: "Ciencia",
      experience: "Jeho",
      gallery: "Ta'anga",
      practical: "Poră",
      faq: "Porandu",
      links: "Joajuha",
    },
    hero: {
      eyebrow: "Paraguái, Asunción | ka'aguy ha salud renda",
      headline: "Parque de la Salud",
      summary:
        "Ko kuatiañe'ẽ ha'e peteĩ marandu py'aguapy Parque de la Salud rehegua; jahecha hetéva, ka'aguy, jeho ha ta'anga, akañete ha ndaipóri ñemba'apojogua.",
      ratingLabel: "Google reikuaa",
      typeLabel: "Tipo",
      addressLabel: "Kotyre",
      phoneLabel: "Telefono",
      plusCodeLabel: "Plus Code",
      mapsCta: "Ehecha Google Maps-pe",
      galleryCta: "Ehecha ta’angakuéra",
    },
    metricsTitle: "Marandu tenondegua",
    metrics: [
      { label: "Mba'eha", value: "Asunción táva mbytépe ka'aguy ha pytyvõ renda" },
      { label: "Mba'éicha", value: "yvyra rape, ka'aguy ha mitã ñangareko" },
      { label: "Táva", value: "Paraguái itavusu, IPS ogagiga yvoty" },
      { label: "Mba'épa", value: "hogaygua, jeheja, ka'aguy ha turista" },
    ],
    story: {
      title: "Historia, mba'e ha táva",
      intro:
        "Parque de la Salud ha'e peteĩ ka'aguy Asunción-pe; iporãitéva ha'e salud, ka'aguy ha táva reko oñondive.",
      cards: [
        {
          title: "Téra ha ñepyrũ",
          body:
            "Parque de la Salud he'ise 'salud parque' Españañe'ẽme. IPS (Instituto de Previsión Social) ogagiga yvoty oĩva, oñepyrũ peteĩ ka'aguy pohã ramo — oipytyvõ umi oñangarekóva ha ojapo tratamiento.",
        },
        {
          title: "Táva ka'aguy",
          body:
            "Asunción oĩ Paraguái ysyry vore yvate, ára ñu climate. Táva tuja ha tuichavévo, ko'ã ka'aguy oipytyvõ ára ñu ha py'aguapy.",
        },
        {
          title: "Tavaygua ha ára",
          body:
            "Ko'ágã, parque oguereko ka'aguy, rape ha tenda abierto; omba'apo pytyvõ, mitã ñangareko ha comunidad. Ha'e IPS ogagiga mbytépe ha tavaygua renda.",
        },
      ],
    },
    insights: {
      title: "Ka'aguy ha mba'e",
      intro: "Ikatu jahecha yvyra, mymba ha ára ñu rupive.",
      cards: [
        {
          title: "Yvyra ha sombra",
          body: "Oguereko yvyra tuicháva, ka'aguy ha yvoty; ome'ẽ sombra Asunción ára hakúpe.",
        },
        {
          title: "Táva mymba",
          body: "Ka'aguy osyrý guyra, moyga ha mymba michĩ; ohecha guyra ha momimby oikóva.",
        },
        {
          title: "Ára ñu ha yvá",
          body: "Yvyra ha yvy oipyso yvá ha omboyke haku; oñondive oñe'ẽ 'salud parque' mba'e.",
        },
      ],
    },
    technical: {
      title: "Marandu ha geografía",
      intro: "Ko marandu ohesa'ỹijo Parque de la Salud téra, táva, kotyre, climate ha pytyvõ.",
      rows: [
        { dimension: "Téra", value: "Parque de la Salud", note: "Españañe'ẽme 'salud parque'" },
        { dimension: "Táva", value: "Asunción", note: "Paraguái itavusu" },
        { dimension: "Kotyre", value: "Doctor Manuel Peña, Augusto Roa Bastos y", note: "8000" },
        { dimension: "Plus Code", value: "PCFC+P4", note: "Asunción mbytépe" },
        { dimension: "Tipo", value: "Táva parque / ka'aguy", note: "tavaygua ha turista" },
        { dimension: "Pytyvõ", value: "IPS (Instituto de Previsión Social)", note: "IPS ogagiga yvoty" },
        { dimension: "Climate", value: "Ára ñu subtropical", note: "veraño hakúva, invierno poguýva" },
        { dimension: "Pangue", value: "4.7 / 5", note: "6,404 jehechauka" },
      ],
    },
    routeProfile: {
      title: "Parque ryepýpe: jeho",
      intro: "Parque de la Salud ndojejuhu ambue táva-pe, ha'e ka'aguy táva mbytépe; jahecha mba'éicha jahecha.",
      stages: [
        {
          title: "Jeija ha yvyra rape",
          elevation: "1. pehẽnga · esquina",
          body: "Táva guive jaheja parque-pe, yvyra rape; ipya'e ko'ẽ ha pyhare.",
        },
        {
          title: "Ka'aguy mbytépe",
          elevation: "2. pehẽnga · ka'aguy",
          body: "Rape rupive jaheja ka'aguy ha yvoty; porã pytyvõ, mitã ha leer.",
        },
        {
          title: "Pytyvõ ha jevy",
          elevation: "3. pehẽnga · yvyra",
          body: "Parque pya'akue oguereko asiento ha sombra; jevy hũ. Pytyvõ opavave.",
        },
      ],
    },
    astronomy: {
      title: "Climate ha ára porã",
      intro: "Táva parque mba'e ha'e ára ha jasy reko; jahecha.",
      cards: [
        {
          title: "Subtropical ára",
          body: "Asunción ha'e subtropical; veraño (11-3) hakúva ama, invierno (6-8) poguýva. Invierno porãve.",
        },
        {
          title: "Ára porãve",
          body: "Ko'ẽ ha pyhare haku poguýva, porã jeheja ha ta'anga; mediodía hakúva, sombra.",
        },
        {
          title: "Kuã ha ta'anga",
          body: "Ko'ẽ kuã ohechauka yvyra ha ka'aguy; pyhare hakúva porã táva. Ta'anga ára porãve.",
        },
      ],
    },
    faq: {
      title: "Porandu ha mbore",
      intro: "Oipytyvõ nde jeho porã; oñe'ẽ geografía ha jeho.",
      groups: [
        {
          category: "1. Geografía ha tenda",
          items: [
            {
              question: "Mba'éichapa parque?",
              answer: "Ha'e táva parque / ka'aguy, IPS yvoty, salud ha tavaygua; ndojejuhu comercial.",
            },
            {
              question: "Asunción mba'e?",
              answer: "Táva mbytépe, Doctor Manuel Peña ha Augusto Roa Bastos, 8000; Plus Code PCFC+P4.",
            },
            {
              question: "Mba'e ka'aguy?",
              answer: "Yvyra, ka'aguy ha yvoty ome'ẽ sombra, mymba ha yvá; ha'e 'salud parque' mba'e.",
            },
          ],
        },
        {
          category: "2. Jeho",
          items: [
            {
              question: "Aeropuerto guive?",
              answer: "Silvio Pettirossi Aeropuerto (ASU), Asunción; jeho táva rupive.",
            },
            {
              question: "Transporte público?",
              answer: "Varias línea oho Hospital de Clínicas; jaheja jeheja.",
            },
            {
              question: "Auto ha estacionamiento?",
              answer: "Táva calle; estacionamiento orekóva, pyharúpe tuichavéva.",
            },
          ],
        },
        {
          category: "3. Seguridad ha porandu",
          items: [
            {
              question: "Mitã ha tuja?",
              answer: "Pytyvõ opavave; mitã ka'aguy, sol ha y.",
            },
            {
              question: "Ára?",
              answer: "Veraño pyharúpe ama ha haku; ko'ẽ ha pyhare, sol ha y.",
            },
            {
              question: "Mba'e oĩ?",
              answer: "Ka'aguy, rape, asiento ha sombra; comida ha salud táva calle, egueru y.",
            },
          ],
        },
      ],
    },
    photos: {
      title: "Ta'anga",
      intro: "Ta'anga parque mba'e, jejecha mboyve.",
      mapsCta: "Ehecha Google Maps-pe",
      altPrefix: "Parque de la Salud ta'anga",
    },
    reviews: {
      title: "Turista jehechauka",
      intro: "Turista ohechaukáva oñe'ẽ mbore.",
      mapsCta: "Ehecha Google Maps-pe",
      themes: [
        {
          title: "Ka'aguy ha py'aguapy",
          body: "Pangue ha'e py'aguapy ha ka'aguy; porã jeheja.",
        },
        {
          title: "Tavaygua renda",
          body: "Tavaygua ha comunidad ojapo; porã pytyvõ.",
        },
        {
          title: "Ára rupive",
          body: "Ko'ẽ ha pyhare porãve; ama ha haku oñemoambue.",
        },
      ],
    },
    transport: {
      title: "Mba'éicha jaheja",
      intro: "Asunción mbytépe; jeho táva rupive.",
      cards: [
        {
          title: "Aeropuerto",
          body: "Silvio Pettirossi (ASU), Asunción; jeho táva.",
        },
        {
          title: "Auto",
          body: "Táva guive Doctor Manuel Peña; estacionamiento.",
        },
        {
          title: "Transporte público",
          body: "Línea oho Hospital de Clínicas; jeja.",
        },
        {
          title: "Taxi ha app",
          body: "Taxi ha app oĩ; porã.",
        },
      ],
    },
    visit: {
      title: "Nde visita",
      cards: [
        {
          title: "Ára porãve",
          body: "Ko'ẽ ha pyhare; invierno poguýva.",
        },
        {
          title: "Ka'aguy ha salud",
          body: "Ko'ẽ ka'aguy, pyhare jeheja; sol ha y.",
        },
        {
          title: "Araka'e",
          body: "Pytyvõ peteĩ pyhare; jeheja ha ta'anga peteĩ ára.",
        },
        {
          title: "Seguridad",
          body: "Sol ha y; ama; egueru y.",
        },
      ],
    },
    editorial: {
      title: "Marandu",
      body: "Ko kuatiañe'ẽ ha'e peteĩ marandu py'aguapy; jahecha tenda, ka'aguy, jeho, ta'anga ha enlace, ndaipóri comercial.",
    },
    science: {
      title: "Ciencia: Parque de la Salud varios",
      intro:
        "Ñande ha'e pytyvõ; ko'ã 4 módulo oñe'ẽ ka'aguy, salud, microclima ha ñe'ẽ.",
      modules: [
        {
          number: "01",
          tag: "Ka'aguy",
          title: "Ka'aguy ha Asunción ecología",
          intro: "Parque de la Salud ha'e opa'ỹmi ka'aguy; ha'e Bosque Atlántico remanente Asunción-pe.",
          blocks: [
            {
              heading: "Yvyra opaichagua",
              text: "Oguereko yvyra Tajy (Lapacho), Paraguay terere; ara pyahu oporãve.",
            },
            {
              heading: "Mymba korredor",
              text: "Jardín Botánico reheve ojapo ruta guyra ha mymba; Asunción ka'aguy kuáña.",
            },
            {
              heading: "Yvyra ñane retãygua ha ambue",
              text: "Vivero oñeñoty yvyra ha pohã; etiqueta botánica oñe'ẽ.",
            },
          ],
        },
        {
          number: "02",
          tag: "Salud",
          title: "Salud paisaje ha IPS",
          intro: "Salud ndoje'éi vai; IPS ha psicología ojapo parque.",
          blocks: [
            {
              heading: "Paisaje pohã",
              text: "Rape, taça ha yvoty omboyke py'akuaa, kurusu ha presión; naturaleza ha'e pohã.",
            },
            {
              heading: "IPS 2007",
              text: "IPS ojapo 14 diciembre 2007, Barrio Santo Domingo, Hospital Central yvoty; salud oñe'ẽ prevención.",
            },
            {
              heading: "Péa'ỹ carro",
              text: "Mburuvicha rape; ndaikatúi reike bisikléta reheve. Enfermería omuestra presión, glucosa ha pohó.",
            },
          ],
        },
        {
          number: "03",
          tag: "Microclima",
          title: "Microclima ha y",
          intro: "Parque ha'e mokõi tuichavéva Jardín Botánico rire; oipytyvõ clima ha y.",
          blocks: [
            {
              heading: "Haku oĩ",
              text: "Yvyra tuicha opyso haku; táva mbytépe yvyrakuéra ombo-avevo pe haku.",
            },
            {
              heading: "Yvy ha y",
              text: "Asunción ara pyhare ama; yvy permeable ha raíz oipyso y, omboyke drenaje.",
            },
            {
              heading: "Yvy ha reserva",
              text: "6 hectárea vegetación virgen Reserva Natural ha Patrimonio Natural; IPS ha táva oñangareko.",
            },
          ],
        },
        {
          number: "04",
          tag: "Ñe'ẽ",
          title: "Ñe'ẽ ha lugar",
          intro: "Eipuru karaiñe'ẽ ha avañe'ẽ, jahecha naturaleza.",
          blocks: [
            {
              heading: "Mokõi ñe'ẽ",
              text: "Avañe'ẽme Tajy ha'e Lapacho; ñe'ẽ ohechauka naturaleza.",
            },
            {
              heading: "Yma mboyve",
              text: "IPS ha parque mboyve, Asunción oñembohasa; geografía.",
            },
            {
              heading: "Ka'aguy kultura",
              text: "Parque de la Salud oñe'ẽ salud, tavaygua ha ñe'ẽ; ko ha'e ciencia.",
            },
          ],
        },
      ],
    },
    links: {
      title: "Joajuha marandu rehegua",
      intro: "Ko’ã joajuha rupive ikatu rejuhu hetave marandu.",
      items: [
        {
          title: "IPS — Instituto de Previsión Social",
          href: "https://www.ips.gov.py/",
          description: "IPS oñangareko Parque de la Salud rehe.",
        },
        {
          title: "SENATUR — Turismo",
          href: "https://senatur.gov.py/",
          description: "Marandu Paraguái rehegua umi ohóvape g̃uarã.",
        },
        {
          title: "Asunción táva",
          href: "https://www.asuncion.gov.py/",
          description: "Paraguaýpe táva ruvichakuéra marandu.",
        },
        {
          title: "Visit Paraguay",
          href: "https://visitparaguay.travel/",
          description: "Tenda ikatuhápe reho reikuaa hag̃ua Paraguái.",
        },
        {
          title: "MADES — Ambiente",
          href: "https://www.mades.gov.py/",
          description: "Ambiente ha salud.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Parque de la Salud marandu. Opavave.",
      disclaimer: "Ko kuatiañe'ẽ ha'e peteĩ marandu py'aguapy; ndaikatúi Paraguái gobierno.",
      mapsLabel: "Google Maps →",
    },
  },
  es: {
    localeName: "Español",
    title: "Parque de la Salud (Asunción): horario, acceso, mapa y fotos",
    description:
      "Parque de la Salud del IPS en Asunción: consulta horario, acceso, ubicación, senderos, distancia del circuito, servicios, fotos y consejos de visita.",
    nav: {
      overview: "Panorama",
      science: "Ciencia",
      experience: "Recorrido",
      gallery: "Fotos",
      practical: "Práctico",
      faq: "Preguntas",
      links: "Enlaces",
    },
    hero: {
      eyebrow: "Asunción, Paraguay | Un espacio verde urbano y parque de la salud",
      headline: "Parque de la Salud del IPS en Asunción",
      summary:
        "Esta es una guía divulgativa no lucrativa del Parque de la Salud. Se centra en la ubicación del parque, la ecología urbana, cómo llegar y fotos del lugar, sin reservas, promociones ni avales comerciales.",
      ratingLabel: "Calificación de Google",
      typeLabel: "Tipo",
      addressLabel: "Dirección",
      phoneLabel: "Teléfono",
      plusCodeLabel: "Plus Code",
      mapsCta: "Ver en Google Maps",
      galleryCta: "Ver fotos",
    },
    metricsTitle: "Datos clave",
    metrics: [
      { label: "Lugar", value: "Un espacio verde público y parque de recreo en el centro de Asunción" },
      { label: "Experiencia", value: "Paseos arbolados, césped y jardines, vida familiar y comunitaria" },
      { label: "Contexto urbano", value: "Capital de Paraguay, junto al recinto de salud del IPS" },
      { label: "Ideal para", value: "Familias, caminantes, observadores de la naturaleza y visitantes" },
    ],
    quickFacts: {
      title: "Datos para visitar",
      items: [
        { label: "Horario", value: "06:00–21:00", note: "Todos los días" },
        { label: "Entrada", value: "Libre y gratuita", note: "Sin costo de acceso" },
        { label: "Ubicación", value: "Doctor Manuel Peña, Asunción", note: "Código postal 8000" },
        { label: "Circuito", value: "≈ 1,5 km", note: "Sendero principal" },
        { label: "Ideal para", value: "Caminar · correr · familias · niños" },
        { label: "Servicios", value: "Baños · enfermería · ejercicios · áreas verdes" },
      ],
      verifiedLabel: "Última verificación",
      verifiedValue: "octubre de 2026",
      sourceLabel: "Fuente",
      sourceValue: "Instituto de Previsión Social (IPS)",
    },
    explore: {
      title: "Guías de visita",
      links: [
        {
          title: "Horario y acceso",
          description: "Horario, entrada, cómo llegar y dónde queda el parque.",
          href: "/es/horario-y-acceso/",
        },
        {
          title: "Fotos del parque",
          description: "Senderos, áreas verdes y rincones del Parque de la Salud.",
          href: "/es/fotos/",
        },
        {
          title: "Senderos y circuitos",
          description: "Kilómetros de senderos y recorridos a pie.",
          href: "/es/senderos-y-circuitos/",
        },
      ],
    },
    story: {
      title: "Historia, contexto y entorno urbano",
      intro:
        "El Parque de la Salud es un pulmón verde público en la trama de Asunción. Su sentido va más allá de árboles y senderos: conecta salud, naturaleza y vida urbana.",
      cards: [
        {
          title: "Nombre y origen",
          body:
            "Parque de la Salud significa 'Parque de la Salud' en español. Existe junto al recinto de salud del Instituto de Previsión Social (IPS), la caja de seguridad social de Paraguay, y nació como un espacio verde terapéutico junto al hospital y las clínicas: un entorno natural tranquilo para pacientes, acompañantes y recuperación.",
        },
        {
          title: "Rol de pulmón urbano",
          body:
            "Asunción se sitúa en la orilla este del río Paraguay, con clima subtropical húmedo. A medida que la ciudad se densificó, parques como este regulan el microclima, dan sombra y descanso, y sirven de punto de encuentro vecinal.",
        },
        {
          title: "Cultura cívica y vida diaria",
          body:
            "Hoy el parque reúne áreas verdes, senderos y espacios abiertos que acogen ejercicio matutino, familias, paseo de perros y actividades comunitarias. Es a la vez un amortiguador del recinto de salud y una sala de estar cívica compartida, expresando que la salud pertenece a más que el hospital.",
        },
      ],
    },
    insights: {
      title: "Lecturas naturales y ecológicas",
      intro: "Se puede leer este verde urbano en tres dimensiones: vegetación, fauna urbana y microclima.",
      cards: [
        {
          title: "Árboles y sombra",
          body:
            "El parque combina árboles, césped y jardines que dan sombra continua en las tardes calurosas de Asunción. El dosel reduce la temperatura superficial y forma un nodo fresco en la isla de calor urbano.",
        },
        {
          title: "Fauna urbana",
          body:
            "El verde atrae aves, insectos y pequeños animales urbanos. Observar gorriones, palomas y polinizadores entre los jardines es una entrada sencilla a la biodiversidad urbana.",
        },
        {
          title: "Microclima y lluvia",
          body:
            "La vegetación y el suelo permeable retienen lluvia, recargan la humedad del suelo y mejoran la calidad del aire local. Esta gestión de baja intervención encaja con el sentido ecológico de un 'parque de la salud'.",
        },
      ],
    },
    technical: {
      title: "Datos espaciales y geográficos básicos",
      intro:
        "Los datos estructurados resumen el nombre, la ciudad, la dirección, el clima y la gestión del Parque de la Salud para leer el lugar en clave geográfica.",
      rows: [
        { dimension: "Nombre", value: "Parque de la Salud", note: "'Parque de la Salud' en español" },
        { dimension: "Ciudad", value: "Asunción", note: "Capital de Paraguay" },
        { dimension: "Dirección", value: "Doctor Manuel Peña, Augusto Roa Bastos y", note: "Código postal 8000" },
        { dimension: "Plus Code", value: "PCFC+P4", note: "Centro de Asunción" },
        { dimension: "Tipo", value: "Parque urbano / zona verde", note: "Para residentes y visitantes" },
        { dimension: "Gestionado por", value: "IPS (Instituto de Previsión Social)", note: "Junto al recinto de salud del IPS" },
        { dimension: "Clima", value: "Subtropical húmedo", note: "Verano cálido y lluvioso, invierno templado" },
        { dimension: "Valoración", value: "4.7 / 5", note: "Unas 6.404 reseñas públicas" },
      ],
    },
    routeProfile: {
      title: "Recorrer el parque: secuencia espacial",
      intro:
        "El Parque de la Salud no es un destino alejado, sino un verde continuo tejido entre manzanas. Leer su secuencia ayuda a planear un paseo tranquilo.",
      stages: [
        {
          title: "Entrada y avenida arbolada",
          elevation: "Etapa 1 · Esquina urbana",
          body: "Se entra desde las manzanas vecinas a un paseo sombreado que une el recinto de salud con el césped abierto. El amanecer y el anochecer son los momentos más tranquilos.",
        },
        {
          title: "Césped central y jardines",
          elevation: "Etapa 2 · Verde central",
          body: "El sendero lleva al césped central y los jardines, ideales para una manta, jugar con niños o leer. El espacio abierto también acoge eventos comunitarios.",
        },
        {
          title: "Rincones de descanso y vuelta",
          elevation: "Etapa 3 · Bajo los árboles",
          body: "El borde del parque tiene bancos y sombra para mirar la trama urbana antes de volver. El recorrido es llano y accesible para todas las edades.",
        },
      ],
    },
    astronomy: {
      title: "Clima y mejor momento para visitar",
      intro:
        "Lejos de río y mar, el valor real de un parque urbano está en la luz diaria y el ritmo estacional. Entenderlos hace la visita más cómoda.",
      cards: [
        {
          title: "Estaciones subtropicales",
          body: "Asunción tiene clima subtropical húmedo. El verano (aprox. noviembre a marzo) es cálido y lluvioso; el invierno (aprox. junio a agosto) es templado y seco. La estación seca y fresca suele ser mejor para estar más tiempo al aire libre.",
        },
        {
          title: "Mejores horas del día",
          body: "El amanecer y el anochecer son los más agradables y con luz suave, buenos para caminar y fotografiar. El mediodía soleado es fuerte: quédate a la sombra e hidrátate.",
        },
        {
          title: "Luz y fotografía",
          body: "La luz rasante de la mañana da más profundidad a las sombras y al césped; la hora dorada al anochecer favorece el skyline urbano. Para fotografiar, la hora suele importar más que 'si está soleado'.",
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes de geografía y viaje",
      intro:
        "Para ayudarle a tomar decisiones de viaje informadas, hemos organizado las preguntas más comunes en tres dimensiones fundamentales según las condiciones geográficas y los comentarios de los visitantes:",
      groups: [
        {
          category: "1. Geografía y lugar",
          items: [
            {
              question: "¿Qué tipo de lugar es el Parque de la Salud?",
              answer:
                "Es un parque público urbano / zona verde junto al recinto de salud del IPS, que combina un entorno natural terapéutico con recreación cívica, no un recinto comercial de atracciones.",
            },
            {
              question: "¿Dónde queda en Asunción?",
              answer:
                "En el centro, en Doctor Manuel Peña y Augusto Roa Bastos (código postal 8000); localízalo con Plus Code PCFC+P4.",
            },
            {
              question: "¿Qué valor natural tiene?",
              answer:
                "Árboles, césped y jardines dan sombra, hábitat y retención de lluvia: una pequeña muestra de ecología urbana coherente con el 'parque de la salud'.",
            },
          ],
        },
        {
          category: "2. Transporte y acceso",
          items: [
            {
              question: "¿Cómo llego desde el aeropuerto?",
              answer:
                "El aeropuerto más cercano es el Silvio Pettirossi Internacional (ASU) en Asunción; llega en vehículo urbano o aplicación en pocos decenas de minutos.",
            },
            {
              question: "¿El transporte público es cómodo?",
              answer:
                "Varias líneas de ómnibus pasan por la zona del Hospital de Clínicas; baja y camina. Consulta la información local en vivo para líneas y horarios.",
            },
            {
              question: "¿En auto y estacionamiento?",
              answer:
                "El parque está entre calles de la ciudad con estacionamiento de manzana; las plazas son limitadas a las horas pico, así que deja tiempo para caminar y observa sentidos únicos y horarios de pago.",
            },
          ],
        },
        {
          category: "3. Seguridad y consejos",
          items: [
            {
              question: "¿Va con ancianos y niños?",
              answer:
                "Los senderos son llanos y accesibles, buenos para caminar en familia; los niños deben usar el césped y zonas vigiladas, con cuidado de sol e hidratación.",
            },
            {
              question: "¿Preocuparse del clima?",
              answer:
                "Las tardes de verano traen calor y tormentas; prefiere la mañana o el anochecer y lleva agua y protección solar; el invierno es más cómodo, aunque conviene una prenda ligera.",
            },
            {
              question: "¿Qué instalaciones hay?",
              answer:
                "Mayormente césped abierto, senderos, bancos y sombra; la comida y el apoyo médico están en las manzanas vecinas y el recinto del IPS: lleva tu propia agua.",
            },
          ],
        },
      ],
    },
    photos: {
      title: "Fotos del sitio",
      intro:
        "Imágenes de paseos sombreados, el césped central, los jardines y el skyline urbano, como referencia visual antes de la visita. El fondo principal procede del mismo acervo.",
      mapsCta: "Ver en Google Maps",
      altPrefix: "Foto de Parque de la Salud en el sitio",
    },
    reviews: {
      title: "Observaciones de visitantes",
      intro: "Los comentarios frecuentes de los visitantes se resumen en tres puntos de lectura concretos para ayudar a fijar expectativas razonables.",
      mapsCta: "Ver en Google Maps",
      themes: [
        {
          title: "Verde y calma",
          body:
            "Las valoraciones se ligan al contraste de 'tranquilo en el centro': la sombra continua y el césped abierto dan a quien visita o se atiende médicamente un lugar natural para respirar.",
        },
        {
          title: "Sala de estar cívica",
          body:
            "Muchos visitantes leen el parque como un punto de encuentro público donde se mezclan ejercicio matutino, familias y paseo de perros: lo que distingue esta manzana de una función puramente médica.",
        },
        {
          title: "Condiciones según el clima",
          body:
            "La experiencia varía con el calor y la lluvia: la estación seca y fresca conviene para estancias largas, mientras que las tardes de verano sugieren amanecer o anochecer.",
        },
      ],
    },
    transport: {
      title: "Cómo llegar",
      intro:
        "El Parque de la Salud está en el centro de Asunción. Normalmente se llega primero al centro y luego se termina con una corta caminata o trasbordo.",
      cards: [
        {
          title: "Aeropuerto regional",
          body:
            "El aeropuerto más cercano es el Silvio Pettirossi Internacional (ASU) en Asunción, en la zona de Luque del área metropolitana; al parque son pocos decenas de minutos en auto.",
        },
        {
          title: "En auto",
          body:
            "Desde el centro, por calles de la ciudad hasta Doctor Manuel Peña y Augusto Roa Bastos; el parque está entre manzanas con estacionamiento de bloque alrededor.",
        },
        {
          title: "Ómnibus más caminata",
          body:
            "Varias líneas de ómnibus urbanos pasan por la zona del Hospital de Clínicas; baja y camina al parque. Consulta la información local en vivo para líneas y horarios.",
        },
        {
          title: "Taxi y aplicación",
          body:
            "Taxis y aplicaciones de Asunción (como Bolt y Uber) cubren la ciudad y dejan en la esquina del parque: lo más simple para familias con ancianos o niños.",
        },
      ],
    },
    visit: {
      title: "Sugerencias de visita",
      cards: [
        {
          title: "Mejor momento",
          body: "Para caminar y fotografiar, prefiere el amanecer o el final de la tarde. La estación fresca (aprox. junio a agosto) es más cómoda para estancias largas.",
        },
        {
          title: "Verde y descanso",
          body: "Por la mañana, relájate en el césped central y los jardines; por la tarde quédate bajo el dosel. El mediodía es fuerte: hidrátate y usa sombra.",
        },
        {
          title: "Tiempo recomendado",
          body: "Con la caminata y el descanso, 1–2 horas son cómodas; con el recinto del IPS o las manzanas vecinas, reserva medio día.",
        },
        {
          title: "Seguridad en el sitio",
          body: "Parque urbano implica protección solar y agua; observa avisos de calor y tormentas; lleva algo de efectivo para vendedores; guarda tus objetos de valor.",
        },
      ],
    },
    editorial: {
      title: "Nota editorial",
      body:
        "Como guía no lucrativa de divulgación, el sitio prioriza la ubicación, el contexto ambiental, las formas de llegar, las fotos del lugar y las referencias oficiales por encima del lenguaje comercial.",
    },
    science: {
      title: "Ciencia profunda: Parque de la Salud en varias disciplinas",
      intro:
        "Como guía independiente y no lucrativa, no nos quedamos en la superficie. Los cuatro módulos leen el parque desde la botánica, el paisaje curativo, el microclima y la geografía cultural.",
      modules: [
        {
          number: "01",
          tag: "Botánica",
          title: "Botánica y ecología urbana de Asunción",
          intro:
            "El Parque de la Salud es más que 'árboles y césped'. Desde la ecología urbana se lee como una muestra viva incrustada en la trama densa de Asunción: un remanente urbano preservado del Bosque Atlántico de América del Sur.",
          blocks: [
            {
              heading: "Vegetación nativa y diversidad de especies",
              text:
                "El parque conserva comunidades de árboles nativos del Paraguay, entre ellos el Tajy — el lapacho de flores rosadas, uno de los árboles nacionales del país. Bajo el clima subtropical húmedo estos árboles siguen una fenología clara: floración concentrada del final de la estación seca a la primavera, que alimenta a los polinizadores y se adapta bien a los suelos locales.",
            },
            {
              heading: "Un corredor biológico urbano",
              text:
                "Junto con espacios verdes como el Jardín Botánico, el parque forma un corredor de migración y refugio para la fauna urbana — aves, polinizadores y pequeños mamíferos. En una capital de manzanas de concreto, este verde continuo actúa como un 'peldaño' de biodiversidad.",
            },
            {
              heading: "Equilibrio entre especies nativas e introducidas",
              text:
                "Como parque urbano gestionado, su sistema vegetal debe prevenir activamente las especies invasoras y mantener sanas las comunidades nativas. Un vivero in situ propaga árboles, ornamentales y plantas medicinales nativas, y las etiquetas botánicas en los senderos son una entrada a la alfabetización natural del público.",
            },
          ],
        },
        {
          number: "02",
          tag: "Paisaje curativo",
          title: "Paisajes curativos e historia de la arquitectura médica",
          intro:
            "La palabra 'Salud' no es decoración. Dos hilos — la psicología ambiental y la historia de la salud pública — revelan la lógica profunda del diseño del parque.",
          blocks: [
            {
              heading: "Diseño de jardines terapéuticos",
              text:
                "Los materiales de los senderos, las paletas de color, las plantas aromáticas y el sonido del agua cercana se disponen según principios de psicología ambiental para reducir la ansiedad, la frecuencia cardíaca y la presión arterial de quienes se recuperan y de los visitantes. Es la práctica del 'paisaje terapéutico' que trata a la naturaleza como medicina pasiva.",
            },
            {
              heading: "De 'curar' a 'prevenir'",
              text:
                "Inaugurado por el Instituto de Previsión Social (IPS) el 14 de diciembre de 2007 en el Barrio Santo Domingo, junto al Hospital Central del IPS, el parque señala un giro de la salud pública: de 'tratar la enfermedad' hacia 'prevención y bienestar' hecho tangible en el espacio.",
            },
            {
              heading: "Un espacio peatonal para la recuperación",
              text:
                "Para proteger a los pacientes en recuperación, a los miembros del club de adultos mayores Vida Plena y a quienes caminan, el parque impone un manejo estrictamente peatonal: se prohíben las bicicletas. Un puesto de enfermería (Puesto de enfermería) ofrece controles gratuitos de presión, glucosa y peso, tejiendo la prevención directamente en el espacio verde.",
            },
          ],
        },
        {
          number: "03",
          tag: "Microclima",
          title: "Microclima e hidrología",
          intro:
            "Como el segundo espacio verde más grande tras el Jardín Botánico, el Parque de la Salud cumple un papel de 'infraestructura' en la meteorología y la gestión del agua de la ciudad.",
          blocks: [
            {
              heading: "Mitigación de la isla de calor urbano",
              text:
                "El dosel denso transpira de forma continua, llevándose el calor y produciendo un claro 'efecto isla fría' entre las manzanas endurecidas, suavizando las altas temperaturas y la incomodidad de la isla de calor urbano (UHI).",
            },
            {
              heading: "Una esponja urbana para las lluvias",
              text:
                "Asunción recibe fuertes tormentas de verano. Las superficies permeables, el césped y las plantas de raíz profunda absorben la lluvia como una esponja, retrasando la escorrentía y aliviando la presión sobre el sistema de drenaje del barrio: una solución de bajo costo basada en la naturaleza.",
            },
            {
              heading: "Suelo y sustrato geológico",
              text:
                "Unas 6 hectáreas de vegetación natural virgen (Vegetación natural virgen) están protegidas como Reserva Natural y patrimonio natural urbano por el municipio y el IPS. La capa profunda de suelo y la red de raíces son la base geológica de su función ecológica e hidrológica.",
            },
          ],
        },
        {
          number: "04",
          tag: "Lingüística",
          title: "Lingüística y geografía cultural local",
          intro:
            "Explicar plantas y animales emparejando el español con la etimología guaraní (Avañe'ẽ) permite ver la comprensión indígena más profunda de la naturaleza.",
          blocks: [
            {
              heading: "Cognición de la naturaleza en dos lenguas",
              text:
                "En guaraní el lapacho rosado se llama Tajy: palabras indígenas así suelen condensar observación prolongada de la fenología, los usos y la ecología de una especie. Las etiquetas bilingües son a la vez preservación lingüística y una forma más rica de divulgación científica.",
            },
            {
              heading: "Uso del suelo en la era preindustrial",
              text:
                "Antes del recinto de salud del IPS y del parque, esta tierra estaba en el borde en expansión de la trama urbana de Asunción. Seguir su cambio de sustrato natural a espacio verde institucional es una página esencial de la historia geográfica local.",
            },
            {
              heading: "El sentido cultural del verde urbano",
              text:
                "Cuando un parque se llama 'Parque de la Salud', porta tres narrativas entrelazadas: salud pública, vida cívica y una lengua originaria. Ese 'sentido del lugar' interdisciplinario es justo lo que la divulgación profunda busca transmitir.",
            },
          ],
        },
      ],
    },
    links: {
      title: "Enlaces oficiales de referencia",
      intro:
        "Estos recursos permiten ampliar la lectura del lugar hacia la información pública y autorizada de Asunción y Paraguay sobre gobierno, turismo, ambiente y zonas verdes urbanas.",
      items: [
        {
          title: "IPS — Instituto de Previsión Social",
          href: "https://www.ips.gov.py/",
          description:
            "El IPS es la caja de seguridad social de Paraguay y el organismo oficial que gestiona y mantiene el Parque de la Salud: el enlace saliente más autorizado.",
        },
        {
          title: "SENATUR — Secretaría Nacional de Turismo",
          href: "https://senatur.gov.py/",
          description:
            "SENATUR es la autoridad nacional de turismo de Paraguay, una referencia de viaje autorizada adecuada para una página enciclopédica de punto de interés.",
        },
        {
          title: "Municipalidad de Asunción",
          href: "https://www.asuncion.gov.py/",
          description:
            "El sitio oficial del gobierno de la ciudad de Asunción, con parques municipales, infraestructura y ecología urbana.",
        },
        {
          title: "Visit Paraguay",
          href: "https://visitparaguay.travel/",
          description:
            "El portal oficial de turismo para visitantes globales, con presentaciones oficiales de las principales atracciones del país.",
        },
        {
          title: "MADES — Ministerio del Ambiente y Desarrollo Sostenible",
          href: "https://www.mades.gov.py/",
          description:
            "El organismo nacional de ecología, zonas verdes urbanas y protección ambiental, coherente con el carácter ecológico y educativo de un 'parque de la salud'.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Guía del Parque de la Salud. Todos los derechos reservados.",
      disclaimer:
        "Este sitio es un proyecto independiente, no lucrativo y divulgativo de terceros; no tiene relación institucional con el Gobierno de Paraguay ni con ninguna entidad oficial.",
      mapsLabel: "Google Maps →",
    },
  },
};
