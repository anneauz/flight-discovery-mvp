export type AIInsightType = 'positive' | 'negative' | 'warning';

export interface AIInsight {
  type: AIInsightType;
  text: string;
}

export interface FlightDeal {
  id: string;
  airline: string;
  airlineLogo: string;
  origin: string;
  destination: string;
  dateRange: string;
  price: number;
  originalPrice: number;
  tags: string[];
  aiInsights: AIInsight[];
  theme: string;
  coverImage: string;
  complexRules: {
    baggage: string;
    refund: string;
    eligibility: string;
  };
  aiMineSweeping: {
    summary: string;
    pros: string[];
    cons: string[];
  };
}

export const deals: FlightDeal[] = [
  {
    id: 'd1',
    airline: '春秋航空',
    airlineLogo: 'https://picsum.photos/40/40?random=1',
    origin: '上海 (PVG)',
    destination: '大阪 (KIX)',
    dateRange: '10月15日 - 10月20日',
    price: 899,
    originalPrice: 2499,
    tags: ['红眼航班', '直飞'],
    aiInsights: [
      { type: 'negative', text: '❌ 无免费托运' },
      { type: 'warning', text: '⚠️ 座椅间距较窄' },
      { type: 'positive', text: '✅ 周末不加价' }
    ],
    theme: 'budget',
    coverImage: 'https://picsum.photos/400/200?random=101',
    complexRules: {
      baggage: '仅限一件手提行李，尺寸不超过 20x30x40cm，重量不超过 7kg。托运行李需按 150元/10kg 提前购买。',
      refund: '特价机票，一经售出，除航班取消外，不退不改。',
      eligibility: '所有用户均可购买，但需在春秋航空APP完成实名认证。'
    },
    aiMineSweeping: {
      summary: '适合背包客的极限低价票，带箱子出行会被反薅行李费。',
      pros: ['价格极具竞争力，比平时便宜近60%', '周末班期，少请假'],
      cons: ['行李额度极其严苛，7kg很容易超标', '红眼航班，首晚休息不好', '完全无法退改签']
    }
  },
  {
    id: 'd2',
    airline: '南方航空',
    airlineLogo: 'https://picsum.photos/40/40?random=2',
    origin: '广州 (CAN)',
    destination: '普吉岛 (HKT)',
    dateRange: '11月10日 - 11月15日',
    price: 1250,
    originalPrice: 3200,
    tags: ['南航会员日', '免签海岛'],
    aiInsights: [
      { type: 'positive', text: '✅ 包含23kg托运' },
      { type: 'warning', text: '⚠️ 需明珠会员' },
      { type: 'positive', text: '✅ 优质餐食' }
    ],
    theme: 'visa-free',
    coverImage: 'https://picsum.photos/400/200?random=102',
    complexRules: {
      baggage: '包含1件23kg免费托运行李，以及1件8kg手提行李。',
      refund: '起飞前7天可免费改签一次（需补差价），退票收取50%手续费。',
      eligibility: '仅限南航明珠会员（银卡及以上级别）专享。'
    },
    aiMineSweeping: {
      summary: '高品质海岛游首选，传统航司服务全包，但门槛是需要有高级会员卡。',
      pros: ['包含大件行李，适合带长裙和潜水装备', '传统大航司，服务有保障', '退改签相对友好'],
      cons: ['购票门槛高，普通用户无法享受', '热门日期可能会锁票']
    }
  },
  {
    id: 'd3',
    airline: '亚洲航空',
    airlineLogo: 'https://picsum.photos/40/40?random=3',
    origin: '成都 (TFU)',
    destination: '吉隆坡 (KUL)',
    dateRange: '12月01日 - 12月08日',
    price: 599,
    originalPrice: 1800,
    tags: ['大促秒杀', '免签'],
    aiInsights: [
      { type: 'negative', text: '❌ 不含餐食行李' },
      { type: 'negative', text: '❌ 凌晨起飞' }
    ],
    theme: 'visa-free',
    coverImage: 'https://picsum.photos/400/200?random=103',
    complexRules: {
      baggage: '无托运额度，随身行李严格限制7kg。机上餐食和水需另付费。',
      refund: '促销特价机票，不可退票。',
      eligibility: '需使用特定联名信用卡支付才能享受该底价，否则价格为 799元。'
    },
    aiMineSweeping: {
      summary: '典型的亚航“零票价”促销，看似便宜但隐藏成本多，适合有特定信用卡的穷游党。',
      pros: ['绝对票价极低，东南亚入门级选择', '吉隆坡可作为中转跳板'],
      cons: ['不包含任何附加服务，连水都要买', '需要特定信用卡，否则要多交200元', '天府机场偏远，加上凌晨起飞，交通成本高']
    }
  },
  {
    id: 'd4',
    airline: '中国国际航空',
    airlineLogo: 'https://picsum.photos/40/40?random=4',
    origin: '北京 (PEK)',
    destination: '札幌 (CTS)',
    dateRange: '1月15日 - 1月20日',
    price: 2899,
    originalPrice: 6500,
    tags: ['滑雪季', '直飞'],
    aiInsights: [
      { type: 'positive', text: '✅ 雪具免费托运' },
      { type: 'positive', text: '✅ 黄金时刻' }
    ],
    theme: 'seasonal',
    coverImage: 'https://picsum.photos/400/200?random=104',
    complexRules: {
      baggage: '包含2件23kg托运行李。其中一件可替换为高尔夫或滑雪用具（不超长/超重）。',
      refund: '起飞前3天外可全额退款，3天内收取30%手续费。',
      eligibility: '全员开放，数量有限。'
    },
    aiMineSweeping: {
      summary: '滑雪发烧友的完美选择，自带雪具免托运费直接值回票价。',
      pros: ['两件23kg行李额，完美解决雪具托运难题', '航班时刻优秀（早去晚回），不浪费游玩时间', '退改政策非常宽松'],
      cons: ['绝对价格不算特别低', '札幌冬天经常大雪，有延误风险']
    }
  },
  {
    id: 'd5',
    airline: '东方航空',
    airlineLogo: 'https://picsum.photos/40/40?random=5',
    origin: '杭州 (HGH)',
    destination: '首尔 (ICN)',
    dateRange: '本周末',
    price: 750,
    originalPrice: 1900,
    tags: ['周末尾单', '购物游'],
    aiInsights: [
      { type: 'warning', text: '⚠️ 需今晚前出票' },
      { type: 'positive', text: '✅ 包含20kg托运' }
    ],
    theme: 'weekend',
    coverImage: 'https://picsum.photos/400/200?random=105',
    complexRules: {
      baggage: '包含1件20kg托运行李。',
      refund: '临期尾单，不可退改。',
      eligibility: '任何人均可购买，但必须在今晚23:59前完成支付。'
    },
    aiMineSweeping: {
      summary: '适合说走就走的代购或购物狂，带免费托运很良心。',
      pros: ['价格美丽，包含托运行李，适合去韩国买买买', '周末班期，随心飞体验'],
      cons: ['决策时间极短，必须今晚付款', '不可退改签，行程必须确定']
    }
  }
];

export const themes = [
  { id: 'visa-free', name: '🌴 免签说走就走', description: '带上护照，拥抱沙滩与异国风情', image: 'https://picsum.photos/800/400?random=201' },
  { id: 'weekend', name: '🎒 周末特种兵', description: '不请假，周五晚出发，周日晚回', image: 'https://picsum.photos/800/400?random=202' },
  { id: 'seasonal', name: '⛷️ 滑雪/看海季', description: '应季热门玩法，发现当季最美风景', image: 'https://picsum.photos/800/400?random=203' },
  { id: 'budget', name: '💸 极致穷游', description: '500元内搞定机票，省下钱吃喝玩乐', image: 'https://picsum.photos/800/400?random=204' },
];

export interface Subscription {
  id: string;
  origin: string;
  destination: string;
  targetPrice: number;
  methods: string[];
  status: 'tracking' | 'found';
  matchCount?: number;
  active: boolean;
}

export const mockSubscriptions: Subscription[] = [
  { id: 's1', origin: '上海', destination: '日本 (不限)', targetPrice: 1200, methods: ['wechat'], status: 'tracking', active: true },
  { id: 's2', origin: '广州', destination: '普吉岛', targetPrice: 800, methods: ['wechat', 'email'], status: 'found', matchCount: 3, active: true },
  { id: 's3', origin: '北京', destination: '三亚', targetPrice: 600, methods: ['wechat'], status: 'tracking', active: false },
];

export interface FlashNews {
  id: string;
  type: 'bug' | 'flash' | 'promo';
  title: string;
  content: string;
  timestamp: string;
  time: string;
  status: 'active' | 'expired';
  airline: string;
  airlineLogo: string;
}

export const flashNews: FlashNews[] = [
  {
    id: 'f1',
    type: 'bug',
    title: '⚠️ 突发 Bug 价：全日空往返洛杉矶仅需 1200 元！',
    content: '全日空 (ANA) 官网系统汇率换算出现 Bug，上海出发经东京转机至洛杉矶的往返机票，目前只需 1200 元（含税）。随时可能被修复，拼手速！',
    timestamp: '10分钟前',
    time: '10:32 AM',
    status: 'active',
    airline: '全日空航空',
    airlineLogo: 'https://picsum.photos/40/40?random=11'
  },
  {
    id: 'f2',
    type: 'flash',
    title: '⚡ 亚航 0 元大促，今晚 12 点准时开抢',
    content: '亚洲航空季度 0 元大促回归！包含曼谷、吉隆坡、清迈等多条东南亚航线，仅需支付税费即可起飞。数量有限，建议提前绑定好特定信用卡。',
    timestamp: '2小时前',
    time: '08:15 AM',
    status: 'active',
    airline: '亚洲航空',
    airlineLogo: 'https://picsum.photos/40/40?random=3'
  },
  {
    id: 'f3',
    type: 'promo',
    title: '🎉 南航会员日：国内多条航线 199 元起',
    content: '每月 28 日的南航会员日大促已开启，广州飞三亚、北京飞成都等多条国内热门航线低至 199 元。记得先去 APP 领取代金券叠加使用更划算。',
    timestamp: '5小时前',
    time: '05:00 AM',
    status: 'active',
    airline: '南方航空',
    airlineLogo: 'https://picsum.photos/40/40?random=2'
  },
  {
    id: 'f4',
    type: 'bug',
    title: '⚠️ 疑似 Bug 价：国泰航空飞巴黎 2500 元（含两件行李）',
    content: '国泰航空官网出现异常低价，香港飞巴黎往返 2500 元，还包含两件 23kg 托运行李。已被证实出票成功率极高！',
    timestamp: '1天前',
    time: 'Yesterday',
    status: 'expired',
    airline: '国泰航空',
    airlineLogo: 'https://picsum.photos/40/40?random=12'
  },
  {
    id: 'f5',
    type: 'flash',
    title: '⚡ 春秋航空 99 元秒杀，已全部售罄',
    content: '春秋航空 9.9 促销节，多条日韩航线 99 元秒杀。活动已结束，所有特价票在 5 分钟内被抢空。',
    timestamp: '2天前',
    time: 'Oct 12',
    status: 'expired',
    airline: '春秋航空',
    airlineLogo: 'https://picsum.photos/40/40?random=1'
  }
];
