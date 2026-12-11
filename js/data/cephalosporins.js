export const CEPHALOSPORINS = [
  {
    id: 'cefalexin',
    name: '头孢氨苄',
    englishName: 'Cefalexin (Cephalexin)',
    pinyin: 'tbab toubaoanbian',
    brands: ['国产头孢氨苄颗粒 / 干混悬剂 (125mg/袋)', 'Keflex (原研)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['MSSA(皮肤软组织感染首选)', '化脓性链球菌(GAS)', '大肠埃希菌(部分敏感UTI)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 25,
        maxMgKg: 50,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 2000,
        freqText: 'q8h 或 q6h (皮肤感染可分2–4次)',
        route: 'PO',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 75,
        maxMgKg: 100,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6h (骨髓炎口服序贯/中重度皮肤感染)',
        route: 'PO',
        evidence: 'L2'
      }
    },
    formulations: [
      { name: '国产头孢氨苄颗粒 (125 mg/袋)', origin: '国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋' },
      { name: '国产头孢氨苄胶囊/片 (250 mg/粒)', origin: '国产', spec: '250 mg / 粒', mgPerUnit: 250, unitLabel: '粒' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童每日 25–50 mg/kg，分 4 次口服；重症感染可加倍至 100 mg/kg/日。',
      l2: '《热病》Sanford Guide：MSSA 脓疱疮/蜂窝织炎 25–50 mg/kg/日分 3–4 次；骨关节感染口服序贯 75–100 mg/kg/日分 3–4 次。',
      l3: 'IDSA 皮肤软组织感染指南：非化脓性蜂窝织炎及 MSSA 感染口服首选一线一代头孢。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规剂量' },
      { key: 'egfr_10_30', label: 'eGFR 10–49', level: 'caution', text: '延长至 q8–12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '延长至 q12–24h' }
    ],
    administration: '空腹或随餐均可；与食物同服可减少胃部不适。',
    safety: '⚠️ 与阿莫西林/氨苄西林具有相似 R1 侧链，速发型青霉素过敏者存在交叉过敏风险！',
    references: ['NMPA 头孢氨苄颗粒说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefazolin',
    name: '头孢唑林',
    englishName: 'Cefazolin',
    pinyin: 'tbzl toubaozuolin wdf 五水头孢唑林',
    brands: ['国产注射用头孢唑林钠 (0.5g/1g)', '新泰林 (五水头孢唑林国产特色)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['MSSA(静脉首选)', '化脓性链球菌', '围手术期清洁切口预防首选'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 50,
        maxMgKg: 100,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (MSSA 骨髓炎/化脓性关节炎/菌血症)',
        route: 'IV',
        evidence: 'L2',
        note: '围术期预防：切皮前 30–60 min 单次 30 mg/kg（上限 2 g）'
      }
    },
    nicuCalc: [
      { label: '新生儿 PNA ≤7天', maxPna: 7, basis: 'per_dose', minMgKg: 25, maxMgKg: 25, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 25, maxMgKg: 25, dosesPerDay: 3, freqText: 'q8h', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用头孢唑林钠 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用头孢唑林钠 (1.0 g/支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：1 个月以上小儿 50–100 mg/kg/日，分 3–4 次静滴。',
      l2: '《热病》Sanford Guide：MSSA 血流感染/骨髓炎首选 100–150 mg/kg/日分 q8h（最大 6 g/日）；不进入脑脊液，禁用于脑膜炎！',
      l3: '中国《β内酰胺皮试指导原则》：头孢唑林 R1 侧链独特，与青霉素及其他头孢几乎无交叉过敏，不推荐常规皮试！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q8h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '常规单次剂量 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '半量 q12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '半量 q24h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30 min；禁用于中枢神经系统感染。',
    safety: '✅ R1 侧链独特，非严重青霉素过敏患儿可安全使用（详见「皮试速查」）；不穿透血脑屏障。',
    references: ['NMPA 注射用头孢唑林钠说明书', 'Sanford Guide 热病(第54版)', '中国β内酰胺类抗菌药物皮肤试验指导原则(2021)']
  },
  {
    id: 'cefuroxime',
    name: '头孢呋辛 / 头孢呋辛酯',
    englishName: 'Cefuroxime / Cefuroxime Axetil',
    pinyin: 'tbfx toubaofuxin xlx xileixin 西力欣 达力新',
    brands: ['西力欣 / 明可欣 (GSK原研)', '达力新 / 丽珠赛乐 (国产主流)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV/PO',
    spectrum: ['肺炎链球菌', '产酶流感嗜血杆菌', '卡他莫拉菌', 'MSSA'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 20,
        maxMgKg: 30,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: 'q12h (口服头孢呋辛酯；静脉常规 75–100 mg/kg/日 q8h)',
        route: 'PO',
        evidence: 'L1',
        note: '此处常规档按门诊口服头孢呋辛酯计算；住院静脉用药请切换「重症」档查看 100–150 mg/kg/日'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 1500,
        maxDailyMg: 4500,
        freqText: 'q8h (静脉注射用头孢呋辛钠)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '西力欣/国产 头孢呋辛酯干混悬剂 (125 mg/袋)', origin: '原研/国产', spec: '125 mg / 袋 (口服)', mgPerUnit: 125, unitLabel: '袋', tip: '口感偏苦，务必随餐服用提高生物利用度' },
      { name: '国产头孢呋辛酯片 (250 mg/片)', origin: '国产', spec: '250 mg / 片 (口服)', mgPerUnit: 250, unitLabel: '片' },
      { name: '注射用头孢呋辛钠 (0.75 g/支)', origin: '原研/国产', spec: '750 mg / 支 (静脉)', mgPerUnit: 750, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：口服干混悬剂（≥3月龄）20–30 mg/kg/日分 2 次（最大 1 g/日）；静脉 30–100 mg/kg/日分 3–4 次（重症 150 mg/kg/日）。',
      l2: '《热病》Sanford Guide：口服 20–30 mg/kg/日分 q12h；静脉 100–150 mg/kg/日分 q8h；不推荐用于细菌性脑膜炎（耳聋等后遗症率高于头孢曲松/噻肟）。',
      l3: '中国儿童 CAP 指南：适合产酶流感嗜血杆菌或青霉素非速发过敏的门诊/住院轻中度 CAP。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '静脉延长至 q12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '静脉延长至 q24h' }
    ],
    administration: '口服头孢呋辛酯必须**餐后立即服用**（吸收率从 37% 提升至 52%）；片剂苦味重不建议压碎。',
    safety: '⚠️ 不用于细菌性脑膜炎！干混悬剂口感较苦，低龄儿童喂药困难时可换用头孢克洛或头孢地尼。',
    references: ['NMPA 头孢呋辛酯/头孢呋辛钠说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefaclor',
    name: '头孢克洛',
    englishName: 'Cefaclor',
    pinyin: 'tbkl toubaokeluo xkl xikelao 希刻劳',
    brands: ['希刻劳 (礼来原研 125mg/袋)', '国产头孢克洛干混悬剂 (125mg/袋)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['化脓性链球菌', 'MSSA', '流感嗜血杆菌(部分耐药率升)', '肺炎链球菌(敏感株)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 20,
        maxMgKg: 40,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: 'q8h (每日3次)',
        route: 'PO',
        evidence: 'L1',
        note: '草莓味口感好，儿科门诊依从性高；但对耐药肺炎链球菌(PRSP)覆盖弱'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 40,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 1500,
        freqText: 'q8h (中耳炎/较重感染上限 1–1.5 g/日)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '希刻劳 / 国产干混悬剂 (125 mg/袋)', origin: '原研/国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋', tip: '口感佳，儿科门诊最易接受' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥1月龄）：常规 20 mg/kg/日分 3 次；中耳炎等较重感染 40 mg/kg/日分 3 次，每日最大剂量不超过 1 g。',
      l2: '《热病》Sanford Guide：20–40 mg/kg/日分 q8h；因对耐药肺炎链球菌及产酶流感嗜血杆菌活性不如阿莫西林克拉维酸钾，AOM/鼻窦炎不作为一线。',
      l3: '中国儿科临床：多用于轻症咽炎/皮肤软组织感染及对口感极度挑剔患儿的替代。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–49', level: 'caution', text: '常规或减至 50%–100%' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '减至 50% 剂量' }
    ],
    administration: '空腹服用吸收更快，但随餐服用不影响总吸收量。',
    safety: '⚠️ 罕见但具特征性的「血清病样反应」（多形红斑、关节痛/肿胀、发热，多见于重复疗程后 1–2 周）；与阿莫西林/头孢氨苄共享类似 R1 侧链。',
    references: ['NMPA 希刻劳说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefprozil',
    name: '头孢丙烯',
    englishName: 'Cefprozil',
    pinyin: 'tbbx toubaobingxi sfj shifujie 施复捷',
    brands: ['施复捷 (原研)', '银力 / 国产头孢丙烯干混悬剂 (125mg/袋)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎链球菌(优于头孢克洛)', '流感嗜血杆菌', '卡他莫拉菌', 'MSSA', 'GAS'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 15,
        maxMgKg: 30,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: 'q12h (每日2次，依从性佳)',
        route: 'PO',
        evidence: 'L1',
        note: '咽炎/扁桃体炎 15 mg/kg/日分2次；中耳炎/急性鼻窦炎 30 mg/kg/日分2次'
      }
    },
    formulations: [
      { name: '施复捷 / 国产干混悬剂 (125 mg/袋)', origin: '原研/国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋' },
      { name: '国产头孢丙烯片 (250 mg/片)', origin: '国产', spec: '250 mg / 片', mgPerUnit: 250, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：6 个月–12 岁中耳炎/鼻窦炎 15 mg/kg q12h（即 30 mg/kg/日）；2–12 岁上呼吸道感染 7.5 mg/kg q12h（15 mg/kg/日），每日最大 1 g。',
      l2: '《热病》Sanford Guide：30 mg/kg/日分 q12h（每日上限 1 g）。',
      l3: '中国儿科门诊：每日仅需服药 2 次且口感较好，常用于青霉素非速发过敏的急性中耳炎、鼻窦炎与轻中度 CAP。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '单次剂量减半，保持 q12h' }
    ],
    administration: '食物不影响吸收，空腹或餐后均可。',
    safety: '⚠️ 与头孢氨苄/阿莫西林 R1 侧链相近，速发型青霉素过敏史者慎用。',
    references: ['NMPA 头孢丙烯干混悬剂说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefixime',
    name: '头孢克肟',
    englishName: 'Cefixime',
    pinyin: 'tbkw toubaokewo sfs shifusu 世福素',
    brands: ['世福素 (安斯泰来原研 50mg/袋)', '国产头孢克肟颗粒 (50mg/100mg)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['大肠埃希菌(UTI首选口服)', '流感嗜血杆菌', '志贺菌/沙门菌', '卡他莫拉菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 8,
        maxMgKg: 8,
        dosesPerDay: 2,
        maxSingleMg: 200,
        maxDailyMg: 400,
        freqText: 'q12h (或单次 qd，每日总量 8 mg/kg)',
        route: 'PO',
        evidence: 'L1',
        note: '国内说明书常规 3–6 mg/kg/日分2次，重症/热病与指南推荐 8 mg/kg/日分1–2次（UTI/肠炎标准）'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 8,
        maxMgKg: 12,
        dosesPerDay: 2,
        maxSingleMg: 200,
        maxDailyMg: 400,
        freqText: 'q12h (国内说明书重症最高 6 mg/kg bid = 12 mg/kg/日)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '世福素 / 国产颗粒 (50 mg/袋)', origin: '原研/国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋' },
      { name: '国产头孢克肟颗粒/分散片 (100 mg)', origin: '国产', spec: '100 mg / 袋或片', mgPerUnit: 100, unitLabel: '袋/片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥6月龄）：按体重每次 1.5–3 mg/kg，每日 2 次（重症可每次 6 mg/kg bid，上限 400 mg/日）。',
      l2: '《热病》Sanford Guide：8 mg/kg/日分 1–2 次口服（上限 400 mg/日），儿童急性肾盂肾炎/尿路感染及细菌性痢疾口服一线。',
      l3: 'AAP 儿童 UTI 指南：头孢克肟对葡萄球菌(MSSA)及耐药肺炎链球菌活性极差！⚠️ 切勿常规用于肺炎或皮肤化脓感染！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 60', level: 'safe', text: '无需调整' },
      { key: 'egfr_30_50', label: 'eGFR 21–59', level: 'caution', text: '减量至 75%' },
      { key: 'egfr_10_30', label: 'eGFR ≤ 20', level: 'caution', text: '减量至 50%' }
    ],
    administration: '空腹或餐后均可；口服混悬液生物利用度高于片剂。',
    safety: '🚨 【儿科常见误区】头孢克肟对金黄色葡萄球菌完全无效、对肺炎链球菌活性很弱！它是**尿路感染 (UTI) 和肠道 G- 菌感染**利器，而非社区获得性肺炎或化脓性扁桃体炎的首选！',
    references: ['NMPA 世福素说明书', 'Sanford Guide 热病(第54版)', 'AAP 儿童尿路感染指南']
  },
  {
    id: 'cefdinir',
    name: '头孢地尼',
    englishName: 'Cefdinir',
    pinyin: 'tbdn toubaodini qzf quanzefu 全泽复 希福尼',
    brands: ['全泽复 (安斯泰来原研)', '希福尼 / 国产头孢地尼颗粒 (50mg/袋)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['流感嗜血杆菌', '卡他莫拉菌', 'MSSA(优于头孢克肟)', '化脓性链球菌', '大肠埃希菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 9,
        maxMgKg: 14,
        dosesPerDay: 2,
        maxSingleMg: 300,
        maxDailyMg: 600,
        freqText: 'q12h (国内说明书 9–18 mg/kg分3次；热病/FDA 14 mg/kg分1–2次)',
        route: 'PO',
        evidence: 'L2',
        note: '国内说明书 9–18 mg/kg/日分 3 次；FDA/热病 14 mg/kg/日分 2 次(q12h)或单次 qd，每日最大 600 mg'
      }
    },
    formulations: [
      { name: '国产头孢地尼颗粒/干混悬剂 (50 mg/袋)', origin: '国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋' },
      { name: '全泽复 / 国产胶囊 (100 mg/粒)', origin: '原研/国产', spec: '100 mg / 粒', mgPerUnit: 100, unitLabel: '粒' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童按体重一日 9–18 mg/kg，分 3 次口服（最大 600 mg/日）。',
      l2: '《热病》/ FDA 说明书（≥6月龄）：14 mg/kg/日分 1 次或 2 次口服（最大 600 mg/日）；对 MSSA 活性优于头孢克肟，但对耐药肺炎链球菌(PRSP)覆盖有限。',
      l3: 'AAP 中耳炎/鼻窦炎指南：青霉素非速发过敏患儿的常用口服替代药。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '7 mg/kg q24h（最大 300 mg/日）' }
    ],
    administration: '空腹或餐后均可；与铁剂或含铝/镁抗酸剂同服会大幅降低吸收（需间隔 ≥2 小时）。',
    safety: '⚠️ 【家长必交代】与补铁剂或高铁配方奶同服时，大便可能变成**砖红色/铁锈色**（铁离子与头孢地尼螯合所致，非消化道出血！提前告知家长免恐慌）。',
    references: ['NMPA 头孢地尼说明书', 'FDA Omnicef 说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'ceftriaxone',
    name: '头孢曲松',
    englishName: 'Ceftriaxone',
    pinyin: 'tbqs toubaoqusong lsf luoshifen 罗氏芬',
    brands: ['罗氏芬 (罗氏原研 1g)', '国产注射用头孢曲松钠 (0.5g/1g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV/IM',
    spectrum: ['肺炎链球菌(含多数PRSP)', '流感嗜血杆菌', '脑膜炎奈瑟菌', '大肠埃希菌/沙门菌(非ESBL)', '淋病奈瑟菌'],
    ageRestrictions: [
      { maxAgeDays: 28, level: 'danger', message: '🚨 新生儿 (≤28天) 禁忌警示：高胆红素血症新生儿及早产儿禁用（置换白蛋白胆红素致核黄疸）；且严禁与任何含钙静脉液合用（致肺/肾致命性头孢曲松-钙沉淀）！NICU 请改用【头孢噻肟】！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 50,
        maxMgKg: 75,
        dosesPerDay: 1,
        maxSingleMg: 2000,
        maxDailyMg: 2000,
        freqText: 'q24h (每日1次)',
        route: 'IV/IM',
        evidence: 'L1',
        note: '门诊急性中耳炎无法口服时可单剂 50 mg/kg IM；住院 CAP/UTI 50–75 mg/kg qd'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 75,
        maxMgKg: 100,
        dosesPerDay: 1,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q24h 或 q12h',
        route: 'IV',
        evidence: 'L2'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 100,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h (即 50 mg/kg q12h，化脓性脑膜炎一线)',
        route: 'IV',
        evidence: 'L2',
        note: '儿童（>1月龄）细菌性脑膜炎经验治疗基石（常联用万古霉素）'
      }
    },
    formulations: [
      { name: '国产注射用头孢曲松钠 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '罗氏芬 / 国产 (1.0 g/支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：婴儿及儿童常规 20–80 mg/kg qd；脑膜炎初始 100 mg/kg/日（最大 4 g/日）。明确警示：高胆红素新生儿及需含钙静脉液的新生儿禁用！',
      l2: '《热病》Sanford Guide：常规 50–75 mg/kg q24h（最大 2 g）；细菌性脑膜炎 100 mg/kg/日分 q12h（最大 4 g/日）。',
      l3: '中国儿童化脓性脑膜炎指南：>1月龄社区获得性化脓性脑膜炎一线首选头孢曲松（或头孢噻肟）+ 万古霉素。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 10', level: 'safe', text: '肝肾双通道排泄，单纯肾损无需调整（合并重度肝损时每日 ≤2 g）' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'safe', text: '无需常规减量（若同时合并肝衰竭则限制总量）' }
    ],
    administration: '⚠️ 严禁使用含钙稀释液（如林格液、复方氯化钠、葡萄糖酸钙、含钙 TPN）配制或同管输注！静滴 30 min。',
    safety: '🚨 ① 新生儿(≤28天)优选头孢噻肟，规避核黄疸与钙沉淀致命风险；② 大剂量/长疗程可引起可逆性胆囊假性结石（胆泥）；③ 对铜绿假单胞菌天然无效！',
    references: ['NMPA 罗氏芬说明书', 'Sanford Guide 热病(第54版)', 'IDSA 细菌性脑膜炎指南']
  },
  {
    id: 'cefotaxime',
    name: '头孢噻肟',
    englishName: 'Cefotaxime',
    pinyin: 'tbsw toubaosaiwo kfl kaifulong 凯福隆',
    brands: ['凯福隆 (赛诺菲原研)', '国产注射用头孢噻肟钠 (0.5g/1g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['大肠埃希菌(非ESBL)', '肺炎链球菌', '流感嗜血杆菌', '脑膜炎奈瑟菌', 'NICU G- 败血症/脑膜炎首选'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 150,
        maxMgKg: 200,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 8000,
        freqText: 'q6–8h',
        route: 'IV',
        evidence: 'L2'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 200,
        maxMgKg: 300,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 12000,
        freqText: 'q6h (儿童化脓性脑膜炎 225–300 mg/kg/日)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'GA <32周 · PNA ≤7天', maxGa: 31, maxPna: 7, basis: 'per_dose', minMgKg: 50, maxMgKg: 50, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2', note: 'NICU 新生儿脑膜炎/败血症最安全的三代头孢（无核黄疸及钙沉淀风险）' },
      { label: 'GA ≥32周 · PNA ≤7天', minGa: 32, maxPna: 7, basis: 'per_dose', minMgKg: 50, maxMgKg: 50, dosesPerDay: 2, freqText: 'q12h (脑膜炎可 q8–12h)', route: 'IV', evidence: 'L2' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 50, maxMgKg: 50, dosesPerDay: 3, freqText: 'q8h (足月儿脑膜炎可 q6–8h)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用头孢噻肟钠 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '凯福隆 / 国产 (1.0 g/支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：婴儿及儿童 50–180 mg/kg/日分 4–6 次；新生儿 ≤7天 50 mg/kg q12h，>7天 50 mg/kg q8h。',
      l2: '《热病》/ Neofax：NICU 替代头孢曲松的绝对首选三代头孢！新生儿 50 mg/kg/次（≤7天 q12h，>7天 q8h）；儿童脑膜炎 225–300 mg/kg/日分 q6h。',
      l3: '中国新生儿败血症专家共识：怀疑新生儿化脓性脑膜炎或革兰阴性菌败血症时，推荐「氨苄西林 + 头孢噻肟」；注意过度经验性使用易诱发 NICU 念珠菌定植与 ESBL 筛选。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规剂量' },
      { key: 'egfr_30_50', label: 'eGFR 10–49', level: 'caution', text: '延长至 q8–12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '单次减半或延长至 q24h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 15–30 min；无含钙液配伍禁忌。',
    safety: '✅ 新生儿最安全三代头孢（不置换胆红素、不形成钙沉淀）；⚠️ 对铜绿假单胞菌及李斯特菌无效！',
    references: ['NMPA 注射用头孢噻肟钠说明书', 'Neofax / Sanford Guide(第54版)', '中国新生儿败血症专家共识']
  },
  {
    id: 'ceftazidime',
    name: '头孢他啶',
    englishName: 'Ceftazidime',
    pinyin: 'tbtd toubaotading fdx fudaxin 复达欣',
    brands: ['复达欣 (GSK原研 1g)', '国产注射用头孢他啶 (0.5g/1g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['铜绿假单胞菌(强效)', '肠杆菌目(非ESBL/AmpC)', '脑膜炎(铜绿)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h',
        route: 'IV',
        evidence: 'L1'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 150,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (铜绿脑膜炎/囊性纤维化可至 200 mg/kg/日)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'GA <32周 · PNA ≤7天', maxGa: 31, maxPna: 7, basis: 'per_dose', minMgKg: 30, maxMgKg: 50, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 30, maxMgKg: 50, dosesPerDay: 3, freqText: 'q8h', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用头孢他啶 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '复达欣 / 国产 (1.0 g/支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：1 月–12 岁 30–50 mg/kg q8h（最大 6 g/日）；新生儿 30 mg/kg q12h。',
      l2: '《热病》Sanford Guide：150 mg/kg/日分 q8h（最大 6 g/日）；对 G+ 球菌（肺炎链球菌/MSSA）活性很弱！',
      l3: '临床提醒：抗铜绿活性强，但绝不适合作为社区获得性肺炎单药（易漏掉肺炎链球菌与金葡菌）。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q8h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '单次剂量 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '单次剂量 q24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '单次剂量 q48h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30 min（配制时瓶内产生 CO₂ 气体，注意排气）。',
    safety: '⚠️ 对革兰阳性球菌（金葡菌、链球菌）活性极差！且易诱导产 AmpC 肠杆菌耐药。',
    references: ['NMPA 复达欣说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefoperazone-sulbactam',
    name: '头孢哌酮舒巴坦',
    englishName: 'Cefoperazone / Sulbactam',
    pinyin: 'tbptsbt toubaopaitong shubatan sps shupushen 舒普深',
    brands: ['舒普深 (辉瑞原研 1:1 1.0g/2.0g)', '国产头孢哌酮舒巴坦 (2:1 1.5g/3.0g & 1:1)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['ESBL肠杆菌(非重症)', '铜绿假单胞菌', '鲍曼不动杆菌(舒巴坦组分)', '厌氧菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 80,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h (按头孢哌酮+舒巴坦总重计)',
        route: 'IV',
        evidence: 'L1',
        note: '🚨 务必核对医院规格是 1:1 (舒普深) 还是 2:1 (国产常见)！此处按复方总重计'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 80,
        maxMgKg: 160,
        dosesPerDay: 3,
        maxSingleMg: 3000,
        maxDailyMg: 8000,
        freqText: 'q8h (PICU 重症，舒巴坦每日上限 80 mg/kg)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '舒普深 1:1 (1.0 g/支：哌酮0.5g+舒巴坦0.5g)', origin: '原研', spec: '总重 1000 mg / 支', mgPerUnit: 1000, unitLabel: '支(1:1)' },
      { name: '国产 2:1 (1.5 g/支：哌酮1.0g+舒巴坦0.5g)', origin: '国产', spec: '总重 1500 mg / 支', mgPerUnit: 1500, unitLabel: '支(2:1)' }
    ],
    evidenceDosing: {
      l1: 'NMPA 舒普深(1:1)说明书：儿童每日总剂量 40–80 mg/kg（即各组分 20–40 mg/kg/日），分 2–4 次静滴；重症可增至总剂量 160 mg/kg/日。',
      l2: '《热病》未重点收录（美国未上市，属中国及亚洲临床高频抗 G- 重症药）。',
      l3: '中国专家共识：对铜绿及非重症 ESBL 有效；舒巴坦组分对鲍曼不动杆菌具杀菌活性；注意监测凝血功能。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整（头孢哌酮主要经胆汁排泄）' },
      { key: 'egfr_10_30', label: 'eGFR 15–29', level: 'caution', text: '舒巴坦每日上限 2 g（儿童按比例限舒巴坦 ≤40 mg/kg/日）' },
      { key: 'egfr_lt_10', label: 'eGFR < 15', level: 'caution', text: '舒巴坦每日上限 1 g' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min；不穿透血脑屏障，不用于脑膜炎。',
    safety: '🚨 ① 含 N-甲基硫代四唑(NMTT)侧链，**干扰维生素 K 代谢导致 PT/INR 延长及出血**（营养不良、长疗程或肝损患儿常规监测凝血并补充维生素 K₁）；② 严禁与含乙醇药物/溶媒同用（双硫仑样反应）。',
    references: ['NMPA 舒普深说明书', '中国头孢哌酮钠舒巴坦钠临床应用专家共识']
  },
  {
    id: 'cefepime',
    name: '头孢吡肟',
    englishName: 'Cefepime',
    pinyin: 'tbbw toubaobiwo msp masiping 马斯平',
    brands: ['马斯平 (施贵宝原研 1g)', '国产注射用盐酸头孢吡肟 (0.5g/1g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['铜绿假单胞菌', '产AmpC肠杆菌(阴沟/产气首选)', '粒缺发热(FN)一线', '肺炎链球菌', 'MSSA'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 100,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h (50 mg/kg q12h)',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 150,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (50 mg/kg q8h，粒缺发热FN/铜绿/PICU重症)',
        route: 'IV',
        evidence: 'L1',
        note: '与万古霉素联用时肾毒性显著低于「哌拉西林他唑巴坦 + 万古霉素」！'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 150,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (50 mg/kg q8h，院内/神经外科术后脑膜炎)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: '早产儿/足月儿 PNA ≤14天', maxPna: 14, basis: 'per_dose', minMgKg: 30, maxMgKg: 30, dosesPerDay: 2, freqText: 'q12h (铜绿/脑膜炎 50 mg/kg q12h)', route: 'IV', evidence: 'L2' },
      { label: '新生儿 PNA >14天', minPna: 15, basis: 'per_dose', minMgKg: 50, maxMgKg: 50, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用头孢吡肟 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '马斯平 / 国产 (1.0 g/支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥2月龄）：常规 50 mg/kg q12h；粒细胞缺乏伴发热 (FN) 或重症铜绿感染 50 mg/kg q8h（单次最大 2 g）。',
      l2: '《热病》Sanford Guide：儿童 FN 及产 AmpC 肠杆菌（阴沟肠杆菌等）首选一线 50 mg/kg q8h（重症可延长输注 3 h）。',
      l3: 'PICU 共识：需要联合万古霉素时，头孢吡肟的 AKI 风险显著低于哌拉西林他唑巴坦，是 PICU 经验性广谱覆盖的黄金搭档。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 50 mg/kg q8–12h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '50 mg/kg q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '50 mg/kg q24h（🚨 严防头孢吡肟脑病/肌阵挛！）' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'danger', text: '25–50 mg/kg q24–48h，密切监测意识状态' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30 min（PICU 重症/高 MIC 推荐延长输注 3 h）；对厌氧菌活性弱，腹腔感染需联用甲硝唑。',
    safety: '⚠️ 肾功能不全未及时减量可诱发「头孢吡肟相关神经毒性/非惊厥性癫痫持续状态」；不覆盖脆弱拟杆菌等厌氧菌。',
    references: ['NMPA 马斯平说明书', 'IDSA 粒缺发热与耐药G-菌指南(2024)', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'cefotiam',
    name: '头孢替安',
    englishName: 'Cefotiam',
    pinyin: 'tbta toubaotian fsbl fansibolin 泛司博林 佩罗欣',
    brands: ['泛司博林 (武田日本原研 0.5g/1g)', '佩罗欣 / 国产注射用盐酸头孢替安 (0.5g/1.0g)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['肺炎链球菌', 'MSSA', '流感嗜血杆菌', '大肠埃希菌(非ESBL)', '克雷伯菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 80,
        dosesPerDay: 3,
        maxSingleMg: 1000,
        maxDailyMg: 2000,
        freqText: 'q8h (或分 2–4 次静滴)',
        route: 'IV',
        evidence: 'L1',
        note: '中国儿科普通病房高频二代静脉头孢，对 G+ 球菌及常见社区 G- 杆菌均衡覆盖'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 160,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6–8h (重症/难治感染上限 160 mg/kg/日，单日不超 4 g)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '泛司博林 / 国产注射用盐酸头孢替安 (0.5 g / 支)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用盐酸头孢替安 (1.0 g / 支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 泛司博林/国产说明书：小儿常规 40–80 mg/kg/日，分 3–4 次静滴；重症及难治性感染可增至 160 mg/kg/日（分 3–4 次，每日最大 4 g）。',
      l2: '《热病》未重点收录（日系二代头孢，在中日儿科病房广泛使用）。',
      l3: '《国家抗微生物治疗指南(第3版)》：属二代头孢菌素，用于敏感菌所致社区获得性肺炎、软组织感染及围术期预防，对铜绿假单胞菌与 ESBL 无效。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规剂量 q8h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长间隔至 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '减半量 q12h 或原量 q24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '减半量 q24h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min（溶解时产生少量 CO₂ 气体，待气泡消散后抽吸）。',
    safety: '⚠️ 不穿透血脑屏障（不用于细菌性脑膜炎）；对铜绿假单胞菌及产 ESBL 肠杆菌无效；注意观察消化道及一过性肝酶升高。',
    references: ['NMPA 注射用盐酸头孢替安说明书（泛司博林）', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'cefpiramide',
    name: '头孢匹胺',
    englishName: 'Cefpiramide',
    pinyin: 'tbpa toubaopian xlt xianliteng 先力腾',
    brands: ['先力腾 (原研)', '国产注射用头孢匹胺钠 (0.5g / 1.0g)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['铜绿假单胞菌(部分)', '肺炎链球菌', '大肠埃希菌/克雷伯菌(非ESBL)', '胆道感染(高胆汁浓度)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 80,
        dosesPerDay: 2,
        maxSingleMg: 1000,
        maxDailyMg: 2000,
        freqText: 'q12h (半衰期长 ~4.5h，每日分 2–3 次静滴)',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h 或 q8h (重症可增至 150 mg/kg/日，上限 4 g/日)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '国产注射用头孢匹胺钠 (0.5 g / 支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '先力腾 / 国产 (1.0 g / 支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿常规 30–80 mg/kg/日分 2–3 次静滴；重症及难治性感染可增至 150 mg/kg/日（上限 4 g/日）。',
      l2: '《热病》未重点收录（日系三代头孢，国内临床常用于呼吸道及胆道感染）。',
      l3: '药动学特色：主要经胆汁排泄（约 70%–80%），半衰期长，轻中度肾功能不全通常无需减量，但重度肝胆梗阻需减量。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '主要经胆汁排泄，无需调整' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '若合并肝功能不全或胆道梗阻，需适当减量并监测凝血' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min；不推荐用于细菌性脑膜炎。',
    safety: '🚨 ① **含 NMTT (N-甲基硫代四唑) 侧链**：干扰维生素 K 代谢，长疗程或营养不良患儿监测 PT/INR 并注意补充维生素 K₁；② 严禁与含乙醇制剂合用（双硫仑样反应）。',
    references: ['NMPA 注射用头孢匹胺钠说明书', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'ceftazidime-avibactam',
    name: '头孢他啶阿维巴坦',
    englishName: 'Ceftazidime / Avibactam',
    pinyin: 'tbtdawbt toubaotading aweibatan sft sifutuo 思福妥 CRE KPC',
    brands: ['思福妥 (辉瑞原研 2.5g：头孢他啶2g+阿维巴坦0.5g)', '国产头孢他啶阿维巴坦钠 (2.5g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['产KPC/OXA-48型CRE(一线王牌!)', '难治性耐药铜绿假单胞菌(DTR-PA)', 'ESBL/AmpC肠杆菌'],
    ageRestrictions: [
      { maxAgeDays: 90, level: 'caution', message: '⚠️ <3 月龄婴儿尚缺乏说明书常规批准（NMPA/FDA 获批 ≥3 月龄儿童）；NICU 极危重 KPC-CRE 挽救用药需多学科讨论并参考文献 PK 数据。' }
    ],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 50,
        maxMgKg: 50,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h IV 静滴 2 小时 (按头孢他啶组分 50 mg/kg q8h，即总复方 62.5 mg/kg q8h！)',
        route: 'IV',
        evidence: 'L1',
        note: '🚨 3–<6 月龄婴儿减至 40 mg/kg q8h（按头孢他啶计）；≥6 月龄统一 50 mg/kg q8h（上限 2 g 头孢他啶 = 2.5 g 总重 / 次）！'
      },
      severe: {
        basis: 'per_dose',
        minMgKg: 50,
        maxMgKg: 50,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h IV 严格静滴 2 小时 (PICU CRE/DTR-PA；若产金属酶 NDM 必须联合氨曲南！)',
        route: 'IV',
        evidence: 'L1',
        note: '腹腔感染须联合甲硝唑覆盖厌氧菌；对 NDM/VIM/IMP 金属酶单药完全无效！'
      }
    },
    formulations: [
      { name: '思福妥 / 国产 2.5 g/支 (含头孢他啶 2g + 阿维巴坦 0.5g)', origin: '原研/国产', spec: '按头孢他啶组分计 2000 mg / 支', mgPerUnit: 2000, unitLabel: '支', tip: '每次必须严格静脉滴注 2 小时！' }
    ],
    evidenceDosing: {
      l1: 'NMPA/FDA 思福妥说明书（≥3月龄）：6 月–18 岁按头孢他啶 50 mg/kg（总重 62.5 mg/kg）q8h 静滴 2h（单次上限 2 g 头孢他啶 = 2.5 g 总重）；3–<6 月龄按头孢他啶 40 mg/kg q8h 静滴 2h。',
      l2: '《热病》/ IDSA 2024 耐药 G- 菌指南：儿童产 KPC 或 OXA-48 碳青霉烯耐药肠杆菌 (CRE) 及 DTR-PA 一线绝对首选！',
      l3: '中国儿童 CRE 诊治共识：用药前务必明确碳青霉烯酶型（胶体金/基因检测）；若为 **NDM 金属酶**，单用本药无效，必须联合【氨曲南】同步静滴 2h！'
    },
    renal: [
      { key: 'normal', label: 'eGFR > 50', level: 'safe', text: '50 mg/kg (头孢他啶计) q8h，静滴 2h' },
      { key: 'egfr_30_50', label: 'eGFR 31–50', level: 'caution', text: '25 mg/kg (头孢他啶计) q8h（上限 1 g/次），静滴 2h' },
      { key: 'egfr_10_30', label: 'eGFR 16–30', level: 'caution', text: '18.75 mg/kg (头孢他啶计) q12h（上限 0.75 g/次）' },
      { key: 'egfr_lt_10', label: 'eGFR ≤ 15', level: 'danger', text: '18.75 mg/kg q24–48h（血透日透析后给药）' }
    ],
    administration: 'NS 或 5% GS 稀释，**每次必须严格静滴 2 小时**；不覆盖厌氧菌（复杂腹腔感染需联用甲硝唑）及革兰阳性球菌。',
    safety: '🚨 ① **对产金属酶 (NDM/VIM/IMP) 的 CRE 及鲍曼不动杆菌 (CRAB) 单药完全无效！** ② 务必区分按「头孢他啶组分 50 mg/kg」还是「复方总重 62.5 mg/kg」开具医嘱！',
    references: ['NMPA/FDA 思福妥儿科说明书', 'IDSA 耐药革兰阴性菌治疗指南(2024)', '中国儿童碳青霉烯耐药肠杆菌感染诊治共识']
  },
  {
    id: 'cefmetazole',
    name: '头孢美唑',
    englishName: 'Cefmetazole',
    pinyin: 'tbmz toubaomeizuo xfmtc 先锋美他醇 头霉素',
    brands: ['先锋美他醇 (日本第一三共原研 0.5g/1g)', '国产注射用头孢美唑钠 (0.5g / 1.0g)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['产ESBL肠杆菌(非重症/UTI/降阶梯)', '厌氧菌(脆弱拟杆菌强效)', 'MSSA', '腹腔/阑尾炎'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 25,
        maxMgKg: 100,
        dosesPerDay: 2,
        maxSingleMg: 1000,
        maxDailyMg: 2000,
        freqText: 'q12h 或 q8h (推荐分 2–4 次，时间依赖性)',
        route: 'IV',
        evidence: 'L1',
        note: '头霉素类，对 ESBL 稳定且强效覆盖脆弱拟杆菌，极适合儿童轻中度 ESBL 感染及阑尾炎/腹腔感染'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 1500,
        maxDailyMg: 4000,
        freqText: 'q6–8h (重症/腹膜炎上限 150 mg/kg/日，最大 4 g/日)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '先锋美他醇 / 国产注射用头孢美唑钠 (0.5 g / 支)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用头孢美唑钠 (1.0 g / 支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿一日 25–100 mg/kg，分 2–4 次静滴；难治或重症感染可增至 150 mg/kg/日（每日最大 4 g）。',
      l2: '《热病》/ 日本感染病学会：常作为产 ESBL 肠杆菌非重症尿路/腹腔感染的“碳青霉烯节约 (Carbapenem-sparing)”替代方案。',
      l3: '临床定位：对铜绿假单胞菌及产 AmpC 肠杆菌（阴沟肠杆菌等）无效；不用于重症脓毒性休克 ESBL 血流感染。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q8–12h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q12–16h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '延长至 q24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '延长至 q48h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min；不穿透血脑屏障，禁用于脑膜炎。',
    safety: '🚨 **含 NMTT 侧链**：① 干扰维生素 K 合成，易致 PT 延长/低凝血酶原血症出血（长疗程或禁食患儿监测凝血并补 Vit K₁）；② 严禁与含乙醇药物/溶媒合用（双硫仑样反应）。',
    references: ['NMPA 注射用头孢美唑钠说明书', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'latamoxef',
    name: '拉氧头孢',
    englishName: 'Latamoxef (Moxalactam)',
    pinyin: 'lytb layangtoubao skw shikewei 施可威 氧头孢烯',
    brands: ['施可威 (日本盐野义原研 0.5g)', '国产注射用拉氧头孢钠 (0.25g / 0.5g / 1.0g)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['产ESBL肠杆菌(非重症)', '厌氧菌(脆弱拟杆菌强效)', '流感嗜血杆菌', '大肠埃希菌/克雷伯菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 80,
        dosesPerDay: 2,
        maxSingleMg: 1000,
        maxDailyMg: 2000,
        freqText: 'q12h 或 q8h (分 2–4 次静滴)',
        route: 'IV',
        evidence: 'L1',
        note: '氧头孢烯类，中国儿科病房及 NICU 极常用；对 ESBL 稳定且兼顾厌氧菌，但对金葡菌/铜绿活性弱！'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 150,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q8h (重症/脑膜炎最高 150 mg/kg/日，最大 4 g/日)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    nicuCalc: [
      { label: '新生儿 PNA ≤7天', maxPna: 7, basis: 'per_dose', minMgKg: 20, maxMgKg: 30, dosesPerDay: 2, freqText: 'q12h (40–60 mg/kg/日；🚨 务必常规预防性补充维生素K₁！)', route: 'IV', evidence: 'L1', note: '国内 NICU 常用，但拉氧头孢出血风险在所有头孢中最突出，必须监测凝血并补 Vit K₁！' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 25, maxMgKg: 30, dosesPerDay: 3, freqText: 'q8h (75–90 mg/kg/日)', route: 'IV', evidence: 'L1' }
    ],
    formulations: [
      { name: '国产注射用拉氧头孢钠 (0.25 g / 支)', origin: '国产', spec: '250 mg / 支', mgPerUnit: 250, unitLabel: '支' },
      { name: '施可威 / 国产 (0.5 g / 支)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用拉氧头孢钠 (1.0 g / 支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 施可威/国产说明书：小儿常规 40–80 mg/kg/日分 2–4 次静滴；重症/脑膜炎可增至 150 mg/kg/日（每日上限 4 g）；新生儿/早产儿慎用并减量。',
      l2: '《热病》提示：因显著的凝血功能障碍及血小板聚集抑制风险，欧美已退市，在中日临床使用时务必高度警惕出血！',
      l3: '中国儿科临床：对 ESBL 及厌氧菌活性强、脑脊液有一定穿透；但对**金黄色葡萄球菌、肠球菌及铜绿假单胞菌活性极差**！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q8–12h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '减半量 q12–24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'danger', text: '减半量 q24–48h（蓄积显著加重出血风险）' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min。',
    safety: '🚨 【最高级别出血警示】拉氧头孢同时含 **NMTT 侧链 + α-羧基**，兼具「维生素 K 依赖性凝血因子合成抑制」与「血小板聚集抑制」双重出血风险！**新生儿、营养不良、禁食、肾损或疗程 >5天患儿必须常规补充维生素 K₁ 并监测 PT/APTT！** 严禁合用乙醇。',
    references: ['NMPA 注射用拉氧头孢钠说明书（施可威）', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'cefoxitin',
    name: '头孢西丁',
    englishName: 'Cefoxitin',
    pinyin: 'tbxd toubaoxiding mfx meifuxian 美福仙 头霉素',
    brands: ['美福仙 (默沙东原研 1g)', '国产注射用头孢西丁钠 (0.5g / 1.0g)'],
    category: 'cephalosporin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['厌氧菌(脆弱拟杆菌)', '产ESBL肠杆菌(非重症)', '脓肿分枝杆菌(NTM联合核心!)', '腹腔/盆腔混合感染'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 80,
        maxMgKg: 100,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 8000,
        freqText: 'q6h (或 q8h，半衰期短 ~1h 须频繁给药！)',
        route: 'IV',
        evidence: 'L1',
        note: '不含 NMTT 侧链，无凝血/双硫仑风险！儿外科围术期预防（胃肠道/阑尾）切皮前 40 mg/kg'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 120,
        maxMgKg: 160,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 12000,
        freqText: 'q6h (重症腹腔感染 / 脓肿分枝杆菌 NTM 150–200 mg/kg/日分 3–4 次)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    formulations: [
      { name: '国产注射用头孢西丁钠 (0.5 g / 支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '美福仙 / 国产 (1.0 g / 支)', origin: '原研/国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA/FDA 说明书（≥3月龄）：80–160 mg/kg/日，分 4–6 次静滴（每日上限 12 g）；<3 月龄安全性尚未完全确立。',
      l2: '《热病》/ ATS NTM 指南：快生长非结核分枝杆菌（**脓肿分枝杆菌**）强化期核心静脉药之一（150–200 mg/kg/日分 3–4 次，上限 12 g/日，联合阿米卡星+大环内酯）。',
      l3: '优势对比头孢美唑/拉氧头孢：头孢西丁**不含 NMTT 侧链**，几乎不引起维生素 K 缺乏出血及双硫仑反应！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q6h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q8–12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '延长至 q12–24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '延长至 q24–48h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30 min；不穿透血脑屏障，不用于脑膜炎。',
    safety: '✅ 无 NMTT 侧链（凝血安全性优于头孢美唑/拉氧头孢）；⚠️ 极强 **AmpC 酶诱导剂**，切勿用于阴沟肠杆菌/沙雷菌等产 AmpC 菌！对铜绿假单胞菌无效。',
    references: ['NMPA/FDA 头孢西丁钠说明书', 'Sanford Guide 热病(第54版)', 'ATS/IDSA NTM 指南']
  },
  {
    id: 'cefcapene-pivoxil',
    name: '头孢卡品酯',
    englishName: 'Cefcapene Pivoxil',
    pinyin: 'tbkpz toubaokapinzhi flm fulaimo 弗莱莫',
    brands: ['弗莱莫 (日本盐野义原研 颗粒 100mg)', '国产头孢卡品酯颗粒 (50mg / 100mg)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎链球菌', '流感嗜血杆菌', '卡他莫拉菌', '化脓性链球菌', '大肠埃希菌'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 3,
        maxMgKg: 3,
        dosesPerDay: 3,
        maxSingleMg: 100,
        maxDailyMg: 300,
        freqText: 'tid 餐后口服 (每次 3 mg/kg，每日 3 次 = 9 mg/kg/日)',
        route: 'PO',
        evidence: 'L1',
        note: '草莓味细粒剂儿科口感好；重症可增至每次 4.5 mg/kg tid（上限 150 mg/次）'
      },
      severe: {
        basis: 'per_dose',
        minMgKg: 4.5,
        maxMgKg: 4.5,
        dosesPerDay: 3,
        maxSingleMg: 150,
        maxDailyMg: 450,
        freqText: 'tid 餐后口服 (较重感染/中耳炎/鼻窦炎 4.5 mg/kg tid)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '国产头孢卡品酯颗粒 (50 mg / 袋)', origin: '国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋', tip: '餐后服用提高吸收率，避免长期连续使用' },
      { name: '弗莱莫 / 国产颗粒 (100 mg / 袋)', origin: '原研/国产', spec: '100 mg / 袋', mgPerUnit: 100, unitLabel: '袋' }
    ],
    evidenceDosing: {
      l1: 'NMPA/日本 PMDA 说明书：小儿常规每次 3 mg/kg，每日 3 次餐后口服（9 mg/kg/日）；视症状重症可增至 4.5 mg/kg tid（单次上限 150 mg）。',
      l2: '《热病》未收录（日本原研三代口服头孢前药，国内儿科门诊高频使用）。',
      l3: '日本儿科学会/PMDA 药品安全警示：所有含**匹酯 (Pivoxil / 新戊酰氧甲基)** 结构的口服头孢（头孢卡品酯、头孢妥仑匹酯、头孢特仑新戊酯）均可消耗体内肉碱导致**低肉碱血症与严重低血糖惊厥**！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '常规剂量' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '延长间隔至 q12h 或减量' }
    ],
    administration: '必须**餐后服用**（食物促进酯前药吸收并提升生物利用度）；疗程尽量控制在 **5–7 天以内**。',
    safety: '🚨 【匹酯类头孢儿科核心红线】含新戊酸基团，经肾排泄时结合游离肉碱！**婴幼儿（尤其 <2岁、进食差/呕吐、长疗程 >7天或反复用药者）警惕肉碱缺乏诱发突发低血糖、抽搐及脑病！** 出现精神萎靡、出冷汗、抽搐立即测末梢血糖！',
    references: ['NMPA/PMDA 头孢卡品酯颗粒说明书（弗莱莫）', '日本 PMDA 含匹酯类抗菌药物低肉碱血症低血糖警示']
  },
  {
    id: 'cefditoren-pivoxil',
    name: '头孢妥仑匹酯',
    englishName: 'Cefditoren Pivoxil',
    pinyin: 'tbtlpz toubaotuolunpizhi mak meiaike 美爱克',
    brands: ['美爱克 (日本明治原研 颗粒 100mg)', '国产头孢妥仑匹酯颗粒 / 片 (50mg / 100mg)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎链球菌(口服三代头孢中最强之一!)', '流感嗜血杆菌', '卡他莫拉菌', 'MSSA', 'GAS'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 3,
        maxMgKg: 3,
        dosesPerDay: 3,
        maxSingleMg: 100,
        maxDailyMg: 300,
        freqText: 'tid 餐后口服 (常规 3 mg/kg tid = 9 mg/kg/日)',
        route: 'PO',
        evidence: 'L1',
        note: '对青霉素不敏感肺炎链球菌(PISP/PRSP)及产酶流感嗜血杆菌活性明显优于头孢克肟！'
      },
      severe: {
        basis: 'per_dose',
        minMgKg: 6,
        maxMgKg: 6,
        dosesPerDay: 3,
        maxSingleMg: 200,
        maxDailyMg: 600,
        freqText: 'tid 餐后口服 (中耳炎/鼻窦炎/肺炎重症高剂量 6 mg/kg tid，单次上限 200 mg)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '国产头孢妥仑匹酯颗粒 (50 mg / 袋)', origin: '国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋', tip: '餐后服用；同样注意匹酯结构低肉碱低血糖风险！' },
      { name: '美爱克 / 国产颗粒或片 (100 mg / 袋或片)', origin: '原研/国产', spec: '100 mg / 袋或片', mgPerUnit: 100, unitLabel: '袋/片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 美爱克说明书：小儿常规每次 3 mg/kg，每日 3 次餐后口服；重症/中耳炎/鼻窦炎/肺炎可增至每次 6 mg/kg tid（单次最大 200 mg，每日最大 600 mg）。',
      l2: '《热病》Sanford Guide：口服三代头孢中抗肺炎链球菌及流感嗜血杆菌活性最突出者之一；FDA 批准 ≥12 岁，中日批准用于儿童。',
      l3: '安全红线：与头孢卡品酯一样含**匹酯 (Pivoxil)** 基团，严格避免无指征长疗程使用，肉碱缺乏症或牛奶蛋白过敏者禁用（原研含酪蛋白酸钠辅料）！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规剂量' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '单次上限减半，改 q12h' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '每日 1 次给药' }
    ],
    administration: '必须**餐后立即服用**（高脂饮食显著提高生物利用度）；避免与抑酸药/含铝镁抗酸剂同服。',
    safety: '🚨 ① **匹酯相关肉碱缺乏与低血糖风险**（严控疗程、进食差婴幼儿警惕低血糖惊厥）；② 既往严重**牛奶蛋白过敏**患儿慎用/禁用（部分制剂含酪蛋白酸钠辅料）！',
    references: ['NMPA 美爱克说明书', 'Sanford Guide 热病(第54版)', '日本儿童中耳炎/CAP 指南']
  },
  {
    id: 'cefpodoxime',
    name: '头孢泊肟酯 (头孢泊肟)',
    englishName: 'Cefpodoxime Proxetil',
    pinyin: 'tbbw tbbwz toubaobowo bn bona 博拿 班南',
    brands: ['博拿 / 班南 (第一三共原研 50mg干混悬剂/100mg片)', '国产头孢泊肟酯干混悬剂/颗粒 (50mg/袋) · 片 (100mg)'],
    category: 'cephalosporin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎链球菌(优于头孢克肟)', '产酶流感嗜血杆菌', '卡他莫拉菌', 'MSSA', '大肠埃希菌(UTI)'],
    ageRestrictions: [
      { maxAgeDays: 60, level: 'caution', message: '⚠️ <2 月龄婴儿安全性和有效性尚未确立（FDA 批准 ≥2 月龄）。' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 2,
        maxSingleMg: 200,
        maxDailyMg: 400,
        freqText: 'q12h 餐后口服 (热病/FDA 5 mg/kg q12h；国内说明书常规 3 mg/kg bid–tid)',
        route: 'PO',
        evidence: 'L2',
        note: '兼顾呼吸道(AOM/鼻窦炎/CAP)与尿路感染(UTI)的全能口服三代头孢，且**不含匹酯基团**（无肉碱缺乏低血糖风险）！'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 10,
        maxMgKg: 13.5,
        dosesPerDay: 2,
        maxSingleMg: 200,
        maxDailyMg: 400,
        freqText: 'q12h 或 tid 餐后口服 (国内说明书重症最高 4.5 mg/kg tid，每日上限 400 mg)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '博拿 / 国产头孢泊肟酯干混悬剂·颗粒 (50 mg / 袋)', origin: '原研/国产', spec: '按头孢泊肟计 50 mg / 袋', mgPerUnit: 50, unitLabel: '袋', tip: '务必随餐/餐后服用提高吸收！' },
      { name: '博拿 / 国产头孢泊肟酯片·分散片 (100 mg / 片)', origin: '原研/国产', spec: '按头孢泊肟计 100 mg / 片', mgPerUnit: 100, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 博拿/国产说明书：小儿常规每次 3 mg/kg，每日 2–3 次餐后口服；重症可增至每次 4.5 mg/kg，每日 3 次（FDA 说明书 ≥2月龄：10 mg/kg/日分 2 次 q12h，单次最大 200 mg，每日最大 400 mg）。',
      l2: '《热病》Sanford Guide：10 mg/kg/日分 q12h（上限 400 mg/日），是 AAP 推荐的急性中耳炎、鼻窦炎及尿路感染青霉素非速发过敏重要口服替代药。',
      l3: '优势对比：与头孢克肟相比，对肺炎链球菌及 MSSA 活性显著更强；与头孢卡品酯/头孢妥仑匹酯相比，**不含匹酯 (Pivoxil) 结构**，无低肉碱低血糖顾虑！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '常规 q12h' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '延长间隔至 q24h（5 mg/kg q24h）' }
    ],
    administration: '必须**随餐或餐后服用**（食物显著增加酯前药吸收）；避免与抑酸药（奥美拉唑、法莫替丁）及含铝/镁抗酸剂同服（胃内 pH 升高大幅降低吸收，至少间隔 2 小时）。',
    safety: '⚠️ ① 与头孢曲松/头孢噻肟/头孢吡肟共享 R1 侧链（对这些静脉三代头孢速发过敏者避免选用），但与阿莫西林 R1 侧链不同；② 对铜绿假单胞菌及厌氧菌无效。',
    references: ['NMPA/FDA 头孢泊肟酯说明书（博拿）', 'Sanford Guide 热病(第54版)', 'AAP 急性中耳炎与尿路感染指南']
  }
];
