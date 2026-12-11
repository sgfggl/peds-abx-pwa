export const MACROLIDES_AND_GRAM_POS = [
  {
    id: 'azithromycin',
    name: '阿奇霉素',
    englishName: 'Azithromycin',
    pinyin: 'aqms aqimeisu xsm xishumei 希舒美 泰力特',
    brands: ['希舒美 (辉瑞原研 100mg/袋)', '泰力特 / 国产阿奇霉素干混悬剂 (100mg/袋)'],
    category: 'macrolide',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(注意中国高耐药率!)', '百日咳鲍特菌(敏感株)', '肺炎衣原体', '沙眼衣原体'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 500,
        freqText: 'qd (10 mg/kg qd × 3天；或首日10 mg/kg，第2–5日 5 mg/kg qd)',
        route: 'PO',
        evidence: 'L1',
        note: '中国支原体方案常连用 3–5 天（或用3停4）；若用药 48–72h 持续高热不退，高度警惕耐药支原体(MRMP)！'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 1,
        maxSingleMg: 500,
        maxDailyMg: 500,
        freqText: 'qd IV (静脉滴注 ≥1–2h，防静脉炎与胃肠痉挛)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    nicuCalc: [
      { label: '新生儿百日咳 / 沙眼衣原体', minGa: 24, basis: 'per_dose', minMgKg: 10, maxMgKg: 10, dosesPerDay: 1, freqText: 'qd × 5天 (新生儿百日咳/衣原体首选大环内酯，IHPS风险远低于红霉素)', route: 'PO', evidence: 'L2' }
    ],
    formulations: [
      { name: '希舒美 / 国产干混悬剂 (100 mg / 袋)', origin: '原研/国产', spec: '100 mg / 袋', mgPerUnit: 100, unitLabel: '袋', tip: '门诊最经典规格，10 kg = 1 袋/日' },
      { name: '国产阿奇霉素片/胶囊 (250 mg / 片)', origin: '国产', spec: '250 mg / 片', mgPerUnit: 250, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 希舒美说明书：儿童 3 日方案 10 mg/kg qd × 3天；或 5 日方案第 1 天 10 mg/kg，第 2–5 天 5 mg/kg qd（上限 500 mg/日）。',
      l2: '《热病》/ CDC 百日咳指南：<6 月龄婴儿百日咳首选阿奇霉素 10 mg/kg qd × 5天（因其致肥厚性幽门狭窄 IHPS 风险显著低于红霉素）。',
      l3: '中国儿童 MPP 指南(2023)：国内肺炎支原体对大环内酯耐药率高达 70%–90%，若阿奇霉素规范治疗 48–72 小时仍高热不退或影像加重，应及时切换【多西环素】！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经胆汁排泄，肾功能不全无需调整（eGFR <10 慎用）' }
    ],
    administration: '干混悬剂空腹或随餐均可（随餐可显著减轻腹痛恶心）；静脉制剂浓度需 ≤1–2 mg/mL，慢滴 ≥60–120 min。',
    safety: '⚠️ 关注 QTc 间期延长（先心病、低钾/低镁或联用其他延长 QTc 药物时慎用）；<6周龄婴儿用药后仍需家长观察有无喷射性呕吐（警惕 IHPS）。',
    references: ['NMPA 希舒美说明书', '中国儿童肺炎支原体肺炎诊疗指南(2023)', 'CDC 百日咳抗微生物治疗指南']
  },
  {
    id: 'clarithromycin',
    name: '克拉霉素',
    englishName: 'Clarithromycin',
    pinyin: 'klms kelameisu klx kelaxian 克拉仙',
    brands: ['克拉仙 (雅培原研)', '国产克拉霉素干混悬剂/颗粒 (125mg/袋)'],
    category: 'macrolide',
    isDomesticFeatured: false,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(敏感株)', '百日咳鲍特菌', '幽门螺杆菌(Hp根除)', '非结核分枝杆菌(MAC)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 15,
        maxMgKg: 15,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: 'q12h (7.5 mg/kg q12h)',
        route: 'PO',
        evidence: 'L1',
        note: '儿童幽门螺杆菌(Hp)根除：15–20 mg/kg/日分 2 次 × 14天（联合阿莫西林+PPI）'
      }
    },
    formulations: [
      { name: '克拉仙 / 国产干混悬剂 (125 mg/袋)', origin: '原研/国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋' },
      { name: '国产克拉霉素片 (250 mg/片)', origin: '国产', spec: '250 mg / 片', mgPerUnit: 250, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书（≥6月龄）：7.5 mg/kg q12h（即 15 mg/kg/日，最大 1 g/日），疗程 5–10 天。',
      l2: '《热病》Sanford Guide：15 mg/kg/日分 q12h；百日咳疗程 7 天（<1月龄禁用，改用阿奇霉素）。',
      l3: '中国指南：胃肠道刺激较红霉素轻，但与阿奇霉素存在完全交叉耐药（对 MRMP 同样耐药）。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 30', level: 'safe', text: '无需调整' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '剂量减半（7.5 mg/kg q24h）' }
    ],
    administration: '空腹或餐后均可；强效 CYP3A4 抑制剂，注意药物相互作用。',
    safety: '⚠️ 强效 CYP3A4 抑制剂（与他克莫司、环孢素、卡马西平、咪达唑仑合用显著升高血药浓度）；QTc 延长风险。',
    references: ['NMPA 克拉霉素干混悬剂说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'erythromycin',
    name: '红霉素',
    englishName: 'Erythromycin',
    pinyin: 'hms hongmeisu yts 依托红霉素 乳糖酸红霉素',
    brands: ['国产依托红霉素颗粒 (125mg/袋)', '国产注射用乳糖酸红霉素 (0.25g/0.3g)'],
    category: 'macrolide',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO/IV',
    spectrum: ['肺炎支原体(敏感株)', '百日咳', '沙眼衣原体', '空肠弯曲菌'],
    ageRestrictions: [
      { maxAgeDays: 28, level: 'danger', message: '🚨 新生儿 (<2–4周龄) 强警示：红霉素显著增加婴儿肥厚性幽门狭窄 (IHPS) 风险！新生儿衣原体/百日咳强烈建议改用【阿奇霉素】！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 50,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 2000,
        freqText: 'q8h 或 q6h (30–50 mg/kg/日)',
        route: 'PO/IV',
        evidence: 'L1'
      }
    },
    formulations: [
      { name: '国产依托红霉素颗粒 (125 mg/袋)', origin: '国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋' },
      { name: '国产注射用乳糖酸红霉素 (0.25 g/支)', origin: '国产', spec: '250 mg / 支', mgPerUnit: 250, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿口服/静滴 30–50 mg/kg/日，分 3–4 次。',
      l2: '《热病》Sanford Guide：因胃肠反应重、静脉炎及新生儿 IHPS 风险，临床大多已被阿奇霉素替代。',
      l3: '中国儿科：静脉乳糖酸红霉素需用注射用水溶解后再以 5% GS 稀释至 ≤1 mg/mL 缓慢静滴（严禁用生理盐水直接初溶，易析出沉淀！）。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 10', level: 'safe', text: '无需调整' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '减至 50%–75% 剂量' }
    ],
    administration: '⚠️ 注射用乳糖酸红霉素初溶必须用**灭菌注射用水**，不可直接用生理盐水！静滴浓度 ≤1 mg/mL，防血栓性静脉炎。',
    safety: '🚨 ① 新生儿 IHPS 风险；② 显著胃肠痉挛与 QTc 延长；③ 依托红霉素偶致胆汁淤积性肝损。',
    references: ['NMPA 乳糖酸红霉素/依托红霉素说明书', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'vancomycin',
    name: '万古霉素',
    englishName: 'Vancomycin',
    pinyin: 'wgms wangumeisu wkx wenkexin 稳可信 来可信',
    brands: ['稳可信 (礼来原研 0.5g)', '来可信 / 浙药 (国产 0.5g)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['MRSA(一线首选)', '耐青霉素肺炎链球菌(PRSP脑膜炎)', '凝固酶阴性葡萄球菌(NICU导管感染)', '肠球菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 60,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6h (10–15 mg/kg q6h，PICU/MRSA常规取 15 mg/kg q6h = 60 mg/kg/日)',
        route: 'IV',
        evidence: 'L2',
        note: '艰难梭菌肠炎重症需【口服】10 mg/kg q6h（单次最大 125 mg）× 10天，不经肠道吸收！'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 60,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6h (15 mg/kg q6h，重症休克可首剂负荷 20–25 mg/kg)',
        route: 'IV',
        evidence: 'L2',
        note: '第 4 剂给药前 30 min 采血查 TDM！目标 AUC/MIC 400–600（或谷浓度 10–15 / 重症 15–20 μg/mL）'
      },
      cns: {
        basis: 'per_day',
        minMgKg: 60,
        maxMgKg: 60,
        dosesPerDay: 4,
        maxSingleMg: 1000,
        maxDailyMg: 4000,
        freqText: 'q6h (15 mg/kg q6h，化脓性脑膜炎联用头孢曲松/噻肟)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'GA ≤29周 · PNA 0–14天', maxGa: 29, maxPna: 14, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 1.33, freqText: 'q18h (脑膜炎取 15 mg/kg)', route: 'IV', evidence: 'L2', note: 'NICU 晚发败血症(LOS)覆盖 MRSA/CoNS 首选，必须做 TDM！' },
      { label: 'GA ≤29周 · PNA >14天', maxGa: 29, minPna: 15, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' },
      { label: 'GA 30–36周 · PNA 0–14天', minGa: 30, maxGa: 36, maxPna: 14, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' },
      { label: 'GA 30–36周 · PNA >14天', minGa: 30, maxGa: 36, minPna: 15, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 3, freqText: 'q8h', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥37周 · PNA 0–7天', minGa: 37, maxPna: 7, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 2, freqText: 'q12h', route: 'IV', evidence: 'L2' },
      { label: 'GA ≥37周 · PNA >7天', minGa: 37, minPna: 8, basis: 'per_dose', minMgKg: 10, maxMgKg: 15, dosesPerDay: 3, freqText: 'q8h', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '稳可信 / 国产注射用盐酸万古霉素 (0.5 g / 支)', origin: '原研/国产', spec: '500 mg / 支', mgPerUnit: 500, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 稳可信说明书：儿童 40 mg/kg/日分 2–4 次静滴（每次静滴 ≥60 min）。',
      l2: '《热病》/ 2020 IDSA 万古霉素 TDM 指南：儿童侵袭性 MRSA 感染推荐初始 **60 mg/kg/日 (15 mg/kg q6h)**，并尽早开展基于贝叶斯法的 **AUC/MIC (目标 400–600)** 监测。',
      l3: '中国儿童万古霉素治疗药物监测专家共识：普通感染谷浓度 5–10 μg/mL（或 AUC 达标），重症 MRSA/脑膜炎 10–15 μg/mL（避免长期 >15–20 致 AKI）。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '15 mg/kg q6h + 第4剂前查 TDM' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '10–15 mg/kg q8–12h，严格依据 TDM 调整' },
      { key: 'egfr_10_30', label: 'eGFR 10–29', level: 'danger', text: '10–15 mg/kg q18–24h，务必测谷浓度再给下剂' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'danger', text: '首剂 15 mg/kg，此后完全按 TDM 浓度 (<10–15) 决定追加时机' }
    ],
    administration: '稀释浓度 ≤5 mg/mL，**静滴时间严格 ≥60 min**（单次 >500 mg 滴注 ≥90–120 min），防止组胺释放致「万古霉素输注反应（红人综合征）」！',
    safety: '🚨 ① 避免与【哌拉西林他唑巴坦】联用（儿童 AKI 风险倍增，优先改用头孢吡肟/美罗培南联用）；② 滴速过快致面颈潮红/低血压时减慢滴速至 2h 即可，非真性过敏。',
    references: ['NMPA 稳可信说明书', 'IDSA/ASHP/PIDS 万古霉素 TDM 指南(2020)', '中国儿童万古霉素治疗药物监测专家共识', 'Neofax / Sanford Guide(第54版)']
  },
  {
    id: 'teicoplanin',
    name: '替考拉宁',
    englishName: 'Teicoplanin',
    pinyin: 'tkln tikaolaning tgs tageshi 他格适 加立信',
    brands: ['他格适 (赛诺菲原研 0.2g)', '加立信 / 国产注射用替考拉宁 (0.2g)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV',
    spectrum: ['MRSA(肾毒性低于万古霉素)', '凝固酶阴性葡萄球菌', '肠球菌'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 1,
        maxSingleMg: 400,
        maxDailyMg: 400,
        freqText: '负荷：10 mg/kg q12h × 3剂 → 维持：6–10 mg/kg q24h',
        route: 'IV',
        evidence: 'L1',
        note: '必须给足前 3 剂负荷剂量（10 mg/kg q12h × 3），否则血药浓度需 5–7 天才达稳态！'
      },
      severe: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 1,
        maxSingleMg: 800,
        maxDailyMg: 800,
        freqText: '负荷：10 mg/kg q12h × 3剂 → 维持：10 mg/kg q24h (骨髓炎/重症)',
        route: 'IV',
        evidence: 'L1'
      }
    },
    nicuCalc: [
      { label: '新生儿 (<2月龄)', minGa: 24, basis: 'per_dose', minMgKg: 8, maxMgKg: 8, dosesPerDay: 1, freqText: '首剂负荷 16 mg/kg × 1次 → 维持 8 mg/kg q24h', route: 'IV', evidence: 'L1', note: '⚠️ 不穿透血脑屏障，禁用于化脓性脑膜炎！' }
    ],
    formulations: [
      { name: '他格适 / 国产注射用替考拉宁 (200 mg / 支)', origin: '原研/国产', spec: '200 mg / 支', mgPerUnit: 200, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 他格适说明书：2 月–12 岁负荷 10 mg/kg q12h × 3 剂，随后维持 6–10 mg/kg q24h；<2 月龄首剂 16 mg/kg，维持 8 mg/kg q24h。',
      l2: '《热病》：肾毒性及红人综合征发生率均显著低于万古霉素，但脑脊液穿透极差，不可用于 CNS 感染。',
      l3: '中国专家共识：适合万古霉素不耐受、肾功能不全或需联合肾毒性药物的 MRSA 感染患儿。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 50', level: 'safe', text: '正常负荷与维持' },
      { key: 'egfr_30_50', label: 'eGFR 30–49', level: 'caution', text: '前 3 剂负荷照常，第 4 天起减半量或改 q48h' },
      { key: 'egfr_10_30', label: 'eGFR < 30', level: 'caution', text: '前 3 剂负荷照常，第 4 天起减至 1/3 量或 q72h' }
    ],
    administration: '静滴 30 min；配制时轻柔滚动溶解，切勿剧烈振摇（极易产生大量泡沫）。',
    safety: '⚠️ 不进入脑脊液，禁用于细菌性脑膜炎！配制起泡需静置消泡后再抽吸。',
    references: ['NMPA 他格适说明书', '中国替考拉宁临床应用剂量专家共识']
  },
  {
    id: 'linezolid',
    name: '利奈唑胺',
    englishName: 'Linezolid',
    pinyin: 'lnza linaizuoan sw siwo 斯沃 沃力',
    brands: ['斯沃 (辉瑞原研 注射液/干混悬剂/片)', '国产利奈唑胺注射液/片 (600mg)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV/PO',
    spectrum: ['MRSA肺炎(肺组织浓度高)', 'MRSA中枢神经系统感染', 'VRE(耐万古霉素肠球菌)', '耐药肺链'],
    calcRules: {
      standard: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 3,
        maxSingleMg: 600,
        maxDailyMg: 1800,
        freqText: '⚠️ <12岁 10 mg/kg q8h (每日3次)；≥12岁 600 mg q12h (每日2次)！',
        route: 'IV/PO',
        evidence: 'L1',
        note: '🚨 儿科高频考/易错点：<12 岁儿童清除率快，必须 **q8h**，不可照搬成人 q12h！（≥12岁改为 600 mg q12h）'
      },
      cns: {
        basis: 'per_dose',
        minMgKg: 10,
        maxMgKg: 10,
        dosesPerDay: 3,
        maxSingleMg: 600,
        maxDailyMg: 1800,
        freqText: '<12岁 10 mg/kg q8h；≥12岁 600 mg q12h (CSF 穿透率 ~70%)',
        route: 'IV/PO',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: '早产儿 GA <34周 · PNA <7天', maxGa: 33, maxPna: 6, basis: 'per_dose', minMgKg: 10, maxMgKg: 10, dosesPerDay: 2, freqText: 'q12h (生后满7天改为 q8h)', route: 'IV/PO', evidence: 'L1' },
      { label: '足月儿或 PNA ≥7天', minPna: 7, basis: 'per_dose', minMgKg: 10, maxMgKg: 10, dosesPerDay: 3, freqText: 'q8h', route: 'IV/PO', evidence: 'L1' }
    ],
    formulations: [
      { name: '斯沃 / 国产注射液 (600 mg / 300 mL)', origin: '原研/国产', spec: '2 mg / mL', mgPerMl: 2 },
      { name: '斯沃干混悬剂 (100 mg / 5 mL)', origin: '原研', spec: '20 mg / mL', mgPerMl: 20, tip: '口服生物利用度 100%，极易序贯出院' },
      { name: '斯沃 / 国产片剂 (600 mg / 片)', origin: '原研/国产', spec: '600 mg / 片', mgPerUnit: 600, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 斯沃说明书：新生儿(≥7天)至 11 岁儿童 10 mg/kg q8h（单次上限 600 mg）；≥12 岁 600 mg q12h；GA <34周且 PNA <7天 10 mg/kg q12h。',
      l2: '《热病》Sanford Guide：MRSA 坏死性肺炎、脑膜炎及万古霉素 MIC ≥2 时的核心方案；口服与静脉完全等效。',
      l3: '临床安全提示：疗程 >2 周务必每周查血常规监测血小板减少与骨髓抑制，及血乳酸（罕见乳酸性酸中毒）。'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '无需调整剂量（无肾毒性！重度肾损仅监测血小板减少风险升高）' }
    ],
    administration: '静滴 30–120 min；口服生物利用度 100%，胃肠耐受即可直接改为同剂量口服。',
    safety: '🚨 ① <12岁务必 q8h；② 疗程 >14 天显著增加**血小板减少**与贫血风险；③ 弱 MAOI 活性，避免与 SSRI 等 5-HT 能药物联用防 5-HT 综合征。',
    references: ['NMPA 斯沃说明书', 'Sanford Guide 热病(第54版)', 'IDSA MRSA 治疗指南']
  },
  {
    id: 'clindamycin',
    name: '克林霉素',
    englishName: 'Clindamycin',
    pinyin: 'klms kelinmeisu dlq 达林 氯林可霉素',
    brands: ['国产磷酸克林霉素注射液 (0.3g/0.6g)', '国产克林霉素棕榈酸酯颗粒 (75mg/袋)'],
    category: 'gram_pos',
    isDomesticFeatured: false,
    hasNicu: true,
    defaultRoute: 'IV/PO',
    spectrum: ['CA-MRSA皮肤/骨关节感染(需先查D试验!)', '坏死性肺炎抗毒素(联合万古)', '化脓性链球菌(青霉素过敏)', '口腔/颈深部厌氧菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 25,
        maxMgKg: 30,
        dosesPerDay: 3,
        maxSingleMg: 600,
        maxDailyMg: 1800,
        freqText: 'q8h (口服常用 20–30 mg/kg/日分3次)',
        route: 'PO/IV',
        evidence: 'L1'
      },
      severe: {
        basis: 'per_day',
        minMgKg: 40,
        maxMgKg: 40,
        dosesPerDay: 3,
        maxSingleMg: 900,
        maxDailyMg: 2700,
        freqText: 'q8h (或 q6h，重症 MRSA 坏死性肺炎/骨髓炎/中毒性休克抗毒素)',
        route: 'IV',
        evidence: 'L2'
      }
    },
    nicuCalc: [
      { label: 'PMA ≤32周', maxGa: 32, basis: 'per_dose', minMgKg: 5, maxMgKg: 5, dosesPerDay: 3, freqText: 'q8h', route: 'IV', evidence: 'L2' },
      { label: 'PMA >32周', minGa: 33, basis: 'per_dose', minMgKg: 7, maxMgKg: 7, dosesPerDay: 3, freqText: 'q8h (足月儿 PNA >7天可 9 mg/kg q8h)', route: 'IV', evidence: 'L2' }
    ],
    formulations: [
      { name: '国产克林霉素棕榈酸酯颗粒 (75 mg / 袋)', origin: '国产', spec: '75 mg / 袋 (口服)', mgPerUnit: 75, unitLabel: '袋' },
      { name: '国产磷酸克林霉素注射液 (300 mg / 支)', origin: '国产', spec: '300 mg / 支 (静脉)', mgPerUnit: 300, unitLabel: '支' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：儿童 20–40 mg/kg/日分 3–4 次；静脉滴注需充分稀释慢滴（≤30 mg/min）。',
      l2: '《热病》Sanford Guide：CA-MRSA 脓肿/骨髓炎 30–40 mg/kg/日分 q6–8h（最大 2.7 g/日）；A群链球菌中毒性休克(STSS)联合青霉素以抑制外毒素合成。',
      l3: '中国耐药监测 (CHINET)：中国儿童金葡菌对克林霉素耐药率偏高，经验性重症单药不可靠，务必结合药敏及 **D 试验（红霉素诱导克林霉素耐药）**！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经肝代谢，肾功能不全无需调整' }
    ],
    administration: '静滴速度 ≤30 mg/min（单次滴注 ≥30–60 min，严禁静推致心脏骤停！）；不穿透脑脊液，禁用于脑膜炎。',
    safety: '⚠️ ① 易诱发艰难梭菌相关性腹泻(CDI)；② 金葡菌红霉素耐药而克林霉素敏感时，务必查 **D 试验**排除诱导耐药！',
    references: ['NMPA 克林霉素说明书', 'Sanford Guide 热病(第54版)', 'IDSA MRSA 治疗指南']
  },
  {
    id: 'roxithromycin',
    name: '罗红霉素',
    englishName: 'Roxithromycin',
    pinyin: 'lhms luohongmeisu lld luolide 罗力得 严迪',
    brands: ['罗力得 (赛诺菲原研)', '严迪 / 国产罗红霉素颗粒/干混悬剂 (50mg/袋)'],
    category: 'macrolide',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(敏感株，注意中国高耐药!)', '肺炎衣原体', '化脓性链球菌(青霉素过敏且药敏敏感)', '敏感金葡菌'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 5,
        maxMgKg: 10,
        dosesPerDay: 2,
        maxSingleMg: 150,
        maxDailyMg: 300,
        freqText: 'q12h 空腹口服 (5–10 mg/kg/日分 2 次，每日上限 300 mg)',
        route: 'PO',
        evidence: 'L1',
        note: '胃肠耐受性优于红霉素，但与阿奇霉素对耐药肺炎支原体(MRMP)存在完全交叉耐药！'
      }
    },
    formulations: [
      { name: '国产罗红霉素颗粒 / 干混悬剂 (50 mg / 袋)', origin: '国产', spec: '50 mg / 袋', mgPerUnit: 50, unitLabel: '袋', tip: '务必餐前 15–30 分钟空腹服用！' },
      { name: '罗力得 / 国产片/分散片 (150 mg / 片)', origin: '原研/国产', spec: '150 mg / 片', mgPerUnit: 150, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 罗力得/国产说明书：小儿按体重一日 5–10 mg/kg，分 2 次空腹口服（单次最大 150 mg，每日最大 300 mg）；体重 >40 kg 按成人 150 mg bid。',
      l2: '《热病》未重点收录（欧洲及中国临床常用 14 元环大环内酯，国内支原体/肺链对其耐药率同样高达 70%–90%）。',
      l3: '中国儿童 MPP 指南：若 48–72h 高热不退，切勿在罗红霉素与阿奇霉素之间互相替换，应直接切换【多西环素】！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经肝胆排泄，肾损通常无需调整（重度肝硬化减半量）' }
    ],
    administration: '必须**餐前空腹（饭前 15–30 min）**服用，进食后服用会显著降低生物利用度！',
    safety: '⚠️ ① CYP3A4 抑制作用弱于红霉素/克拉霉素，但仍注意药物相互作用及 QTc 延长；② 肝功能严重受损患儿减量。',
    references: ['NMPA 罗红霉素颗粒/分散片说明书', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'erythromycin-ethylsuccinate',
    name: '琥乙红霉素',
    englishName: 'Erythromycin Ethylsuccinate',
    pinyin: 'hyhms huyihongmeisu ljs lijunsha 利君沙 琥珀酸乙酯红霉素',
    brands: ['利君沙 (国产经典颗粒 100mg/125mg)', '国产琥乙红霉素颗粒 / 干混悬剂 (100mg/袋)'],
    category: 'macrolide',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(敏感株)', '百日咳鲍特菌(敏感株)', '沙眼衣原体', '空肠弯曲菌'],
    ageRestrictions: [
      { maxAgeDays: 28, level: 'danger', message: '🚨 新生儿 (<4周龄) 强警示：与红霉素一样显著增加婴儿肥厚性幽门狭窄 (IHPS) 风险！新生儿衣原体/百日咳首选【阿奇霉素】！' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 50,
        dosesPerDay: 3,
        maxSingleMg: 500,
        maxDailyMg: 2000,
        freqText: 'q8h 或 q6h (按红霉素计 30–50 mg/kg/日分 3–4 次)',
        route: 'PO',
        evidence: 'L1',
        note: '胃酸稳定性及口感均优于普通红霉素，可随餐服用；国内社区门诊经典国产儿科药'
      }
    },
    formulations: [
      { name: '利君沙 / 国产琥乙红霉素颗粒 (100 mg / 袋)', origin: '国产', spec: '按红霉素计 100 mg / 袋', mgPerUnit: 100, unitLabel: '袋' },
      { name: '国产琥乙红霉素颗粒 (125 mg / 袋)', origin: '国产', spec: '按红霉素计 125 mg / 袋', mgPerUnit: 125, unitLabel: '袋' }
    ],
    evidenceDosing: {
      l1: 'NMPA 利君沙/国产说明书：小儿按红霉素计一日 30–50 mg/kg，分 3–4 次口服（重症可酌增，上限 2 g/日）。',
      l2: '《热病》Sanford Guide：红霉素酯类口服制剂，抗菌谱与红霉素完全一致，耐受性略好，但仍不及阿奇霉素便捷。',
      l3: '中国临床提示：对国内高耐药肺炎支原体 (MRMP) 及肺炎链球菌同样耐药，高热不退勿反复延长疗程。'
    },
    renal: [
      { key: 'normal', label: 'eGFR ≥ 10', level: 'safe', text: '主要经肝排泄，无需调整' },
      { key: 'egfr_lt_10', label: 'eGFR < 10', level: 'caution', text: '减至 50%–75% 剂量' }
    ],
    administration: '食物不影响吸收，推荐**随餐或餐后服用**以减轻胃肠道痉挛与恶心。',
    safety: '🚨 ① <4周龄新生儿警惕肥厚性幽门狭窄 (IHPS)；② 强效 CYP3A4 抑制剂（注意卡马西平、茶碱、他克莫司等相互作用）及 QTc 延长。',
    references: ['NMPA 琥乙红霉素颗粒说明书（利君沙）', 'Sanford Guide 热病(第54版)']
  },
  {
    id: 'miocamycin',
    name: '乙酰麦迪霉素',
    englishName: 'Miocamycin (Midecamycin Acetate)',
    pinyin: 'yxmdms yixianmaidimeisu mok meioka 美欧卡 麦迪霉素',
    brands: ['美欧卡 (日本明治原研 颗粒/干混悬剂)', '国产乙酰麦迪霉素颗粒 / 干混悬剂 (100mg/袋)'],
    category: 'macrolide',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(敏感株)', '肺炎衣原体', '化脓性链球菌(敏感株)', '百日咳(敏感株)'],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 30,
        maxMgKg: 40,
        dosesPerDay: 3,
        maxSingleMg: 400,
        maxDailyMg: 1200,
        freqText: 'tid (30–40 mg/kg/日分 3–4 次口服，每日上限 1.2 g)',
        route: 'PO',
        evidence: 'L1',
        note: '16 元环大环内酯类，胃肠道刺激、肝酶影响及 CYP3A4 相互作用均明显小于 14 元环红霉素！'
      }
    },
    formulations: [
      { name: '美欧卡 / 国产乙酰麦迪霉素颗粒 (100 mg / 袋)', origin: '原研/国产', spec: '100 mg / 袋', mgPerUnit: 100, unitLabel: '袋', tip: '甜橙/果味口感好，胃肠刺激轻' },
      { name: '国产乙酰麦迪霉素干混悬剂 (100 mg / 袋)', origin: '国产', spec: '100 mg / 袋', mgPerUnit: 100, unitLabel: '袋' }
    ],
    evidenceDosing: {
      l1: 'NMPA 说明书：小儿按体重一日 30–40 mg/kg，分 3–4 次口服（每日最大 1.2 g）；偶见说明书标 20–40 mg/kg/日。',
      l2: '《热病》未收录（日系 16 元环大环内酯，国内儿科门诊因口感佳、胃肠反应极轻而常用）。',
      l3: '耐药机制提醒：虽然 16 元环大环内酯对部分外排泵 (mefA) 耐药链球菌仍敏感，但中国肺炎支原体耐药（MRMP）主要为 **23S rRNA A2063G 靶位突变**，对 16 元环同样高度交叉耐药！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经肝胆代谢，肾功能不全通常无需调整' }
    ],
    administration: '空腹或餐后均可，口感较好，适合对红霉素/阿奇霉素胃肠刺激不耐受的敏感菌轻症患儿。',
    safety: '⚠️ ① 对中国 23S rRNA 突变型耐药肺炎支原体 (MRMP) 同样耐药，48–72h 持续高热需及时换【多西环素】；② 肝功能不全患儿慎用。',
    references: ['NMPA 乙酰麦迪霉素颗粒/干混悬剂说明书（美欧卡）', '国家抗微生物治疗指南(第3版)']
  },
  {
    id: 'erythromycin-cyclocarbonate',
    name: '环酯红霉素',
    englishName: 'Erythromycin Cyclocarbonate',
    pinyin: 'hzhms huanzhihongmeisu xsn 环酯红霉素干混悬剂',
    brands: ['国产环酯红霉素干混悬剂 (125mg/袋，儿科主流)', '国产环酯红霉素片 (250mg/片)', 'Davercin (原研)'],
    category: 'macrolide',
    isDomesticFeatured: true,
    hasNicu: false,
    defaultRoute: 'PO',
    spectrum: ['肺炎支原体(敏感株，注意中国高耐药!)', '肺炎衣原体', '化脓性链球菌(青霉素过敏且药敏敏感)', '敏感金葡菌'],
    ageRestrictions: [
      { maxAgeDays: 28, level: 'caution', message: '⚠️ 新生儿 (<4周龄) 慎用：属红霉素环碳酸酯衍生物，新生儿使用大环内酯需警惕肥厚性幽门狭窄 (IHPS) 风险（新生儿衣原体/百日咳优先选阿奇霉素）。' }
    ],
    calcRules: {
      standard: {
        basis: 'per_day',
        minMgKg: 15,
        maxMgKg: 30,
        dosesPerDay: 2,
        maxSingleMg: 500,
        maxDailyMg: 1000,
        freqText: 'q12h 餐前服用 (首剂 15 mg/kg，随后 7.5–15 mg/kg q12h；成人上限 500 mg q12h)',
        route: 'PO',
        evidence: 'L1',
        note: '耐酸且肺组织浓度高于普通红霉素，胃肠刺激较轻；常规 15–30 mg/kg/日分 2 次'
      }
    },
    formulations: [
      { name: '国产环酯红霉素干混悬剂 (125 mg / 袋)', origin: '国产', spec: '125 mg / 袋', mgPerUnit: 125, unitLabel: '袋', tip: '餐前温水冲服，每日仅需服 2 次，儿科门诊依从性好' },
      { name: '国产环酯红霉素片 (250 mg / 片)', origin: '国产', spec: '250 mg / 片', mgPerUnit: 250, unitLabel: '片' }
    ],
    evidenceDosing: {
      l1: 'NMPA 环酯红霉素干混悬剂/片说明书：儿童按体重首剂 15 mg/kg，以后每 12 小时 7.5–15 mg/kg（即一日 15–30 mg/kg 分 2 次口服，每日上限 1 g）；一般疗程 5–10 天。',
      l2: '《热病》未收录（波兰原研、中国儿科门诊高频使用的红霉素 11,12-环碳酸酯衍生物）。',
      l3: '中国儿童 MPP 指南：属 14 元环大环内酯类，与阿奇霉素对 23S rRNA 突变耐药肺炎支原体 (MRMP) 存在完全交叉耐药，用药 48–72h 持续高热不退应及时切换【多西环素】！'
    },
    renal: [
      { key: 'normal', label: '所有 eGFR 分级', level: 'safe', text: '主要经肝胆代谢排泄，肾功能不全通常无需调整（肝功能不全慎用）' }
    ],
    administration: '推荐**餐前空腹**服用（吸收最佳、血药及肺组织浓度更高）；胃肠不适明显时可改随餐。',
    safety: '⚠️ ① 与阿奇霉素/红霉素高度交叉耐药（对 MRMP 同样无效）；② 肝功能损害患儿慎用并监测转氨酶；③ 注意 QTc 间期延长及 CYP3A4 药物相互作用。',
    references: ['NMPA 环酯红霉素干混悬剂/片说明书', '国家抗微生物治疗指南(第3版)']
  }
];
