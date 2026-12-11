/**
 * 儿童抗感染精准算量与临床计算引擎
 */

export function calcBedsideSchwartz({ heightCm, scr, scrUnit = 'umol' }) {
  const h = Number(heightCm);
  const s = Number(scr);
  if (!h || h <= 0 || !s || s <= 0) return null;

  const scrMgDl = scrUnit === 'umol' ? s / 88.4 : s;
  const egfr = (0.413 * h) / scrMgDl;
  const rounded = Math.round(egfr * 10) / 10;

  let renalKey = 'normal';
  let stageLabel = '肾功能正常 (eGFR ≥ 50)';
  if (rounded < 10) {
    renalKey = 'egfr_lt_10';
    stageLabel = '重度肾功能不全 (eGFR < 10)';
  } else if (rounded < 30) {
    renalKey = 'egfr_10_30';
    stageLabel = '中重度肾功能减退 (eGFR 10–29)';
  } else if (rounded < 50) {
    renalKey = 'egfr_30_50';
    stageLabel = '轻中度肾功能减退 (eGFR 30–49)';
  }

  return {
    egfr: rounded,
    scrMgDl: Math.round(scrMgDl * 100) / 100,
    renalKey,
    stageLabel
  };
}

export function getPatientAgeInfo(patient) {
  const mode = patient.ageMode || 'child';
  if (mode === 'neonate') {
    const ga = Number(patient.gaWeeks) || 38;
    const pna = Number(patient.pnaDays) || 5;
    const pma = ga + pna / 7;
    return {
      isNeonate: true,
      ageDays: pna,
      ageMonths: pna / 30,
      ageYears: pna / 365,
      gaWeeks: ga,
      pnaDays: pna,
      pmaWeeks: Math.round(pma * 10) / 10,
      label: `新生儿 GA ${ga}周 / PNA ${pna}天`
    };
  }
  if (mode === 'infant') {
    const m = Number(patient.ageMonths) || 6;
    return {
      isNeonate: false,
      ageDays: m * 30,
      ageMonths: m,
      ageYears: m / 12,
      label: `${m}月龄`
    };
  }
  const y = Number(patient.ageYears) || 3;
  return {
    isNeonate: false,
    ageDays: y * 365,
    ageMonths: y * 12,
    ageYears: y,
    label: `${y}岁`
  };
}

export function formatDoseMg(mg) {
  if (mg == null || Number.isNaN(mg)) return '-';
  if (mg >= 1000) {
    const g = mg / 1000;
    return `${Number(g.toFixed(2))} g (${Math.round(mg)} mg)`;
  }
  if (mg >= 100) return `${Math.round(mg)} mg`;
  if (mg >= 10) return `${Number(mg.toFixed(1))} mg`;
  return `${Number(mg.toFixed(2))} mg`;
}

export function formatRangeMg(minMg, maxMg) {
  if (minMg == null) return '-';
  if (maxMg == null || Math.abs(maxMg - minMg) < 0.01) {
    return formatDoseMg(minMg);
  }
  const fmt = (v) => (v >= 1000 ? `${Number((v / 1000).toFixed(2))} g` : `${v >= 100 ? Math.round(v) : Number(v.toFixed(1))} mg`);
  return `${fmt(minMg)} – ${fmt(maxMg)}`;
}

/**
 * 根据患儿当前参数（体重、年龄/新生儿GA+PNA、病情严重度）计算药品精准剂量
 */
export function calculatePediatricDose(drug, patient) {
  const weight = Number(patient.weightKg) || 15;
  const ageInfo = getPatientAgeInfo(patient);
  const severity = patient.severity || 'standard';

  const alerts = [];
  let activeRule = null;
  let ruleSourceLabel = '';

  // 1. 检查年龄红线警示
  if (drug.ageRestrictions) {
    for (const res of drug.ageRestrictions) {
      if (res.maxAgeDays != null && ageInfo.ageDays <= res.maxAgeDays) {
        alerts.push({ level: res.level || 'danger', text: res.message });
      } else if (res.maxAgeYears != null && ageInfo.ageYears < res.maxAgeYears) {
        alerts.push({ level: res.level || 'caution', text: res.message });
      }
    }
  }

  // 2. 选择匹配的剂量规则
  if (ageInfo.isNeonate && drug.nicuCalc && drug.nicuCalc.length > 0) {
    // 匹配新生儿 GA / PNA 规则
    const matched = drug.nicuCalc.find((r) => {
      const gaOk =
        (r.minGa == null || ageInfo.gaWeeks >= r.minGa) &&
        (r.maxGa == null || ageInfo.gaWeeks <= r.maxGa);
      const pnaOk =
        (r.minPna == null || ageInfo.pnaDays >= r.minPna) &&
        (r.maxPna == null || ageInfo.pnaDays <= r.maxPna);
      const wtOk =
        (r.minWt == null || weight >= r.minWt) &&
        (r.maxWt == null || weight <= r.maxWt);
      return gaOk && pnaOk && wtOk;
    });
    activeRule = matched || drug.nicuCalc[drug.nicuCalc.length - 1];
    ruleSourceLabel = `NICU 新生儿分档 (${activeRule.label || 'GA/PNA匹配'})`;
  } else if (drug.calcRules) {
    if (severity === 'cns' && drug.calcRules.cns) {
      activeRule = drug.calcRules.cns;
      ruleSourceLabel = 'CNS / 化脓性脑膜炎高剂量方案';
    } else if ((severity === 'severe' || severity === 'cns') && drug.calcRules.severe) {
      activeRule = drug.calcRules.severe;
      ruleSourceLabel = severity === 'cns' ? '重症方案（无专用CNS档，参考重症）' : '重症 / PICU 方案';
    } else if (drug.calcRules.standard) {
      activeRule = drug.calcRules.standard;
      ruleSourceLabel = '常规门诊/病房方案';
    }
  }

  // 特殊固定体重分段药物（如奥司他韦、玛巴洛沙韦）
  if (drug.weightBandRules && !ageInfo.isNeonate) {
    const band = drug.weightBandRules.find((b) => {
      const ageOk = (b.minAgeYears == null || ageInfo.ageYears >= b.minAgeYears) &&
                    (b.maxAgeYears == null || ageInfo.ageYears < b.maxAgeYears);
      const wtOk = (b.minWt == null || weight >= b.minWt) &&
                   (b.maxWt == null || weight <= b.maxWt);
      return ageOk && wtOk;
    });
    if (band) {
      return {
        isWeightBand: true,
        ruleSourceLabel: band.label,
        evidence: band.evidence || 'L1',
        route: band.route || drug.defaultRoute || 'PO',
        freqText: band.freqText,
        singleText: band.singleText,
        dailyText: band.dailyText,
        capped: false,
        alerts,
        formulationHints: computeFormulationHints(drug.formulations, band.singleMg, band.singleMg),
        note: band.note || ''
      };
    }
  }

  if (!activeRule) {
    return {
      unavailable: true,
      alerts,
      note: '该药品当前年龄/状态下无自动算量公式，请查阅下方说明书及指南详情。'
    };
  }

  const dosesPerDay = activeRule.dosesPerDay || 1;
  let singleMin = 0;
  let singleMax = 0;
  let dailyMin = 0;
  let dailyMax = 0;

  if (activeRule.basis === 'per_dose') {
    singleMin = weight * activeRule.minMgKg;
    singleMax = weight * (activeRule.maxMgKg ?? activeRule.minMgKg);
    dailyMin = singleMin * dosesPerDay;
    dailyMax = singleMax * dosesPerDay;
  } else {
    // 默认 per_day
    dailyMin = weight * activeRule.minMgKg;
    dailyMax = weight * (activeRule.maxMgKg ?? activeRule.minMgKg);
    singleMin = dailyMin / dosesPerDay;
    singleMax = dailyMax / dosesPerDay;
  }

  let capped = false;
  const capNotes = [];

  if (activeRule.maxSingleMg != null) {
    if (singleMin > activeRule.maxSingleMg) {
      singleMin = activeRule.maxSingleMg;
      capped = true;
    }
    if (singleMax > activeRule.maxSingleMg) {
      singleMax = activeRule.maxSingleMg;
      capped = true;
      capNotes.push(`单次已达上限 ${formatDoseMg(activeRule.maxSingleMg)}`);
    }
    dailyMin = singleMin * dosesPerDay;
    dailyMax = singleMax * dosesPerDay;
  }

  if (activeRule.maxDailyMg != null) {
    if (dailyMin > activeRule.maxDailyMg) {
      dailyMin = activeRule.maxDailyMg;
      singleMin = dailyMin / dosesPerDay;
      capped = true;
    }
    if (dailyMax > activeRule.maxDailyMg) {
      dailyMax = activeRule.maxDailyMg;
      singleMax = dailyMax / dosesPerDay;
      capped = true;
      capNotes.push(`每日总量已达上限 ${formatDoseMg(activeRule.maxDailyMg)}`);
    }
  }

  if (capped) {
    alerts.unshift({
      level: 'caution',
      text: `⚠️ 封顶保护触发：${capNotes.join('，')}（大体重儿童不得超过成人常规最大剂量）`
    });
  }

  if (patient.renalKey && patient.renalKey !== 'normal') {
    alerts.push({
      level: 'caution',
      text: `⚠️ 当前患儿存在肾功能减退 (${patient.renalKey})，请核对下方「肾功能调整」模块进行减量或延长给药间隔！`
    });
  }

  return {
    unavailable: false,
    ruleSourceLabel,
    evidence: activeRule.evidence || 'L1',
    route: activeRule.route || drug.defaultRoute || 'IV/PO',
    freqText: activeRule.freqText || `${dosesPerDay}次/日`,
    formulaText: activeRule.basis === 'per_dose'
      ? `${activeRule.minMgKg}${activeRule.maxMgKg && activeRule.maxMgKg !== activeRule.minMgKg ? '–' + activeRule.maxMgKg : ''} mg/kg/次 · ${activeRule.freqText}`
      : `${activeRule.minMgKg}${activeRule.maxMgKg && activeRule.maxMgKg !== activeRule.minMgKg ? '–' + activeRule.maxMgKg : ''} mg/kg/日 · ${activeRule.freqText}`,
    singleMin,
    singleMax,
    dailyMin,
    dailyMax,
    singleText: formatRangeMg(singleMin, singleMax),
    dailyText: formatRangeMg(dailyMin, dailyMax),
    capped,
    alerts,
    formulationHints: computeFormulationHints(drug.formulations, singleMin, singleMax),
    note: activeRule.note || ''
  };
}

function computeFormulationHints(formulations, singleMinMg, singleMaxMg) {
  if (!formulations || !formulations.length || !singleMinMg) return [];
  const results = [];
  for (const f of formulations) {
    if (f.mgPerMl) {
      const minMl = singleMinMg / f.mgPerMl;
      const maxMl = (singleMaxMg || singleMinMg) / f.mgPerMl;
      const mlText = Math.abs(maxMl - minMl) < 0.05
        ? `${Number(minMl.toFixed(1))} mL / 次`
        : `${Number(minMl.toFixed(1))} – ${Number(maxMl.toFixed(1))} mL / 次`;
      results.push({
        name: f.name,
        origin: f.origin,
        spec: f.spec,
        calcResult: mlText,
        tip: f.tip || ''
      });
    } else if (f.mgPerUnit) {
      const minU = singleMinMg / f.mgPerUnit;
      const maxU = (singleMaxMg || singleMinMg) / f.mgPerUnit;
      const unitLabel = f.unitLabel || '包';
      const uText = Math.abs(maxU - minU) < 0.05
        ? `${Number(minU.toFixed(2))} ${unitLabel} / 次`
        : `${Number(minU.toFixed(2))} – ${Number(maxU.toFixed(2))} ${unitLabel} / 次`;
      results.push({
        name: f.name,
        origin: f.origin,
        spec: f.spec,
        calcResult: uText,
        tip: f.tip || ''
      });
    }
  }
  return results;
}

/**
 * 阿莫西林克拉维酸钾多配比专用换算引擎
 */
export const AMOX_CLAV_FORMULATIONS = [
  {
    id: 'ratio_7_1_susp',
    ratio: '7:1',
    name: '7:1 干混悬剂/颗粒（安美汀 / 国产主流）',
    spec: '228.5 mg/5mL 或 /袋（含阿莫西林 200 mg + 克拉维酸 28.5 mg）',
    amoxPerUnit: 200,
    clavPerUnit: 28.5,
    unitType: '5mL / 袋',
    mlPerUnit: 5,
    dosesPerDay: 2,
    freqText: 'q12h (每日2次)',
    recommendedFor: '门诊中耳炎/鼻窦炎/肺炎常规剂量 (25–45 mg/kg/日) 首选，腹泻率显著低于 4:1'
  },
  {
    id: 'ratio_7_1_457',
    ratio: '7:1',
    name: '7:1 高浓度干混悬剂（安美汀 457）',
    spec: '457 mg/5mL（含阿莫西林 400 mg + 克拉维酸 57 mg）',
    amoxPerUnit: 400,
    clavPerUnit: 57,
    unitType: '5mL',
    mlPerUnit: 5,
    dosesPerDay: 2,
    freqText: 'q12h (每日2次)',
    recommendedFor: '大龄儿童常规剂量，单次服药体积减半，依从性更好'
  },
  {
    id: 'ratio_14_1_es',
    ratio: '14:1',
    name: '14:1 高剂量专用混悬剂（Augmentin ES-600）',
    spec: '642.9 mg/5mL（含阿莫西林 600 mg + 克拉维酸 42.9 mg）',
    amoxPerUnit: 600,
    clavPerUnit: 42.9,
    unitType: '5mL',
    mlPerUnit: 5,
    dosesPerDay: 2,
    freqText: 'q12h (每日2次)',
    recommendedFor: '耐药肺炎链球菌 (PRSP) 急性中耳炎/CAP 高剂量 (80–90 mg/kg/日) 专用！确保克拉维酸不超标'
  },
  {
    id: 'ratio_4_1_susp',
    ratio: '4:1',
    name: '4:1 干混悬剂/颗粒（国产常见 156.25 mg）',
    spec: '156.25 mg/袋或/5mL（含阿莫西林 125 mg + 克拉维酸 31.25 mg）',
    amoxPerUnit: 125,
    clavPerUnit: 31.25,
    unitType: '袋 / 5mL',
    mlPerUnit: 5,
    dosesPerDay: 3,
    freqText: 'q8h (每日3次)',
    recommendedFor: '仅适合低剂量 (20–40 mg/kg/日)；切勿用于 80–90 mg/kg/日高剂量方案（克拉维酸必超标！）'
  },
  {
    id: 'ratio_2_1_tab',
    ratio: '2:1',
    name: '2:1 片剂/分散片（国产 375 mg）',
    spec: '375 mg/片（含阿莫西林 250 mg + 克拉维酸 125 mg）',
    amoxPerUnit: 250,
    clavPerUnit: 125,
    unitType: '片',
    mlPerUnit: null,
    dosesPerDay: 3,
    freqText: 'q8h (每日3次)',
    recommendedFor: '⚠️ 克拉维酸比例极高，仅限大龄儿童/成人低剂量，极易腹泻，儿科不推荐高剂量使用'
  }
];

export function calcAmoxClav(weightKg, formulationId, targetAmoxMgKgDay) {
  const w = Number(weightKg) || 15;
  const f = AMOX_CLAV_FORMULATIONS.find((x) => x.id === formulationId) || AMOX_CLAV_FORMULATIONS[0];
  const targetDailyAmox = Math.min(w * targetAmoxMgKgDay, 4000); // 每日阿莫西林封顶 4000mg (高剂量) 或 1750mg
  const singleAmox = targetDailyAmox / f.dosesPerDay;

  const unitsPerDose = singleAmox / f.amoxPerUnit;
  const singleClav = unitsPerDose * f.clavPerUnit;
  const dailyClav = singleClav * f.dosesPerDay;
  const clavMgKgDay = dailyClav / w;

  const clavOverLimit = clavMgKgDay > 10.0;
  const mlPerDose = f.mlPerUnit ? unitsPerDose * f.mlPerUnit : null;

  return {
    formulation: f,
    weightKg: w,
    targetAmoxMgKgDay,
    dailyAmoxMg: Math.round(targetDailyAmox),
    singleAmoxMg: Math.round(singleAmox),
    dailyClavMg: Math.round(dailyClav * 10) / 10,
    singleClavMg: Math.round(singleClav * 10) / 10,
    clavMgKgDay: Number(clavMgKgDay.toFixed(2)),
    clavOverLimit,
    unitsPerDose: Number(unitsPerDose.toFixed(2)),
    mlPerDose: mlPerDose != null ? Number(mlPerDose.toFixed(1)) : null,
    capped: w * targetAmoxMgKgDay > 4000
  };
}
