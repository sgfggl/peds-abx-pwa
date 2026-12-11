export const PENICILLINS = [
  {
    id: 'amoxicillin',
    name: '阿莫西林',
    englishName: 'Amoxicillin',
    pinyin: 'amxl amoxilin axl 阿莫西林',
    brands: ['阿莫仙 / 联邦阿莫仙 (国产主流)', 'Amoxil (原研)'],
    category: 'penicillin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎链球菌(含高剂量覆盖部分PRSP)', '化脓性链球菌(GAS)', '流感嗜血杆菌(不产酶)', '粪肠球菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 50,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1500,
        freqText: 'q12h (或分3次 q8h)',
        route: 'PO',
        evidence: 'L1',
        note: '化脓性扁桃体炎(GAS)：50 mg/kg/日 qd(最大1000mg) 或 25 mg/kg bid × 10天'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 80,
        maxMgKg: 90,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h (高剂量抗PRSP)',
        route: 'PO',
        evidence: 'L2',
        note: '社区获得性肺炎(CAP)/急性中耳炎(AOM)怀疑耐药肺炎链球菌时，热病及AAP/中国指南均推荐 80–90 mg/kg/日分2次'
      }
    },
    formulations: [
      { name: '国产阿莫西林颗粒 (125 mg/袋)', origin: '国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋', tip: '温水冲服，适合婴幼儿' },
      { name: '国产阿莫西林颗粒/干混悬剂 (250 mg/袋)', origin: '国产', spec: '250 mg / 袋', mgPerUnit: 250, unitLabel: '袋' },
      { name: '阿莫西林干混悬剂 (250 mg/5mL)', origin: '原研/国产', spec: '50 mg/mL (250 mg/5mL)', mgPerMl: 50, tip: '摇匀后精确量取' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿一日按体重 20–40 mg/kg，每 8 小时一次；3 个月以下婴儿一日 30 mg/kg，每 12 小时一次。',
      l2: '《热病》Sanford Guide：常规 40–50 mg/kg/日分 2–3 次；AOM / CAP（覆盖耐药肺炎链球菌）80–90 mg/kg/日分 2 次，最大 4 g/日。',
      l3: '中国儿童 CAP 指南 / AAP：轻症 CAP 门诊首选口服阿莫西林 80–90 mg/kg/日分 2–3 次；GAS 咽炎 50 mg/kg/日 qd（上限 1000 mg）疗程 10 天。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '常规单次剂量 q12h（避免高剂量 875/1000 mg 制剂）' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '常规单次剂量 q24h' }
    ],
    administration: '口服吸收不受食物影响，可空腹或餐后服用；颗粒剂水温不宜超过 40℃。',
    safety: '⚠️ 传染性单核细胞增多症（EBV 感染）患儿使用阿莫西林极易出现全身斑丘疹（非真性过敏），扁桃体渗出伴明显淋巴结肿大/眼睑浮肿时注意先鉴别 EBV！使用前按中国规范执行青霉素皮试或核查过敏史。',
    references: ['NMPA 阿莫西林颗粒/胶囊说明书', 'Sanford Guide 热病(第54版)', '中国儿童社区获得性肺炎诊疗规范(2019/2024)']
  },
  {
    id: 'amox-clav',
    name: '阿莫西林克拉维酸钾',
    englishName: 'Amoxicillin / Clavulanate',
    pinyin: 'amxlklwsj amoxilin kelawisuan amt anmeiting 安美汀',
    brands: ['安美汀 (GSK原研 7:1)', '力百汀 / 威奇达 / 国产 7:1 & 4:1 & 2:1'],
    category: 'penicillin',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['产酶流感嗜血杆菌', '卡他莫拉菌', '肺炎链球菌', 'MSSA', '厌氧菌(咬伤/鼻窦炎)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 25,
        maxMgKg: 45,
        dosesPerDay: 2,
        maxSingleMg: 875,
        maxDailyMg: 1750,
        freqText: 'q12h (按阿莫西林计，推荐7:1)',
        route: 'PO',
        evidence: 'L1',
        note: '务必使用 7:1 配比制剂，避免克拉维酸超过 10 mg/kg/日引起腹泻；完整多配比换算请使用「算量工具 → 7:1/4:1换算」'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 80,
        maxMgKg: 90,
        dosesPerDay: 2,
        maxSingleMg: 2000,
        maxDailyMg: 4000,
        freqText: 'q12h (高剂量须用14:1或7:1+单方阿莫西林)',
        route: 'PO',
        evidence: 'L2',
        note: '高剂量方案切勿单用 4:1 或 2:1 制剂，否则克拉维酸严重超标！'
      }
    },
    formulations: [
      { name: '7:1 干混悬剂/颗粒 (安美汀/国产 228.5mg)', origin: '原研/国产', spec: '含阿莫西林 200 mg + 克拉维酸 28.5 mg / 5mL或袋', mgPerMl: 40, tip: '门诊首选！按阿莫西林 40 mg/mL 换算' },
      { name: '7:1 干混悬剂 (457 mg/5mL)', origin: '原研/国产', spec: '含阿莫西林 400 mg + 克拉维酸 57 mg / 5mL', mgPerMl: 80, tip: '大龄儿童减少服药体积' },
      { name: '4:1 干混悬剂/颗粒 (国产 156.25 mg)', origin: '国产', spec: '含阿莫西林 125 mg + 克拉维酸 31.25 mg / 袋或5mL', mgPerUnit: 125, unitLabel: '袋', tip: '⚠️ 仅适合低剂量 q8h，严禁高剂量使用' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书 (7:1)：按阿莫西林计 25–45 mg/kg/日，分 2 次 (q12h)；4:1 制剂按阿莫西林计 20–40 mg/kg/日分 3 次 (q8h)。',
      l2: '《热病》Sanford Guide：中耳炎/鼻窦炎/CAP 高剂量 90 mg/kg/日（按阿莫西林计，必须选用 14:1 制剂 ES-600，每日分 2 次），克拉维酸总量须 ≤10 mg/kg/日。',
      l3: '中华医学会儿科学分会：国内若无 14:1 制剂需行高剂量治疗时，可用 7:1 制剂提供 45 mg/kg/日 + 单方阿莫西林补充 45 mg/kg/日，兼顾疗效与胃肠耐受性。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '按阿莫西林 15 mg/kg q12h（禁高剂量缓释/875mg片）' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '按阿莫西林 15 mg/kg q24h' }
    ],
    administration: '推荐餐前即刻或随餐服用，可显著减轻克拉维酸引起的腹泻与恶心；冲调后的混悬液需 2–8℃ 冷藏并于 7 天内用完。',
    safety: '⚠️ 克拉维酸每日剂量绝对建议 ≤10 mg/kg/日，否则水样腹泻及尿布皮炎发生率剧增；肝内胆汁淤积史者禁用。',
    references: ['NMPA 阿莫西林克拉维酸钾(7:1/4:1)说明书', 'Sanford Guide 热病(第54版)', 'AAP 急性中耳炎与鼻窦炎指南']
  },
  {
    id: 'ampicillin',
    name: '氨苄西林',
    englishName: 'Ampicillin',
    pinyin: 'abxl anbianxilin',
    brands: ['国产注射用氨苄西林钠 (0.5g / 1.0g)'],
    category: 'penicillin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['B群链球菌(GBS)', '单核细胞增生李斯特菌', '粪肠球菌', '不产酶流感嗜血杆菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 200,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 8000,
        freqText: 'q6h',
        route: 'IV',
        evidence: 'L1',
        note: '普通住院 CAP/非脑膜炎感染'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 200,
        maxMgKg: 300,
        dosesPerDay: 4,
        maxSingleMg: 3000,
        maxDailyMg: 12000,
        freqText: 'q6h',
        route: 'IV',
        evidence: 'L2',
        note: '重症肺炎/心内膜炎/败血症'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 300,
        maxMgKg: 400,
        dosesPerDay: 4,
        maxSingleMg: 3000,
        maxDailyMg: 12000,
        freqText: 'q6h (化脓性脑膜炎/李斯特菌)',
        route: 'IV',
        evidence: 'L2',
        note: '儿童细菌性脑膜炎覆盖李斯特菌或 GBS 必选高剂量'
      }
    },
    nicuCalc: [
      { label: 'GA ≤34周 · PNA ≤7天', maxGa: 34, maxPna: 7, basis: 'per_dose', minMgKg: 50, maxMgKg: 100, dosesPerDay: 2, freqText: 'q12h (脑膜炎取100)', route: 'IV', evidence: 'L2', note: 'NICU 早发败血症(EOS)联合庆大霉素首选' },
      { label: 'GA ≤34周 · PNA >7天', maxGa: 34, minPna: 8, basis: 'per_dose', minMgKg: 50, maxMgKg: 100, dosesPerDay: 3, freqText: 'q8h (脑膜炎取100)', route: 'IV', evidence: 'L2' },
      { label: 'GA >34周 · PNA ≤7天', minGa: 35, maxPna: 7, basis: 'per_dose', minMgKg: 50, maxMgKg: 100, dosesPerDay: 3, freqText: 'q8h (脑膜炎取100)', route: 'IV', evidence: 'L2' },
      { label: 'GA >34周 · PNA >7天', minGa: 35, minPna: 8, basis: 'per_dose', minMgKg: 50, maxMgKg: 100, dosesPerDay: 4, freqText: 'q6h (脑膜炎取75–100)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用氨苄西林钠 (0.5 g/支)', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用氨苄西林钠 (1.0 g/支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿静脉滴注一日 100–200 mg/kg，分 2–4 次；脑膜炎可增至 200–400 mg/kg/日。',
      l2: '《热病》/ Neofax 新生儿标准：新生儿败血症 50 mg/kg/次，脑膜炎 100 mg/kg/次，按 GA (≤34w vs >34w) 与 PNA (≤7d vs >7d) 调整间隔 q12h / q8h / q6h。',
      l3: 'AAP Red Book / 中国新生儿败血症诊断及治疗专家共识：新生儿早发败血症(EOS)经典一线方案为「氨苄西林 + 庆大霉素（或头孢噻肟）」。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 q6h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q6–8h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '延长至 q8–12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '延长至 q12–16h' }
    ],
    administration: '用生理盐水 (NS) 稀释后静滴 15–30 min（避免使用葡萄糖溶液，易降解失活）；与氨基糖苷类严禁同一管路混合输注（至少间隔 1 小时）。',
    safety: '⚠️ 使用前需按规定行青霉素皮试；高剂量静推过快可诱发癫痫；EBV 感染易致药疹。',
    references: ['NMPA 注射用氨苄西林钠说明书', 'Neofax / Sanford Guide(第54版)', '中国新生儿败血症诊断及治疗专家共识(2019/2024)']
  },
  {
    id: 'ampicillin-sulbactam',
    name: '氨苄西林舒巴坦',
    englishName: 'Ampicillin / Sulbactam',
    pinyin: 'abxlsbt anbianxilin shubatan ylx youlixin 优立新',
    brands: ['优立新 (辉瑞原研 2:1)', '国产注射用氨苄西林钠舒巴坦钠 (0.75g / 1.5g)'],
    category: 'penicillin',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['产酶流感嗜血杆菌', 'MSSA', '厌氧菌', '肺炎链球菌', '部分鲍曼不动杆菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 200,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 8000,
        freqText: 'q6h (按氨苄西林组分计)',
        route: 'IV',
        evidence: 'L1',
        note: '2:1 制剂 1.5 g 含氨苄西林 1.0 g + 舒巴坦 0.5 g，请统一按氨苄西林组分核对剂量'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 200,
        maxMgKg: 300,
        dosesPerDay: 4,
        maxSingleMg: 2000,
        maxDailyMg: 8000,
        freqText: 'q6h (重症/吸入性肺炎/眶周蜂窝织炎)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    formulations: [
      { name: '优立新/国产 0.75 g/支 (含氨苄0.5g+舒巴坦0.25g)', origin: '原研/国产', spec: '按氨苄西林计 500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '优立新/国产 1.5 g/支 (含氨苄1.0g+舒巴坦0.5g)', origin: '原研/国产', spec: '按氨苄西林计 1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童按总剂量（氨苄+舒巴坦）150 mg/kg/日（即按氨苄西林 100 mg/kg/日）分 3–4 次静滴。',
      l2: '《热病》Sanford Guide：按氨苄西林组分 150–200 mg/kg/日分 q6h（重症最高 300 mg/kg/日，上限 8 g 氨苄西林/日）。',
      l3: '儿科指南：常用于儿童社区获得性重症肺炎、吸入性肺炎、深颈部/咽后壁脓肿及动物咬伤静脉初始治疗。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '常规 q6h' },
      { key: 'egfr_10_30', label: 'eGFR 15–29', level: 'caution', text: '延长至 q12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 15', level: 'caution', text: '延长至 q24h' }
    ],
    administration: 'NS 稀释静滴 15–30 min，配制后 1 小时内使用完毕。',
    safety: '⚠️ 必须核对医院医嘱是按「氨苄西林组分」还是按「复方总重」开具，避免 1.5 倍差错！需按规定做青霉素皮试。',
    references: ['NMPA 氨苄西林钠舒巴坦钠说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'piperacillin-tazobactam',
    name: '哌拉西林他唑巴坦',
    englishName: 'Piperacillin / Tazobactam',
    pinyin: 'plxltzbt pailaxilin tazuobatan tzx tezhixing 特治星 邦达',
    brands: ['特治星 (辉瑞原研 8:1)', '邦达 / 仙力素 / 国产 (4.5g & 2.25g)'],
    category: 'penicillin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['铜绿假单胞菌', 'ESBL肠杆菌(非重症)', '厌氧菌(脆弱拟杆菌)', '粪肠球菌', 'MSSA'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 240,
        maxMgKg: 300,
        dosesPerDay: 3,
        maxSingleMg: 4000,
        maxDailyMg: 12000,
        freqText: 'q8h (按哌拉西林组分计)',
        route: 'IV',
        evidence: 'L1',
        note: '特治星 4.5 g 含哌拉西林 4.0 g + 他唑巴坦 0.5 g；此处按哌拉西林组分计算'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 300,
        maxMgKg: 400,
        dosesPerDay: 4,
        maxSingleMg: 4000,
        maxDailyMg: 16000,
        freqText: 'q6h (PICU重症/铜绿/粒缺发热 FN，可延长输注3–4h)',
        route: 'IV',
        evidence: 'L2',
        note: 'PICU 脓毒症/铜绿假单胞菌感染建议延长输注 3–4 小时提高 %fT>MIC'
      }
    },
    nicuCalc: [
      { label: 'GA ≤30周 · PNA ≤28天', maxGa: 30, maxPna: 28, basis: 'per_dose', minMgKg: 80, maxMgKg: 100, dosesPerDay: 2, freqText: 'q12h (按哌拉西林计)', route: 'IV', evidence: 'L2' },
      { label: 'GA 31–36周 · PNA ≤14天', minGa: 31, maxGa: 36, maxPna: 14, basis: 'per_dose', minMgKg: 80, maxMgKg: 100, dosesPerDay: 2, freqText: 'q12h (按哌拉西林计)', route: 'IV', evidence: 'L2' },
      { label: '足月儿 / 日龄较大新生儿', minGa: 31, minPna: 15, basis: 'per_dose', minMgKg: 80, maxMgKg: 100, dosesPerDay: 3, freqText: 'q8h (按哌拉西林计)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '特治星/国产 2.25 g/支 (含哌拉西林 2 g)', origin: '原研/国产', spec: '按哌拉西林计 2000 mg / 支', mgPerUnit: 2000, unitLabel: '支' },
      { name: '特治星/国产 4.5 g/支 (含哌拉西林 4 g)', origin: '原研/国产', spec: '按哌拉西林计 4000 mg / 支', mgPerUnit: 4000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：2–12 岁腹腔感染按哌拉西林 100 mg/kg q8h（上限 4 g/次）；2–9 个月婴儿 80 mg/kg q8h。',
      l2: '《热病》Sanford Guide：常规 240–300 mg/kg/日分 q6–8h；铜绿假单胞菌/囊性纤维化/粒缺发热 300–400 mg/kg/日分 q6h（单次最大 4 g）。',
      l3: 'PICU 抗感染共识：重症或高 MIC 菌株推荐 3–4 h 延长输注；注意与万古霉素联用显著增加儿童急性肾损伤(AKI)风险，必要时改用头孢吡肟或美罗培南替代。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 40', level: 'safe', text: '常规 q6–8h' },
      { key: 'egfr_30_50', label: 'eGFR 20–39', level: 'caution', text: '减至 70% 单次剂量 q8h' },
      { key: 'egfr_10_30', label: 'eGFR < 20', level: 'caution', text: '减至 70% 单次剂量 q12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '减至 70% 单次剂量 q12h（血透后追加）' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 ≥30 min（重症推荐延长至 3–4 h）；不可用于中枢神经系统感染（脑脊液穿透率低）。',
    safety: '🚨 【PICU 经典预警】哌拉西林他唑巴坦 + 万古霉素联合应用会使儿童 AKI 发生率升高 2–3 倍！若需同时抗 MRSA 与抗铜绿，优先考虑「头孢吡肟 + 万古霉素」或「美罗培南 + 万古霉素」。',
    references: ['NMPA 特治星说明书', 'Sanford Guide 热病(第54版)', 'IDSA 粒细胞缺乏伴发热指南']
  },
  {
    id: 'mezlocillin-sulbactam',
    name: '美洛西林 / 美洛西林舒巴坦',
    englishName: 'Mezlocillin / Sulbactam',
    pinyin: 'mlxl mlxlsbt meiluoxilin shubatan 国产儿科常用',
    brands: ['国产注射用美洛西林钠 (0.5g/1g)', '国产美洛西林钠舒巴坦钠 (4:1 1.25g/2.5g)'],
    category: 'penicillin',
    isDomesticFeatured: true,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['肺炎链球菌', '流感嗜血杆菌', '大肠埃希菌', '厌氧菌', '部分铜绿假单胞菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 100,
        maxMgKg: 200,
        dosesPerDay: 2,
        maxSingleMg: 3000,
        maxDailyMg: 8000,
        freqText: 'q8–12h (按美洛西林计，推荐q8h更符合PK/PD)',
        route: 'IV',
        evidence: 'L1',
        note: '中国儿科普通病房极高频国产抗菌药；复方制剂为 4:1（如 1.25g 含美洛西林 1g + 舒巴坦 0.25g）'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 200,
        maxMgKg: 300,
        dosesPerDay: 3,
        maxSingleMg: 4000,
        maxDailyMg: 12000,
        freqText: 'q8h (按美洛西林计)',
        route: 'IV',
        evidence: 'L3'
      }
    },
    nicuCalc: [
      { label: '新生儿 PNA ≤7天', maxPna: 7, basis: 'per_dose', minMgKg: 75, maxMgKg: 75, dosesPerDay: 2, freqText: 'q12h (单方美洛西林)', route: 'IV', evidence: 'L1' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 75, maxMgKg: 75, dosesPerDay: 3, freqText: 'q8h (单方美洛西林)', route: 'IV', evidence: 'L1' }
    ],
    formulations: [
      { name: '国产美洛西林钠 0.5 g/支', origin: '国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产美洛西林舒巴坦 1.25 g/支 (4:1)', origin: '国产', spec: '按美洛西林计 1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童按体重一日 100–200 mg/kg，分 2–4 次静脉滴注；严重感染可增至 300 mg/kg/日。',
      l2: '《热病》未重点收录复方美洛西林舒巴坦（属中国本土特色复方制剂）。',
      l3: '《国家抗微生物治疗指南(第3版)》：属于时间依赖性青霉素类，建议每日分 3–4 次 (q6–8h) 给药以保证 %fT>MIC 达标，尽量避免 q12h 治疗重症。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '延长间隔至 q8–12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '延长间隔至 q12h' }
    ],
    administration: 'NS 或 5% GS 稀释静滴 30–60 min；用药前按规定执行青霉素皮试。',
    safety: '⚠️ 复方制剂舒巴坦比例偏低 (4:1)，对高产 ESBL 肠杆菌或 CRAB 活性有限，重症脓毒症不建议替代哌拉西林他唑巴坦或美罗培南。',
    references: ['NMPA 注射用美洛西林钠/美洛西林钠舒巴坦钠说明书', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'penicillin-g',
    name: '青霉素 G 钠',
    englishName: 'Penicillin G Sodium',
    pinyin: 'qms qingmeisu penicillin',
    brands: ['国产注射用青霉素钠 (80万U / 160万U)'],
    category: 'penicillin',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['化脓性链球菌(GAS，100%敏感)', 'B群链球菌(GBS)', '梅毒螺旋体', '脑膜炎奈瑟菌(敏感株)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 120,
        dosesPerDay: 4,
        maxSingleMg: 2400,
        maxDailyMg: 9600,
        freqText: 'q6h (换算：10万U ≈ 60 mg，即 10–20 万U/kg/日)',
        route: 'IV',
        evidence: 'L1',
        note: '⚠️ 青霉素常用单位为「万单位 (万U)」，160万U ≈ 960 mg (约 1 g)，10万U ≈ 60 mg'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 180,
        maxMgKg: 240,
        dosesPerDay: 4,
        maxSingleMg: 2400,
        maxDailyMg: 14400,
        freqText: 'q4–6h (即 30–40 万U/kg/日，脑膜炎/GBS)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: '新生儿 GBS 败血症 PNA ≤7天', maxPna: 7, basis: 'per_dose', minMgKg: 30, maxMgKg: 60, dosesPerDay: 2, freqText: 'q12h (5万U/kg/次；脑膜炎 15万U/kg q8h)', route: 'IV', evidence: 'L2', note: '先天性梅毒：5万U/kg q12h(≤7天) → q8h(>7天) × 10天' },
      { label: '新生儿 PNA >7天', minPna: 8, basis: 'per_dose', minMgKg: 30, maxMgKg: 60, dosesPerDay: 3, freqText: 'q8h (5万U/kg/次；脑膜炎 12.5万U/kg q6h)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产注射用青霉素钠 80 万U/支', origin: '国产', spec: '80 万U (≈ 480 mg) / 支', mgPerUnit: 480, unitLabel: '支(80万U)' },
      { name: '国产注射用青霉素钠 160 万U/支', origin: '国产', spec: '160 万U (≈ 960 mg) / 支', mgPerUnit: 960, unitLabel: '支(160万U)' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿一日 5–20 万U/kg，分 2–4 次静滴；重症/脑膜炎 20–40 万U/kg/日，分 4–6 次。',
      l2: '《热病》/ AAP Red Book：先天性梅毒首选水剂青霉素 G 5 万U/kg/次 IV（PNA ≤7天 q12h，>7天 q8h，疗程 10 天）；GBS 脑膜炎 45–50 万U/kg/日分 4–6 次。',
      l3: '中国规范：A群链球菌（化脓性扁桃体炎/猩红热）对青霉素至今未见耐药株，为最窄谱首选药。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–49', level: 'caution', text: '75% 常规剂量' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '20%–50% 常规剂量（高剂量易诱发脑病/癫痫）' }
    ],
    administration: '现配现用（水溶液室温极易水解产生致敏聚合物），静滴 15–30 min；用药前严格执行青霉素皮试。',
    safety: '⚠️ 必须皮试！大剂量使用注意钠负荷（青霉素钠）或高钾风险（青霉素钾严禁静推）。',
    references: ['NMPA 注射用青霉素钠说明书', 'AAP Red Book (2024)', 'Sanford Guide 热病(第54版)']
  }
];
