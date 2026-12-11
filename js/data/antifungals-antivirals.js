export const ANTIFUNGALS_AND_ANTIVIRALS = [
  // ==================== 抗真菌药 (5种) ====================
  {
    id: 'fluconazole',
    name: '氟康唑',
    englishName: 'Fluconazole',
    pinyin: 'fkz fukangzuo dfk dafukang 大扶康 念珠菌',
    brands: ['大扶康 (辉瑞原研 50mg/150mg/注射液)', '国产氟康唑片/氯化钠注射液'],
    category: 'antifungal',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV/PO',
    spectrum: ['白念珠菌(一线首选)', '热带/近平滑念珠菌', '隐球菌巩固期', 'NICU 极低出生体重儿念珠菌预防'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 6,
        maxMgKg: 6,
        dosesPerDay: 1,
        maxSingleMg: 400,
        maxDailyMg: 400,
        freqText: 'qd (黏膜/鹅口疮/食管念珠菌：首日 6 mg/kg → 3–6 mg/kg qd)',
        route: 'PO/IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 12,
        maxMgKg: 12,
        dosesPerDay: 1,
        maxSingleMg: 800,
        maxDailyMg: 800,
        freqText: 'qd (侵袭性念珠菌病/念珠菌血症：12 mg/kg qd，上限 800 mg/日)',
        route: 'IV/PO',
        evidence: 'L2',
        note: '儿童清除率快于成人，侵袭性念珠菌必须足量 12 mg/kg/日！对克柔念珠菌天然耐药'
      }
    },
    nicuCalc: [
      { label: 'NICU 念珠菌治疗 (首剂负荷 25 mg/kg)', minGa: 24, basis: 'per_dose', minMgKg: 12, maxMgKg: 12, dosesPerDay: 1, freqText: '首剂负荷 25 mg/kg → 维持 12 mg/kg q24h (GA ≤29周 PNA ≤14天可 q48h)', route: 'IV', evidence: 'L2', note: 'VLBW (<1000g) 念珠菌预防：3–6 mg/kg 每周2次' }
    ],
    formulations: [
      { name: '大扶康 / 国产注射液 (200 mg / 100 mL)', origin: '原研/国产', spec: '2 mg / mL', mgPerMl: 2 },
      { name: '大扶康 / 国产胶囊/片 (50 mg / 粒)', origin: '原研/国产', spec: '50 mg / 粒', mgPerUnit: 50, unitLabel: '粒' }
    ],
    evidenceDosing: {
      l1: 'NMPA 大扶康说明书：儿童黏膜念珠菌 3–6 mg/kg qd；系统性念珠菌/隐球菌 6–12 mg/kg qd（上限 400–800 mg）。',
      l2: '《热病》/ IDSA 念珠菌指南：儿童侵袭性念珠菌 12 mg/kg qd；NICU 治疗推荐首剂负荷 25 mg/kg，继以 12 mg/kg q24h（脑脊液穿透率高达 70%–80%）。',
      l3: '中国 NICU 侵袭性真菌感染专家共识：极低出生体重儿 (<1000g) 在高发 NICU 可予氟康唑 3–6 mg/kg 每周 2 次预防。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '100% 剂量' },
      { key: 'egfr_10_30', label: 'eGFR < 50', level: 'caution', text: '首剂负荷全量，维持量减半 (50%)' }
    ],
    administration: '口服生物利用度 >90%，与静脉等效；脑脊液及尿液浓度极高。',
    safety: '⚠️ 对【克柔念珠菌】天然耐药，对【光滑念珠菌】高度剂量依赖/耐药，PICU 危重念珠菌血症初始首选棘白菌素类！监测肝酶与 QTc。',
    references: ['NMPA 大扶康说明书', 'IDSA 念珠菌病临床实践指南', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'voriconazole',
    name: '伏立康唑',
    englishName: 'Voriconazole',
    pinyin: 'flkz fulikangzuo wf weifan 威凡 曲霉',
    brands: ['威凡 (辉瑞原研 200mg)', '国产注射用伏立康唑 / 片 (50mg/200mg)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV/PO',
    spectrum: ['侵袭性曲霉菌(一线首选!)', '氟康唑耐药念珠菌', '镰刀菌/赛多孢子菌'],
    ageRestrictions: [
      { maxAgeYears: 2, level: 'caution', message: '⚠️ <2 岁婴幼儿药代动力学变异极大且未获说明书常规批准，若确需使用必须严密行 TDM 监测！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 8,
        maxMgKg: 9,
        dosesPerDay: 2,
        maxSingleMg: 350,
        maxDailyMg: 700,
        freqText: '2–<12岁：负荷 9 mg/kg q12h × 2剂 → 维持 8 mg/kg q12h (口服 9 mg/kg q12h，上限 350 mg/次)',
        route: 'IV/PO',
        evidence: 'L1',
        note: '🚨 儿童(2–12岁)肝代谢清除率远高于成人，维持量需高达 8–9 mg/kg q12h（不可照搬成人 4 mg/kg）！第 5 天起必须测谷浓度（目标 1.0–5.5 μg/mL）'
      }
    },
    formulations: [
      { name: '威凡 / 国产注射液 (200 mg / 支)', origin: '原研/国产', spec: '200 mg / 支', mgPerUnit: 200, unitLabel: '支' },
      { name: '威凡 / 国产片剂 (50 mg / 片)', origin: '原研/国产', spec: '50 mg / 片', mgPerUnit: 50, unitLabel: '片', tip: '餐前 1 小时或餐后 1 小时空腹服用！' }
    ],
    evidenceDosing: {
      l1: 'NMPA 威凡说明书：2–<12 岁（及 12–14 岁 <50kg）静脉负荷 9 mg/kg q12h × 2 剂，维持 8 mg/kg q12h；口服直接 9 mg/kg q12h（最大 350 mg q12h，无需负荷）。≥15 岁或 ≥50kg 按成人剂量。',
      l2: '《热病》/ IDSA 曲霉指南：儿童侵袭性曲霉病绝对一线首选；因 CYP2C19 基因多态性显著，**强烈推荐常规 TDM**（目标谷浓度 1–5.5 μg/mL）。',
      l3: '中国儿童伏立康唑个体化用药指南：中国人群 CYP2C19 弱代谢比例高（约 15%），易致肝损及视幻觉/神经毒性，TDM 极其关键！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '静脉/口服均无需调整' },
      { key: 'egfr_30_50', label: 'eGFR < 50', level: 'danger', text: '🚨 静脉制剂含磺丁倍他环糊精 (SBECD) 会在肾损时蓄积！eGFR <50 应尽量改用【口服剂型】！' }
    ],
    administration: '口服必须**空腹（餐前1h或餐后1h）**，高脂餐降低吸收；静脉滴速 ≤3 mg/kg/h（静滴 1–2h）。',
    safety: '🚨 ① 对【毛霉菌】完全无效！② 视觉异常（色觉改变/视物模糊/幻视）、肝毒性、光敏皮炎；③ 极强 CYP 抑制剂，严禁与利福平/卡马西平合用，与他克莫司合用需大幅减量。',
    references: ['NMPA 威凡说明书', 'IDSA 曲霉病诊疗指南', '中国伏立康唑个体化用药指南']
  },
  {
    id: 'micafungin',
    name: '米卡芬净',
    englishName: 'Micafungin',
    pinyin: 'mkfj mikafenjing mkm mikaimin 米开民 棘白菌素',
    brands: ['米开民 (安斯泰来原研 50mg)', '国产注射用米卡芬净钠 (50mg)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['侵袭性念珠菌(PICU/NICU一线)', '耐氟康唑光滑/克柔念珠菌', '曲霉菌(二线/联合)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 2,
        maxMgKg: 4,
        dosesPerDay: 1,
        maxSingleMg: 100,
        maxDailyMg: 150,
        freqText: 'qd (侵袭性念珠菌 2–4 mg/kg qd，上限 100–150 mg/日)',
        route: 'IV',
        evidence: 'L1',
        note: '体重 ≤40 kg 儿童：侵袭性念珠菌 2–4 mg/kg qd；预防用药 1 mg/kg qd'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 4,
        maxMgKg: 4,
        dosesPerDay: 1,
        maxSingleMg: 150,
        maxDailyMg: 150,
        freqText: 'qd (PICU 重症念珠菌血症 / 难治性曲霉)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'NICU 侵袭性念珠菌 (含 CNS 穿透)', minGa: 24, basis: 'per_dose', minMgKg: 10, maxMgKg: 10, dosesPerDay: 1, freqText: 'qd (🚨 NICU 需 10 mg/kg qd 高剂量以穿透中枢神经系统！)', route: 'IV', evidence: 'L2', note: 'FDA 批准 <4月龄婴儿 4 mg/kg qd（非CNS）；若怀疑新生儿脑膜炎/血脑屏障受累，热病及 IDSA 明确推荐 10 mg/kg qd！' }
    ],
    formulations: [
      { name: '米开民 / 国产注射用米卡芬净钠 (50 mg / 支)', origin: '原研/国产', spec: '50 mg / 支', mgPerUnit: 50, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童念珠菌病 2–4 mg/kg qd（最大 100–150 mg/日）；FDA 批准用于 ≥4 月龄及 <4 月龄婴儿。',
      l2: '《热病》/ IDSA：PICU 血流动力学不稳定的念珠菌血症一线；新生儿清除快且易累及 CNS，常用高剂量 **10 mg/kg qd**（安全性良好）。',
      l3: '优势：无肾毒性、药物相互作用极少，适合血液肿瘤及 PICU 多器官功能障碍患儿。'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '非肾排泄，肾功能不全无需调整！' }
    ],
    administration: '避光静滴 60 min；轻柔溶解切勿剧烈震荡起泡。',
    safety: '⚠️ 对隐球菌、毛霉菌、镰刀菌天然无效；常规监测肝酶。',
    references: ['NMPA 米开民说明书', 'IDSA 念珠菌病指南', 'Neofax / Sanford Guide(第54版)']
  },
  {
    id: 'caspofungin',
    name: '卡泊芬净',
    englishName: 'Caspofungin',
    pinyin: 'kbfj kabofenjing kss kesaisi 科赛斯',
    brands: ['科赛斯 (默沙东原研 50mg)', '国产注射用醋酸卡泊芬净 (50mg)'],
    category: 'antifungal',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'IV',
    spectrum: ['侵袭性念珠菌(PICU一线)', '粒缺发热经验抗真菌', '侵袭性曲霉(二线)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 1.5,
        maxMgKg: 2,
        dosesPerDay: 1,
        maxSingleMg: 70,
        maxDailyMg: 70,
        freqText: '⚠️ 必须按体表面积(BSA)精准给药：负荷 70 mg/m² → 维持 50 mg/m² qd (上限 70 mg/日)',
        route: 'IV',
        evidence: 'L1',
        note: '🚨 本药儿童标准按 BSA (mg/m²) 而非 mg/kg 计算！估算 BSA(m²) ≈ √(身高cm × 体重kg / 3600)；此处 mg/kg 仅为近似参考'
      }
    },
    formulations: [
      { name: '科赛斯 / 国产注射用卡泊芬净 (50 mg / 支)', origin: '原研/国产', spec: '50 mg / 支', mgPerUnit: 50, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 科赛斯说明书（3月–17岁）：按体表面积(BSA)给药——第 1 天负荷 70 mg/m²，随后维持 50 mg/m² qd（单日最大 70 mg）。',
      l2: '《热病》Sanford Guide：儿童侵袭性念珠菌与粒缺发热经验抗真菌一线；脑脊液及尿液浓度低，不用于中枢及泌尿道念珠菌。',
      l3: '注意：稀释必须用生理盐水 (NS)，严禁使用含葡萄糖的稀释液！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '肾功能不全无需调整（中度肝损 Child B 维持量降至 35 mg/m² qd）' }
    ],
    administration: '⚠️ 严禁使用含葡萄糖 (GS) 溶液稀释（卡泊芬净在葡萄糖中不稳定）！必须用 NS 静滴 ≥60 min。',
    safety: '⚠️ 不穿透脑脊液与尿液；对隐球菌和毛霉无效。',
    references: ['NMPA 科赛斯说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'l-amb',
    name: '两性霉素 B 脂质体 (L-AmB)',
    englishName: 'Liposomal Amphotericin B',
    pinyin: 'lxmsb liangxingmeisu abs anbisu 安必素 锋克松',
    brands: ['安必素 (吉利德原研 50mg)', '国产注射用两性霉素B脂质体/胆固醇硫酸酯复合物'],
    category: 'antifungal',
    isDomesticFeatured: true,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['毛霉菌(一线首选!)', '重症念珠菌/NICU CNS念珠菌', '隐球菌脑膜炎', '难治性曲霉'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 3,
        maxMgKg: 5,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 500,
        freqText: 'qd (常规/念珠菌 3–5 mg/kg qd；毛霉菌 5–10 mg/kg qd)',
        route: 'IV',
        evidence: 'L2',
        note: '🚨 切勿与普通两性霉素 B 去氧胆酸盐 (0.5–1 mg/kg/日) 混淆！二者剂量相差 5 倍，严防误算致死！'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 5,
        maxMgKg: 5,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 500,
        freqText: 'qd (隐球菌脑膜炎 / CNS 念珠菌 / 鼻脑毛霉菌 5–10 mg/kg qd)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'NICU 侵袭性/CNS 念珠菌', minGa: 24, basis: 'per_dose', minMgKg: 5, maxMgKg: 5, dosesPerDay: 1, freqText: 'qd (5 mg/kg qd；若用普通两性霉素B脱氧胆酸盐则为 1 mg/kg qd)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '安必素 / 国产脂质体 (50 mg / 支)', origin: '原研/国产', spec: '50 mg / 支', mgPerUnit: 50, unitLabel: '支', tip: '仅可用 5% GS 稀释，严禁用生理盐水！' }
    ],
    evidenceDosing: {
      l1: 'NMPA 脂质体说明书：3–5 mg/kg qd 静脉滴注（国产某些早年仿制脂质体说明书起始量偏低，临床需核对具体厂牌说明书与国际脂质体标准）。',
      l2: '《热病》Sanford Guide：毛霉菌病一线 5–10 mg/kg qd；侵袭性念珠菌/曲霉 3–5 mg/kg qd；肾毒性显著低于普通两性霉素 B。',
      l3: '安全警示：普通两性霉素 B 脱氧胆酸盐每日上限仅 1 mg/kg，脂质体为 3–5(10) mg/kg，处方与配药双人核对！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'caution', text: '无需按 eGFR 常规减量，但每日严密监测肌酐、血钾与血镁！' }
    ],
    administration: '⚠️ 必须使用 **5% 葡萄糖注射液 (GS)** 稀释（生理盐水会破坏脂质体产生沉淀！），冲管前后也用 5% GS，静滴 ≥2 小时。',
    safety: '🚨 ① 严格区分「脂质体」与「普通脱氧胆酸盐」剂型；② 常规监测低钾、低镁、肌酐升高与输液寒战发热反应。',
    references: ['NMPA 两性霉素B脂质体说明书', 'Sanford Guide 热病(第54版)', 'ECMM 毛霉菌病指南']
  },

  // ==================== 抗病毒药 (4种) ====================
  {
    id: 'oseltamivir',
    name: '奥司他韦',
    englishName: 'Oseltamivir',
    pinyin: 'astw aositawei df dafei kw kewei 达菲 可威 流感',
    brands: ['达菲 (罗氏原研 75mg胶囊)', '可威 (东阳光国产颗粒 15mg/25mg，儿科最常用)'],
    category: 'antiviral',
    isDomesticFeatured: true,
    hasNicu: true,
    defaultRoute: 'PO',
    spectrum: ['甲型流感病毒 (H1N1/H3N2)', '乙型流感病毒', '全年龄段儿童(含新生儿)一线'],
    weightBandRules: [
      { label: '<1 岁婴儿 (1–11 月龄)', maxAgeYears: 1, route: 'PO', freqText: 'q12h × 5天', singleText: '3 mg/kg / 次', dailyText: '6 mg/kg / 日', note: '按 3 mg/kg q12h 精确给药（发病 48h 内启动最佳，重症超过 48h 仍应使用）', evidence: 'L1' },
      { label: '≥1 岁 · 体重 ≤15 kg', minAgeYears: 1, maxWt: 15, route: 'PO', freqText: 'q12h × 5天 (预防为 qd × 7–10天)', singleMg: 30, singleText: '30 mg / 次', dailyText: '60 mg / 日', note: '可威 15 mg/袋 → 每次 2 袋 q12h', evidence: 'L1' },
      { label: '≥1 岁 · 体重 15.1–23 kg', minAgeYears: 1, minWt: 15.01, maxWt: 23, route: 'PO', freqText: 'q12h × 5天', singleMg: 45, singleText: '45 mg / 次', dailyText: '90 mg / 日', note: '可威 15 mg/袋 → 每次 3 袋 q12h', evidence: 'L1' },
      { label: '≥1 岁 · 体重 23.1–40 kg', minAgeYears: 1, minWt: 23.01, maxWt: 40, route: 'PO', freqText: 'q12h × 5天', singleMg: 60, singleText: '60 mg / 次', dailyText: '120 mg / 日', note: '可威 15 mg/袋 → 每次 4 袋 q12h', evidence: 'L1' },
      { label: '≥1 岁 · 体重 >40 kg', minAgeYears: 1, minWt: 40.01, route: 'PO', freqText: 'q12h × 5天', singleMg: 75, singleText: '75 mg / 次', dailyText: '150 mg / 日', note: '同成人标准剂量：75 mg (1粒胶囊) q12h × 5天', evidence: 'L1' }
    ],
    nicuCalc: [
      { label: '早产儿 PMA <38周', maxGa: 37, basis: 'per_dose', minMgKg: 1, maxMgKg: 1, dosesPerDay: 2, freqText: 'q12h × 5天 (AAP 早产儿推荐 1 mg/kg q12h)', route: 'PO', evidence: 'L2' },
      { label: '足月新生儿 (≥38周)', minGa: 38, basis: 'per_dose', minMgKg: 3, maxMgKg: 3, dosesPerDay: 2, freqText: 'q12h × 5天 (3 mg/kg q12h)', route: 'PO', evidence: 'L2' }
    ],
    formulations: [
      { name: '可威国产磷酸奥司他韦颗粒 (15 mg / 袋)', origin: '国产', spec: '15 mg / 袋', mgPerUnit: 15, unitLabel: '袋', tip: '中国儿科门诊最常用！30/45/60mg 对应 2/3/4 袋' },
      { name: '可威国产颗粒 (25 mg / 袋)', origin: '国产', spec: '25 mg / 袋', mgPerUnit: 25, unitLabel: '袋' },
      { name: '达菲 / 国产胶囊 (75 mg / 粒)', origin: '原研/国产', spec: '75 mg / 粒', mgPerUnit: 75, unitLabel: '粒' }
    ],
    evidenceDosing: {
      l1: 'NMPA 达菲/可威说明书：≥1岁按体重 4 档（≤15kg 30mg；>15–23kg 45mg；>23–40kg 60mg；>40kg 75mg）均 bid × 5天；2周–1岁婴儿 3 mg/kg bid × 5天。',
      l2: '《热病》/ AAP 流感指南：早产儿按 PMA 减量（<38w 1 mg/kg q12h；38–40w 1.5 mg/kg q12h；>40w 3 mg/kg q12h）；重症住院流感即使超过发病 48h 仍建议立即启动！',
      l3: '中国儿童流感诊断与治疗专家共识：发病 48 小时内给药获益最大；暴露后预防为同单次剂量 qd × 7–10 天。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 60', level: 'safe', text: '常规 q12h' },
      { key: 'egfr_30_50', label: 'eGFR 30–59', level: 'caution', text: '单次减半 q12h（或全量 q24h）' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'caution', text: '单次减半 q24h' }
    ],
    administration: '随餐或餐后服用可显著降低恶心、呕吐发生率；颗粒用温开水完全溶解后服下。',
    safety: '⚠️ 常见恶心呕吐（首 1–2 剂较明显）；流感本身或服药期间需留意儿童高热惊厥及罕见神经精神异常行为（密切看护）。',
    references: ['NMPA 达菲/可威说明书', '中国儿童流感诊断与治疗专家共识', 'AAP 2024–2025 儿童流感防治指南']
  },
  {
    id: 'baloxavir',
    name: '玛巴洛沙韦',
    englishName: 'Baloxavir Marboxil',
    pinyin: 'mblsw mabaluoshawei sfd sufuda 速福达 流感',
    brands: ['速福达 (罗氏原研 20mg/片 · 干混悬剂)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['甲型流感病毒', '乙型流感病毒(全病程仅需口服1次!)'],
    ageRestrictions: [
      { maxAgeYears: 5, level: 'danger', message: '🚨 <5 岁儿童警示：NMPA 目前获批年龄为 ≥5 岁单纯性流感儿童！<5 岁请首选【奥司他韦】！' }
    ],
    weightBandRules: [
      { label: '5 岁及以上 · 体重 20–79 kg', minAgeYears: 5, minWt: 20, maxWt: 79.9, route: 'PO', freqText: '全疗程仅口服 1 次 (单剂)', singleMg: 40, singleText: '40 mg (20mg × 2片)', dailyText: '单次 40 mg 即完成全程', note: '⚠️ 若体重 <20 kg（如5岁偏瘦儿），海外干混悬剂按 2 mg/kg 单次；国内片剂建议核对体重 ≥20kg', evidence: 'L1' },
      { label: '5 岁及以上 · 体重 ≥80 kg', minAgeYears: 5, minWt: 80, route: 'PO', freqText: '全疗程仅口服 1 次 (单剂)', singleMg: 80, singleText: '80 mg (20mg × 4片)', dailyText: '单次 80 mg 即完成全程', note: '大体重青少年按 80 mg 单次口服', evidence: 'L1' }
    ],
    formulations: [
      { name: '速福达片 (20 mg / 片，每盒2片)', origin: '原研', spec: '20 mg / 片', mgPerUnit: 20, unitLabel: '片', tip: '全病程只需吃 1 次！但严禁与牛奶/钙铁锌同服！' }
    ],
    evidenceDosing: {
      l1: 'NMPA 速福达说明书（≥5岁）：症状出现 48 小时内单次口服——体重 20–<80 kg 予 40 mg 单剂；体重 ≥80 kg 予 80 mg 单剂（全疗程仅需 1 次）。',
      l2: '《热病》/ AAP：依从性极佳、退热排毒快；但重症住院/免疫缺陷患儿不推荐单用玛巴洛沙韦（耐药突变率相对较高，重症首选奥司他韦）。',
      l3: '临床注意：仅推荐用于 ≥5 岁门诊单纯性流感；体重 <20 kg 的 5 岁儿童国内若无干混悬剂，建议改用奥司他韦。'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '肾功能不全无需调整剂量' }
    ],
    administration: '🚨 **严禁与乳制品（牛奶、酸奶、配方奶）、钙强化饮料及含钙/铁/镁/锌/硒补充剂同服**（多价阳离子显著螯合药物致血药浓度暴跌失效）！',
    safety: '⚠️ 不用于 <5 岁儿童及重症住院流感单药治疗；牢记「禁奶禁钙铁锌」交代！',
    references: ['NMPA 速福达说明书(2023/2024更新)', 'Sanford Guide 热病(第54版)', 'AAP 儿童流感指南']
  },
  {
    id: 'acyclovir',
    name: '阿昔洛韦',
    englishName: 'Acyclovir',
    pinyin: 'axlw axiluowei hsv 疱疹病毒 水痘',
    brands: ['国产注射用阿昔洛韦 (0.25g/0.5g)', '国产阿昔洛韦片/分散片 (0.1g/0.2g)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV/PO',
    spectrum: ['单纯疱疹病毒(HSV脑炎/新生儿播散性HSV一线!)', '水痘-带状疱疹病毒(VZV)'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 20,
        maxMgKg: 20,
        dosesPerDay: 4,
        maxSingleMg: 800,
        maxDailyMg: 3200,
        freqText: 'qid PO (水痘口服 20 mg/kg qid × 5天；静脉非脑炎 10 mg/kg q8h)',
        route: 'PO',
        evidence: 'L2',
        note: '普通健康儿童轻症水痘多自限，高危/大龄儿童发病 24h 内可口服 20 mg/kg qid'
      },
      cns: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 20,
        dosesPerDay: 3,
        maxSingleMg: 1000,
        maxDailyMg: 3000,
        freqText: 'q8h IV (3月–12岁 HSV 脑炎 15–20 mg/kg q8h；≥12岁 10 mg/kg q8h × 14–21天)',
        route: 'IV',
        evidence: 'L2',
        note: '🚨 疑似病毒性/HSV 脑炎在等待 PCR 结果前应立即经验性静滴阿昔洛韦！'
      }
    },
    nicuCalc: [
      { label: '新生儿 HSV 脑炎 / 播散性感染', minGa: 24, basis: 'per_dose', minMgKg: 20, maxMgKg: 20, dosesPerDay: 3, freqText: 'q8h IV (🚨 60 mg/kg/日！早产儿 GA <34w 可 q12h 视肾功)', route: 'IV', evidence: 'L2', note: 'NICU 新生儿 HSV 感染黄金标准：20 mg/kg q8h（皮肤黏膜 14天，CNS/播散性 21天）' }
    ],
    formulations: [
      { name: '国产注射用阿昔洛韦 (250 mg / 支)', origin: '国产', spec: '250 mg / 支 (静脉)', mgPerUnit: 250, unitLabel: '支' },
      { name: '国产阿昔洛韦分散片 (100 mg / 片)', origin: '国产', spec: '100 mg / 片 (口服)', mgPerUnit: 100, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童水痘口服 20 mg/kg qid；静脉 HSV/VZV 感染 10–20 mg/kg q8h（新生儿 HSV 60 mg/kg/日分 q8h）。',
      l2: '《热病》/ AAP Red Book：新生儿 HSV 感染 20 mg/kg q8h IV；3月–12岁 HSV 脑炎 15–20 mg/kg q8h IV（高剂量显著降低病死率与神经后遗症）。',
      l3: '水化防肾损：静脉阿昔洛韦易在肾小管析出结晶致 AKI，必须充分水化 + 静滴 ≥60 min！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '全量 q8h' },
      { key: 'egfr_30_50', label: 'eGFR 25–49', level: 'caution', text: '原单次剂量 q12h' },
      { key: 'egfr_10_30', label: 'eGFR 10–24', level: 'caution', text: '原单次剂量 q24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'danger', text: '半量 q24h（血透后追加）' }
    ],
    administration: '静脉稀释浓度 ≤5–7 mg/mL，**慢滴 ≥60 min**，同时保证患儿充足液体入量以防结晶性肾病；肥胖儿童按理想体重(IBW)计算！',
    safety: '🚨 ① 滴速过快或脱水极易引起结晶性急性肾损伤(AKI)；② 监测中性粒细胞减少（新生儿高剂量疗程较常见）。',
    references: ['NMPA 注射用阿昔洛韦说明书', 'AAP Red Book (2024)', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'ganciclovir',
    name: '更昔洛韦',
    englishName: 'Ganciclovir',
    pinyin: 'gxlw gengxiluowei cmv 巨细胞病毒 丽科伟',
    brands: ['丽科伟 / 赛美维 (原研 0.5g)', '国产注射用更昔洛韦 (0.25g)'],
    category: 'antiviral',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['巨细胞病毒(CMV肺炎/肝炎/视网膜炎)', '先天性有症状 CMV 感染(NICU)'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 5,
        maxMgKg: 5,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: '诱导期：5 mg/kg q12h × 14–21天 → 维持期：5 mg/kg q24h',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: '先天性有症状 CMV 感染', minGa: 24, basis: 'per_dose', minMgKg: 6, maxMgKg: 6, dosesPerDay: 2, freqText: 'q12h IV (6 mg/kg q12h × 6周；病情稳定可序贯口服缬更昔洛韦 16 mg/kg q12h 至6月)', route: 'IV', evidence: 'L2', note: '显著改善新生儿先天性 CMV 听力与神经发育结局，密切监测 ANC！' }
    ],
    formulations: [
      { name: '国产注射用更昔洛韦 (250 mg / 支)', origin: '国产', spec: '250 mg / 支', mgPerUnit: 250, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：免疫缺陷 CMV 感染诱导期 5 mg/kg q12h × 14–21 天，维持期 5 mg/kg qd（儿童需充分评估骨髓抑制与远期风险）。',
      l2: '《热病》/ AAP Red Book：新生儿中重度有症状先天性 CMV 感染：静脉更昔洛韦 **6 mg/kg q12h**（或口服缬更昔洛韦 16 mg/kg q12h 共 6 个月）。',
      l3: '安全红线：每周 1–2 次监测血常规，若中性粒细胞 ANC <0.5 × 10⁹/L 需暂停给药！'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 70', level: 'safe', text: '5 mg/kg q12h' },
      { key: 'egfr_30_50', label: 'eGFR 25–49', level: 'caution', text: '2.5 mg/kg q24h' },
      { key: 'egfr_10_30', label: 'eGFR 10–24', level: 'danger', text: '1.25 mg/kg q24h' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'danger', text: '1.25 mg/kg 每周3次（血透后）' }
    ],
    administration: '静滴 ≥60 min，注意防药液外渗（强碱性，pH ~11，易致组织坏死）；配药做好细胞毒防护。',
    safety: '🚨 显著骨髓抑制（中性粒细胞减少、血小板减少）；严禁与亚胺培南合用（诱发癫痫）；潜在生殖毒性需向家长交代。',
    references: ['NMPA 注射用更昔洛韦说明书', 'AAP Red Book (2024)', '中国新生儿先天性巨细胞病毒感染诊治专家共识']
  }
];
