export const CARBAPENEMS_AND_OTHER = [
  {
    id: 'meropenem',
    name: '美罗培南',
    englishName: 'Meropenem',
    pinyin: 'mlpn meiluopeinan mp meiping 美平 倍能',
    brands: ['美平 (住友原研 0.5g)', '倍能 / 海正美特 (国产 0.5g/1.0g)'],
    category: 'carbapenem',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['ESBL肠杆菌(重症一线)', '铜绿假单胞菌', '细菌性脑膜炎', '厌氧菌', 'PICU/NICU重症'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 60,
        dosesPerDay: 3,
        maxSingleMg: 1000,
        maxDailyMg: 3000,
        freqText: 'q8h (20 mg/kg q8h)',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 120,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (PICU 脓毒性休克/铜绿可 20–40 mg/kg q8h，延长输注3h)',
        route: 'IV',
        evidence: 'L2'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 120,
        maxMgKg: 120,
        dosesPerDay: 3,
        maxSingleMg: 2000,
        maxDailyMg: 6000,
        freqText: 'q8h (40 mg/kg q8h，化脓性脑膜炎标准剂量)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    nicuCalc: [
      { label: 'GA <32周 · PNA <14天', maxGa: 31, maxPna: 13, basis: 'per_dose', minMgKg: 20, maxMgKg: 20, dosesPerDay: 2, freqText: 'q12h (脑膜炎 40 mg/kg q12h)', route: 'IV', evidence: 'L2', note: 'NICU 产 ESBL 肠杆菌或难治性化脓性脑膜炎核心药物' },
      { label: 'GA <32周 · PNA ≥14天', maxGa: 31, minPna: 14, basis: 'per_dose', minMgKg: 20, maxMgKg: 20, dosesPerDay: 3, freqText: 'q8h (脑膜炎 40 mg/kg q8h)', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥32周 · PNA <14天', minGa: 32, maxPna: 13, basis: 'per_dose', minMgKg: 20, maxMgKg: 20, dosesPerDay: 3, freqText: 'q8h (脑膜炎 40 mg/kg q8h)', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥32周 · PNA ≥14天', minGa: 32, minPna: 14, basis: 'per_dose', minMgKg: 30, maxMgKg: 30, dosesPerDay: 3, freqText: 'q8h (脑膜炎 40 mg/kg q8h)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '美平 / 国产注射用美罗培南 (0.5 g/支)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' },
      { name: '国产注射用美罗培南 (1.0 g/支)', origin: '国产', spec: '1000 mg / 支', mgPerUnit: 1000, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥3月龄）：常规 10–20 mg/kg q8h（最大 1 g/次）；细菌性脑膜炎 40 mg/kg q8h（最大 2 g/次）。',
      l2: '《热病》/ FDA 新生儿说明书：FDA 已批准美罗培南用于 <3 月龄婴儿复杂腹腔感染，按 GA (<32w vs ≥32w) 与 PNA (<14d vs ≥14d) 精准分档 20–30 mg/kg q8–12h（脑膜炎 40 mg/kg）。',
      l3: 'PICU 脓毒症指南：重症/高 MIC 菌株推荐 NS 稀释后延长输注 3 小时以提高 %fT>MIC 达标率。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 20–40 mg/kg q8h' },
      { key: 'egfr_30_50', label: 'eGFR 26–49', level: 'caution', text: '原单次剂量 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–25', level: 'caution', text: '半量 q12h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '半量 q24h' }
    ],
    administration: '务必用生理盐水 (NS) 稀释（在葡萄糖液中室温降解快，延长输注 3h 时严禁用 GS）。',
    safety: '🚨 绝对避免与【丙戊酸钠】合用！美罗培南可使儿童丙戊酸血药浓度骤降 60%–90%，极易诱发癫痫持续状态！',
    references: ['NMPA 美平说明书', 'FDA Merrem 儿科/新生儿说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'imipenem-cilastatin',
    name: '亚胺培南西司他丁',
    englishName: 'Imipenem / Cilastatin',
    pinyin: 'yapn yananpeinan tn taineng 泰能',
    brands: ['泰能 (默沙东原研 0.5g)', '齐佩 / 瑞斯林 (国产 0.5g)'],
    category: 'carbapenem',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['ESBL肠杆菌', '铜绿假单胞菌', '粪肠球菌(有活性)', '厌氧菌'],
    ageRestrictions: [
      { maxAgeDays: 90, level: 'caution', message: '⚠️ <3 月龄婴儿或体重 <30 kg 合并肾功能不全者慎用，癫痫发作风险高于美罗培南。' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 60,
        dosesPerDay: 4,
        maxSingleMg: 500,
        maxDailyMg: 2000,
        freqText: 'q6h (15 mg/kg q6h)',
        route: 'IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 100,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6h (重症最高 25 mg/kg q6h，严禁用于脑膜炎)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    formulations: [
      { name: '泰能 / 国产 (0.5 g/支，含亚胺培南 500 mg)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：≥3 月龄儿童 15–25 mg/kg q6h（每日上限 2–4 g）；严禁用于中枢神经系统感染！',
      l2: '《热病》Sanford Guide：儿童重症或 CNS 感染均优先选择【美罗培南】，因亚胺培南诱发惊厥/癫痫风险最高。',
      l3: '中国指南：仅在明确无 CNS 感染且需兼顾粪肠球菌等特定场景下选用。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规 15–25 mg/kg q6h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '减量至 50%–75% 并延长间隔至 q8h' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'danger', text: '儿童肾损时西司他丁蓄积易致惊厥，强烈建议换用美罗培南！' }
    ],
    administration: 'NS 稀释静滴 30–60 min（滴速过快易致患儿恶心呕吐）。',
    safety: '🚨 ① 严禁用于化脓性脑膜炎或有癫痫病史的儿童；② 严禁与丙戊酸钠合用。',
    references: ['NMPA 泰能说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'gentamicin',
    name: '庆大霉素',
    englishName: 'Gentamicin',
    pinyin: 'qdms qingdameisu',
    brands: ['国产硫酸庆大霉素注射液 (4万U=40mg / 8万U=80mg)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['NICU 早发败血症(联合氨苄西林一线)', '大肠埃希菌/克雷伯菌', '铜绿假单胞菌(联合)', '心内膜炎协同'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 5,
        maxMgKg: 7.5,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 500,
        freqText: 'q24h (每日1次大剂量延长间隔法，谷浓度 <1 μg/mL)',
        route: 'IV',
        evidence: 'L2',
        note: '国内规格常标为「万U」，换算：1万U = 10 mg（即 8万U = 80 mg）'
      }
    },
    nicuCalc: [
      { label: 'GA ≤29周 · PNA 0–7天', maxGa: 29, maxPna: 7, basis: 'per_dose', minMgKg: 5, maxMgKg: 5, dosesPerDay: 0.5, freqText: 'q48h (5 mg/kg 每48小时一次！)', route: 'IV', evidence: 'L2', note: '⚠️ 早产儿肾清除极慢，必须延长至 q48h 并监测谷浓度！' },
      { label: 'GA ≤29周 · PNA ≥8天', maxGa: 29, minPna: 8, basis: 'per_dose', minMgKg: 4, maxMgKg: 4, dosesPerDay: 0.67, freqText: 'q36h (4 mg/kg 每36小时一次)', route: 'IV', evidence: 'L2' },
      { label: 'GA 30–34周 · PNA 0–7天', minGa: 30, maxGa: 34, maxPna: 7, basis: 'per_dose', minMgKg: 4.5, maxMgKg: 4.5, dosesPerDay: 0.67, freqText: 'q36h (4.5 mg/kg 每36小时一次)', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥35周 · 常规足月儿', minGa: 35, basis: 'per_dose', minMgKg: 4, maxMgKg: 4, dosesPerDay: 1, freqText: 'q24h (4 mg/kg 每24小时一次)', route: 'IV', evidence: 'L2', note: 'NICU 早发败血症(EOS)「氨苄西林 + 庆大霉素」黄金标准' }
    ],
    formulations: [
      { name: '国产庆大霉素注射液 (4万U / 1mL)', origin: '国产', spec: '40 mg / 1 mL (40 mg/mL)', mgPerMl: 40, tip: '1万U = 10 mg，务必精确换算！' },
      { name: '国产庆大霉素注射液 (8万U / 2mL)', origin: '国产', spec: '80 mg / 2 mL (40 mg/mL)', mgPerMl: 40 }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿 3–5 mg/kg/日分 2–3 次；国内因耳毒性顾虑临床多限于重症或有 TDM 条件时使用。',
      l2: '《热病》/ Neofax / AAP：全球 NICU 早发败血症(EOS)一线与氨苄西林联用，采用**大剂量延长间隔法**（GA ≤29w q48h；30–34w q36h；≥35w 4 mg/kg q24h），大幅降低耳肾毒性且杀菌更强！',
      l3: '中国新生儿败血症共识：疗程 >48–72 小时务必监测血药谷浓度（目标 <1–2 μg/mL）；线粒体 12S rRNA (A1555G) 突变者一针即可致聋，有家族史禁用！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '5–7.5 mg/kg q24h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q36h 并严格行 TDM' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'danger', text: '延长至 q48h 或尽量换用非肾毒性药；必须根据 TDM 谷浓度决定下一次给药' }
    ],
    administration: '静滴 30 min；严禁与青霉素/头孢在同一管路混合（会化学灭活庆大霉素）。',
    safety: '🚨 【耳毒性与肾毒性红线】中国人群线粒体 A1555G 突变携带率约 0.2%，使用前务必询问母系家族氨基糖苷致聋史！避免与万古霉素、呋塞米联用。',
    references: ['Neofax / Sanford Guide(第54版)', 'AAP 新生儿早发败血症指南', 'NMPA 硫酸庆大霉素注射液说明书']
  },
  {
    id: 'amikacin',
    name: '阿米卡星',
    englishName: 'Amikacin',
    pinyin: 'amkx amikaxing dlk 丁胺卡那',
    brands: ['国产硫酸阿米卡星注射液 (0.2g/2mL)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['耐药铜绿假单胞菌', '产ESBL/CRE肠杆菌(联合)', '非结核分枝杆菌'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 15,
        maxMgKg: 20,
        dosesPerDay: 1,
        maxSingleMg: 1500,
        maxDailyMg: 1500,
        freqText: 'q24h (每日1次大剂量延长间隔法)',
        route: 'IV',
        evidence: 'L2',
        note: '国内儿童说明书因耳毒性限用于危重耐药 G- 菌且无替代药时'
      }
    },
    nicuCalc: [
      { label: 'GA ≤29周 · PNA 0–7天', maxGa: 29, maxPna: 7, basis: 'per_dose', minMgKg: 14, maxMgKg: 18, dosesPerDay: 0.5, freqText: 'q48h', route: 'IV', evidence: 'L2' },
      { label: 'GA 30–34周 · PNA 0–7天', minGa: 30, maxGa: 34, maxPna: 7, basis: 'per_dose', minMgKg: 15, maxMgKg: 18, dosesPerDay: 0.67, freqText: 'q36h', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥35周 · 足月儿', minGa: 35, basis: 'per_dose', minMgKg: 15, maxMgKg: 15, dosesPerDay: 1, freqText: 'q24h', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产硫酸阿米卡星注射液 (0.2 g / 2 mL)', origin: '国产', spec: '200 mg / 2 mL (100 mg/mL)', mgPerMl: 100 }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿首剂 10 mg/kg，继以 7.5 mg/kg q12h（最大 1.5 g/日）；新生儿慎用。',
      l2: '《热病》/ Neofax：儿童推荐 15–20 mg/kg q24h（每日单次给药，谷浓度目标 <5 μg/mL），新生儿按 GA/PNA 分档 q24–48h。',
      l3: '中国耐药 G- 菌共识：用于耐碳青霉烯或多重耐药 G- 菌重症联合方案，疗程尽量短于 7–10 天并监测听力与肌酐。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '15–20 mg/kg q24h' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '延长至 q36h + TDM' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'danger', text: '延长至 q48h 以上，必须依据 TDM 谷浓度给药' }
    ],
    administration: '静滴 30–60 min；避免与 β-内酰胺同管输注。',
    safety: '🚨 不可逆耳毒性（尤其母系线粒体突变）与肾毒性，避免用于单纯门诊轻症。',
    references: ['NMPA 阿米卡星说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'doxycycline',
    name: '多西环素',
    englishName: 'Doxycycline',
    pinyin: 'dxhs duoxihuansu qlms 强力霉素 耐药支原体 MRMP',
    brands: ['国产盐酸多西环素片/肠溶胶囊 (100mg / 50mg)', '永喜 (国产 100mg)', 'Vibramycin (原研)'],
    category: 'other_abx',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['耐药肺炎支原体(MRMP一线首选!)', '肺炎衣原体', '立克次体/恙虫病', 'CA-MRSA皮肤感染'],
    ageRestrictions: [
      { maxAgeYears: 8, level: 'caution', message: '⚠️ 【<8岁超说明书知情同意提示】NMPA 说明书限 ≥8岁；但中国《儿童肺炎支原体肺炎诊疗指南(2023/2025)》及 AAP Red Book 明确指出：多西环素短期应用（≤21天）不引起明显牙齿黄染，对耐药肺炎支原体(MRMP)疗效确切，需向家长充分告知并签署知情同意！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 4,
        maxMgKg: 4,
        dosesPerDay: 2,
        maxSingleMg: 100,
        maxDailyMg: 200,
        freqText: 'q12h (2 mg/kg q12h，疗程通常 10 天)',
        route: 'PO',
        evidence: 'L3',
        note: '中国儿童耐药肺炎支原体(MRMP)首选替代药！体重 >45 kg 按成人 100 mg q12h'
      }
    },
    formulations: [
      { name: '国产盐酸多西环素片 (100 mg/片，可分半)', origin: '国产', spec: '100 mg / 片', mgPerUnit: 100, unitLabel: '片', tip: '⚠️ 必须足量温水吞服，服药后保持直立 ≥30 min 防食管溃疡！' },
      { name: '国产多西环素分散片/胶囊 (50 mg)', origin: '国产', spec: '50 mg / 片', mgPerUnit: 50, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：8 岁以上儿童首日 4.4 mg/kg 分 2 次，以后 2.2–4.4 mg/kg/日（最大 200 mg/日）；8 岁以下儿童禁用。',
      l2: '《热病》/ AAP Red Book：所有年龄儿童（含 <8 岁）使用多西环素短期（≤21 天）均未观察到四环素牙或釉质发育不全，推荐 2.2 mg/kg q12h（最大 100 mg q12h）。',
      l3: '中国国家卫健委《儿童肺炎支原体肺炎诊疗指南(2023)》：明确推荐新型四环素类（多西环素 2 mg/kg q12h × 10天）作为**大环内酯耐药支原体(MRMP)**的首选替代药物（≥8岁常规用，<8岁充分评估获益风险并知情同意后超说明书使用）。'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经肠道/胆汁排泄，肾功能不全无需调整！' }
    ],
    administration: '随餐或餐后以**大量温水（≥100–200 mL）**送服，服后 30 分钟内**切勿平躺**（防药物滞留灼伤食管致食管溃疡）；避免与牛奶、钙剂、铁剂、铝镁抗酸药同服（间隔 ≥2 小时）。',
    safety: '⚠️ ① 明显光敏反应：服药期间严格防晒；② 防食管刺激：睡前切忌干吞；③ 详细 MRMP 分层决策请查看「算量工具 → 耐药支原体」。',
    references: ['中国儿童肺炎支原体肺炎诊疗指南(2023)', 'AAP Red Book (2024)', 'NMPA 盐酸多西环素片说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'minocycline',
    name: '米诺环素',
    englishName: 'Minocycline',
    pinyin: 'mnhs minuo huansu mls 美满霉素',
    brands: ['美满 (惠氏/原研 50mg/100mg)', '国产盐酸米诺环素胶囊 (50mg)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['耐药肺炎支原体(MRMP)', 'CA-MRSA', '嗜麦芽窄食单胞菌', '鲍曼不动杆菌'],
    ageRestrictions: [
      { maxAgeYears: 8, level: 'danger', message: '🚨 <8岁慎用警示：米诺环素致牙齿着色风险高于多西环素，且前庭头晕副作用更常见，<8 岁 MRMP 优先选【多西环素】！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 4,
        maxMgKg: 4,
        dosesPerDay: 2,
        maxSingleMg: 100,
        maxDailyMg: 200,
        freqText: 'q12h (首剂 4 mg/kg 负荷，随后 2 mg/kg q12h)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '美满 / 国产米诺环素胶囊 (50 mg/粒)', origin: '原研/国产', spec: '50 mg / 粒', mgPerUnit: 50, unitLabel: '粒' },
      { name: '美满 / 国产米诺环素胶囊 (100 mg/粒)', origin: '原研/国产', spec: '100 mg / 粒', mgPerUnit: 100, unitLabel: '粒' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥8岁）：首次 4 mg/kg，以后每 12 小时 2 mg/kg（最大 200 mg/日）。',
      l2: '《热病》Sanford Guide：2 mg/kg q12h（最大 100 mg q12h）。',
      l3: '中国儿童 MPP 指南：可用于 ≥8 岁耐药支原体肺炎，但临床综合安全性与耐受性通常首选多西环素。'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '通常无需调整（重度肾损监测蓄积）' }
    ],
    administration: '大量水送服，服后 30 min 不平卧；避免与钙铁剂同服。',
    safety: '⚠️ 较常见前庭毒性（眩晕、共济失调、恶心），青少年女孩尤易发生；长期使用可致皮肤/牙龈色素沉着。',
    references: ['NMPA 美满说明书', '中国儿童肺炎支原体肺炎诊疗指南(2023)']
  },
  {
    id: 'levofloxacin',
    name: '左氧氟沙星',
    englishName: 'Levofloxacin',
    pinyin: 'zyfsx zuoyangfushaxing klbt 可乐必妥 喹诺酮',
    brands: ['可乐必妥 (第一三共原研 0.5g)', '国产左氧氟沙星片/注射液 (0.2g/0.5g)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO/IV',
    spectrum: ['耐药肺炎支原体(MRMP替代)', '铜绿假单胞菌', '耐药肺炎链球菌', '嗜麦芽窄食单胞菌', '非典型病原体'],
    ageRestrictions: [
      { maxAgeYears: 18, level: 'caution', message: '⚠️ 【<18岁超说明书知情同意提示】NMPA 说明书限 ≥18 岁成人（动物实验示幼年关节软骨损伤）；仅限耐药支原体(MRMP)对多西环素禁忌/无效、或多重耐药菌无其他安全替代药时，由医师充分评估并签署知情同意后使用！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 10,
        maxMgKg: 20,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 750,
        freqText: '年龄分档：6月–<5岁 8–10 mg/kg q12h；≥5岁 8–10 mg/kg qd (上限 500–750 mg/日)',
        route: 'PO/IV',
        evidence: 'L3',
        note: '⚠️ 5岁以下清除快需 q12h (总量 16–20 mg/kg/日)；5岁及以上每日1次 q24h (8–10 mg/kg/日)！'
      }
    },
    formulations: [
      { name: '可乐必妥 / 国产片剂 (500 mg/片)', origin: '原研/国产', spec: '500 mg / 片', mgPerUnit: 500, unitLabel: '片' },
      { name: '国产左氧氟沙星片 (100 mg/片)', origin: '国产', spec: '100 mg / 片', mgPerUnit: 100, unitLabel: '片', tip: '小规格便于儿童按体重精准折算' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：18 岁以下儿童及青少年禁用（因幼龄动物承重关节软骨损伤风险）。',
      l2: '《热病》/ AAP：儿童确需使用（如耐药肺链/吸入性炭疽/耐药支原体）时：6 月–<5 岁 8–10 mg/kg q12h；≥5 岁 8–10 mg/kg q24h（上限 750 mg/日）。',
      l3: '中国儿童 MPP 指南(2023)：作为耐药肺炎支原体二线替代方案（对四环素不耐受或重症），疗程 7–14 天，需知情同意并监测关节疼痛/肿胀。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '常规剂量' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '10 mg/kg q24h' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '10 mg/kg q48h' }
    ],
    administration: '口服生物利用度近 100%；避免与含钙/铁/锌/铝镁制剂同服（间隔 ≥2h）；静脉滴注时间 ≥60 min。',
    safety: '⚠️ 密切观察有无关节痛、跛行、跟腱压痛（极少数发生且停药多可逆）；注意 QTc 延长与光敏反应。',
    references: ['中国儿童肺炎支原体肺炎诊疗指南(2023)', 'AAP 氟喹诺酮类在儿童中的临床应用报告', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'tmp-smx',
    name: '复方磺胺甲噁唑 (TMP-SMX)',
    englishName: 'Trimethoprim / Sulfamethoxazole',
    pinyin: 'ffhamjxz fufanghuang' + 'an tmp smx bzt 百炎净 复方新诺明',
    brands: ['国产复方磺胺甲噁唑片 (含TMP 80mg + SMX 400mg)', '国产儿童小规格片 (TMP 20mg + SMX 100mg)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺孢子菌肺炎(PJP一线)', '百日咳(大环内酯替代)', 'CA-MRSA皮肤感染', '嗜麦芽窄食单胞菌', 'UTI'],
    ageRestrictions: [
      { maxAgeDays: 60, level: 'danger', message: '🚨 <2 月龄婴儿禁用！磺胺类置换白蛋白结合胆红素，极易诱发新生儿核黄疸（胆红素脑病）！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 8,
        maxMgKg: 10,
        dosesPerDay: 2,
        maxSingleMg: 160,
        maxDailyMg: 320,
        freqText: 'q12h (全部按 TMP 组分计算！)',
        route: 'PO',
        evidence: 'L1',
        note: '普通 UTI / 百日咳 / CA-MRSA 皮肤感染：按 TMP 8–10 mg/kg/日分 2 次'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 15,
        maxMgKg: 20,
        dosesPerDay: 4,
        maxSingleMg: 320,
        maxDailyMg: 1280,
        freqText: 'q6–8h (PJP 肺孢子菌肺炎 / 嗜麦芽重症，按 TMP 计)',
        route: 'PO/IV',
        evidence: 'L2'
      }
    },
    formulations: [
      { name: '国产成人规格片 (含 TMP 80 mg / SMX 400 mg)', origin: '国产', spec: '按 TMP 计 80 mg / 片', mgPerUnit: 80, unitLabel: '片' },
      { name: '国产儿童规格片 (含 TMP 20 mg / SMX 100 mg)', origin: '国产', spec: '按 TMP 计 20 mg / 片', mgPerUnit: 20, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥2月龄）：常规感染按 TMP 8 mg/kg/日（SMX 40 mg/kg/日）分 2 次口服；2 个月以下禁用。',
      l2: '《热病》Sanford Guide：常规 UTI/百日咳/MRSA 8–12 mg/kg/日(TMP)分 q12h；肺孢子菌肺炎(PJP) 15–20 mg/kg/日(TMP)分 q6–8h × 21天。',
      l3: '中国百日咳诊疗方案(2024)：≥2 月龄儿童若大环内酯耐药百日咳鲍特菌，首选复方磺胺甲噁唑（TMP 8 mg/kg/日分 2 次 × 14天）！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '常规剂量' },
      { key: 'egfr_10_30', label: 'eGFR 15–29', level: 'caution', text: '减量 50%' },
      { key: 'egfr_lt_10', label: 'eGFR < 15', level: 'danger', text: '避免使用（若 PJP 必需则在血透支持下减量）' }
    ],
    administration: '多饮水防止磺胺结晶尿；所有剂量均统一按 **TMP (甲氧苄啶)** 组分换算！',
    safety: '🚨 ① <2月龄禁用；② **G6PD 缺乏症（蚕豆病）患儿禁用**（诱发急性溶血！中国南方地区务必先问蚕豆病史）；③ 警惕 SJS/TEN 重症药疹与高钾血症。',
    references: ['NMPA 复方磺胺甲噁唑片说明书', '国家卫健委百日咳诊疗方案(2024)', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'metronidazole',
    name: '甲硝唑',
    englishName: 'Metronidazole',
    pinyin: 'jxz jiaxiaozuo mld 灭滴灵',
    brands: ['国产甲硝唑氯化钠注射液 (0.5g/100mL)', '国产甲硝唑片 (0.2g)'],
    category: 'other_abx',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV/PO',
    spectrum: ['厌氧菌(脆弱拟杆菌一线)', '腹腔感染/阑尾炎(联合头孢)', '艰难梭菌(轻症)', '阿米巴/贾第虫'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 30,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 1500,
        freqText: 'q8h (10 mg/kg q8h；腹腔感染/厌氧菌)',
        route: 'IV/PO',
        evidence: 'L2',
        note: '艰难梭菌肠炎：30 mg/kg/日分 3–4 次口服 × 10天（重症首选口服万古霉素）'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 40,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 2000,
        freqText: 'q8h (脑脓肿覆盖厌氧菌，CSF 穿透率极佳)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'GA <34周 (首剂负荷 15 mg/kg)', maxGa: 33, basis: 'per_dose', minMgKg: 7.5, maxMgKg: 7.5, dosesPerDay: 1, freqText: 'q24h (负荷15 mg/kg后 7.5 mg/kg q24h，NEC 坏死性小肠结肠炎)', route: 'IV', evidence: 'L2' },
      { label: 'GA 34–40周 (首剂负荷 15 mg/kg)', minGa: 34, basis: 'per_dose', minMgKg: 7.5, maxMgKg: 7.5, dosesPerDay: 2, freqText: 'q12h (负荷15 mg/kg后 7.5 mg/kg q12h)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产甲硝唑氯化钠注射液 (0.5 g / 100 mL)', origin: '国产', spec: '5 mg / mL', mgPerMl: 5 },
      { name: '国产甲硝唑片 (200 mg / 片)', origin: '国产', spec: '200 mg / 片', mgPerUnit: 200, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿厌氧菌感染 20–30 mg/kg/日分 3 次静滴或口服。',
      l2: '《热病》/ Neofax：儿童厌氧菌/阑尾穿孔 30 mg/kg/日分 q8h；NICU 新生儿坏死性小肠结肠炎(NEC)首剂负荷 15 mg/kg，维持 7.5 mg/kg q12–24h。',
      l3: '儿外科指南：急性穿孔性阑尾炎经典联合方案为「头孢曲松 + 甲硝唑」或「头孢吡肟 + 甲硝唑」。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 10', level: 'safe', text: '主要经肝代谢，无需调整' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '重度肝损时减量 50%，终末期肾病可减量 50%' }
    ],
    administration: '静滴 30–60 min；口服吸收率 >90%，胃肠功能恢复即可早期口服序贯。',
    safety: '⚠️ 金属味、恶心、尿液呈深褐色（无害）；长疗程（>4周）注意可逆性周围神经病变或小脑共济失调。',
    references: ['NMPA 甲硝唑说明书', 'Neofax / Sanford Guide(第54版)']
  },
  {
    id: 'faropenem',
    name: '法罗培南',
    englishName: 'Faropenem',
    pinyin: 'flpn faluopeinan jd jundi 君迪 青霉烯',
    brands: ['君迪 (日本玛路弘原研 颗粒/片)', '国产法罗培南钠颗粒 (50mg/100mg) / 片 (150mg)'],
    category: 'carbapenem',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['产ESBL肠杆菌(门诊口服UTI利器!)', '耐药肺炎链球菌(PRSP)', '产酶流感嗜血杆菌', 'MSSA', '厌氧菌'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 5,
        maxMgKg: 5,
        dosesPerDay: 3,
        maxSingleMg: 200,
        maxDailyMg: 600,
        freqText: 'tid (常规 5 mg/kg tid = 15 mg/kg/日)',
        route: 'PO',
        evidence: 'L1',
        note: '中国唯一常用的儿童口服青霉烯类！对 ESBL 肠杆菌高度稳定，门诊产 ESBL 尿路感染及耐药肺链中耳炎/鼻窦炎重要口服药'
      },
      severe: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 3,
        maxSingleMg: 300,
        maxDailyMg: 900,
        freqText: 'tid (重症/耐药肺链/产ESBL肾盂肾炎序贯 10 mg/kg tid，单次上限 300 mg)',
        route: 'PO',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '国产法罗培南钠颗粒 (50 mg / 袋)', origin: '国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋', tip: '遇水易分解，建议即冲即服，切勿提前久泡' },
      { name: '君迪 / 国产颗粒 (100 mg / 袋)', origin: '原研/国产', spec: '100 mg / 袋', mgPerUnit: 100, unitLabel: '袋' },
      { name: '国产法罗培南钠片 (150 mg / 片)', origin: '国产', spec: '150 mg / 片', mgPerUnit: 150, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA/日本 PMDA 说明书：小儿常规每次 5 mg/kg，每日 3 次口服（15 mg/kg/日）；重症或疗效欠佳可增至每次 10 mg/kg tid（单次上限 300 mg，每日最大 900 mg）。',
      l2: '《热病》未重点收录（欧美未上市，中日儿科临床高频用于口服降阶梯治疗产 ESBL 尿路感染及顽固中耳炎）。',
      l3: '抗菌管理 (AMS) 提醒：属于广谱口服青霉烯类，**切勿作为普通感冒或轻症初治一线滥用**，建议留作产 ESBL 肠杆菌口服序贯或常规阿莫西林/头孢治疗失败后的二线方案！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '常规 tid' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '延长间隔至 q12h 或减量' }
    ],
    administration: '空腹或餐后均可（颗粒遇水久置不稳定，温水冲开后立即服下）；腹泻发生率较高（尤见于低龄婴幼儿）。',
    safety: '⚠️ ① **对铜绿假单胞菌及 MRSA 无效**；② 常见不良反应为**腹泻/稀便**（尤其 <3岁幼儿及 10 mg/kg 高剂量时）；③ 不降低丙戊酸钠浓度（不同于美罗培南/厄他培南，但仍建议监测）。',
    references: ['NMPA/PMDA 法罗培南钠颗粒说明书（君迪）', '日本儿童尿路感染/中耳炎指南']
  }
];
