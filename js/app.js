import {
  ALL_DRUGS,
  CATEGORIES,
  RENAL_OPTIONS,
  SEVERITY_OPTIONS,
  getDrugById
} from './data/index.js';
import { PATHOGENS, PATHOGEN_CATEGORIES } from './data/pathogens.js';
import {
  MRMP_DECISION_STEPS,
  SKIN_TEST_RULES,
  R1_CROSS_ALLERGY,
  EMPIRIC_SYNDROMES
} from './data/clinical-tools.js';
import {
  getFavorites,
  toggleFavorite,
  getRecent,
  addRecent,
  getDrugNote,
  saveDrugNote,
  getAllNotes,
  getTheme,
  setTheme,
  getPatientState,
  savePatientState,
  resetPatientState,
  exportUserData,
  importUserData
} from './storage.js';
import {
  calcBedsideSchwartz,
  getPatientAgeInfo,
  calculatePediatricDose,
  AMOX_CLAV_FORMULATIONS,
  calcAmoxClav
} from './calculators.js';

const state = {
  tab: 'drugs', // 'drugs' | 'pathogens' | 'calc' | 'saved'
  selectedDrugId: null,
  searchQuery: '',
  category: 'all',
  pathogenQuery: '',
  pathogenCategory: 'all',
  toolTab: 'patient', // 'patient' | 'amoxclav' | 'mrmp' | 'skintest' | 'empiric'
  amoxClavFormId: 'ratio_7_1_susp',
  amoxClavTarget: 45,
  patient: getPatientState(),
  favorites: getFavorites(),
  recent: getRecent(),
  deferredInstallPrompt: null
};

const els = {
  main: document.getElementById('main-content'),
  btnBack: document.getElementById('btn-back'),
  headerTitle: document.getElementById('header-title'),
  headerSubtitle: document.getElementById('header-subtitle'),
  btnTheme: document.getElementById('btn-theme'),
  btnInstall: document.getElementById('btn-install'),
  patientBanner: document.getElementById('global-patient-banner'),
  patientText: document.getElementById('global-patient-text'),
  btnEditPatient: document.getElementById('btn-edit-patient'),
  btnResetPatient: document.getElementById('btn-reset-patient'),
  navItems: document.querySelectorAll('.nav-item'),
  toast: document.getElementById('toast')
};

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatRichText(str) {
  return escapeHtml(str).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2200);
}

function applyTheme() {
  const pref = getTheme();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = pref === 'dark' || (pref === 'auto' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

function evidenceBadge(code) {
  if (code === 'L1') return '<span class="badge badge-l1">L1 说明书</span>';
  if (code === 'L2') return '<span class="badge badge-l2">L2 热病</span>';
  return '<span class="badge badge-l3">L3 指南共识</span>';
}

function categoryBadge(drug) {
  if (drug.category === 'antifungal') return '<span class="badge badge-antifungal">抗真菌</span>';
  if (drug.category === 'antiviral') return '<span class="badge badge-antiviral">抗病毒</span>';
  const cat = CATEGORIES.find((c) => c.id === drug.category);
  return `<span class="badge badge-primary">${escapeHtml(cat ? cat.label : drug.category)}</span>`;
}

function updateGlobalPatientBanner() {
  const p = state.patient;
  const ageInfo = getPatientAgeInfo(p);
  const sev = SEVERITY_OPTIONS.find((s) => s.key === p.severity) || SEVERITY_OPTIONS[0];
  const ren = RENAL_OPTIONS.find((r) => r.key === p.renalKey) || RENAL_OPTIONS[0];

  const parts = [`${p.weightKg} kg`, ageInfo.label, sev.short];
  if (p.renalKey !== 'normal') {
    parts.push(`${ren.short}${p.egfrValue ? ` (${p.egfrValue})` : ''}`);
  }

  els.patientText.textContent = `患儿：${parts.join(' · ')}`;
  const isAlert = ageInfo.isNeonate || p.severity !== 'standard' || p.renalKey !== 'normal';
  els.patientBanner.classList.toggle('is-alert', isAlert);
}

function updateHeader() {
  if (state.selectedDrugId) {
    const drug = getDrugById(state.selectedDrugId);
    els.btnBack.classList.remove('hidden');
    els.headerTitle.textContent = drug ? drug.name : '药品详情';
    els.headerSubtitle.textContent = drug ? drug.englishName : '';
  } else {
    els.btnBack.classList.add('hidden');
    els.headerTitle.textContent = '儿童病原体与抗感染用药参考查询软件';
    els.headerSubtitle.textContent = 'V1.0 · 说明书 · 热病 · 指南共识 · 精准算量';
  }
  els.navItems.forEach((btn) => {
    btn.classList.toggle('active', !state.selectedDrugId && btn.dataset.tab === state.tab);
  });
  updateGlobalPatientBanner();
}

function openDrug(drugId) {
  const drug = getDrugById(drugId);
  if (!drug) return;
  state.selectedDrugId = drugId;
  state.recent = addRecent(drugId);
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function filterDrugs() {
  const q = state.searchQuery.trim().toLowerCase();
  return ALL_DRUGS.filter((drug) => {
    if (state.category === 'domestic') {
      if (!drug.isDomesticFeatured) return false;
    } else if (state.category === 'nicu') {
      if (!drug.hasNicu) return false;
    } else if (state.category !== 'all') {
      if (drug.category !== state.category) return false;
    }
    if (!q) return true;
    const haystack = [
      drug.name,
      drug.englishName,
      drug.pinyin,
      ...(drug.brands || []),
      ...(drug.spectrum || [])
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}

function renderDrugCard(drug) {
  const isFav = state.favorites.includes(drug.id);
  const calc = calculatePediatricDose(drug, state.patient);
  const hasDanger = calc.alerts && calc.alerts.some((a) => a.level === 'danger');
  const hasCaution = calc.alerts && calc.alerts.some((a) => a.level === 'caution');
  const stripClass = hasDanger ? 'alert-danger' : hasCaution ? 'alert-caution' : '';

  let liveText = '';
  if (hasDanger) {
    liveText = '🚨 当前年龄/状态存在红线警示，点击核对';
  } else if (calc.unavailable) {
    liveText = '点击查看说明书/指南推荐剂量';
  } else {
    liveText = `<span class="drug-live-dose">${escapeHtml(calc.singleText)} / 次</span> · ${escapeHtml(calc.freqText.split('(')[0].trim())}`;
  }

  return `
    <article class="drug-card" data-drug-id="${drug.id}">
      <div class="drug-card-head">
        <div style="min-width:0;flex:1;">
          <h3 class="drug-name">${escapeHtml(drug.name)}</h3>
          <div class="drug-en">${escapeHtml(drug.englishName)}</div>
          <div class="drug-brands">${escapeHtml((drug.brands || []).join(' / '))}</div>
        </div>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${drug.id}" aria-label="收藏">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </button>
      </div>
      <div class="drug-badges">
        ${categoryBadge(drug)}
        ${drug.hasNicu ? '<span class="badge badge-nicu">NICU分档</span>' : ''}
        ${drug.isDomesticFeatured ? '<span class="badge badge-domestic">国产/配比重点</span>' : ''}
        ${!calc.unavailable && calc.evidence ? evidenceBadge(calc.evidence) : ''}
      </div>
      <div class="drug-live-strip ${stripClass}">
        <div style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${liveText}</div>
        <span style="flex-shrink:0;font-weight:700;">详情 ›</span>
      </div>
    </article>
  `;
}

function renderDrugsTab() {
  const drugs = filterDrugs();
  const p = state.patient;

  return `
    <div class="search-box">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="drug-search" class="search-input" type="search" placeholder="搜药名/拼音/原研或国产名（如 安美汀、可威、多西环素）" value="${escapeHtml(state.searchQuery)}" />
      ${state.searchQuery ? '<button id="btn-clear-search" class="search-clear" aria-label="清空">×</button>' : ''}
    </div>

    <div class="quick-peds-card">
      <div class="quick-peds-top">
        <span class="quick-peds-title">⚡ 实时算量患儿参数（全站联动）</span>
        <button id="btn-goto-full-patient" class="link-btn" style="color:var(--primary);">新生儿GA/eGFR设置 ›</button>
      </div>
      <div class="quick-peds-grid">
        <div class="mini-field">
          <label for="quick-weight">体重 (kg)</label>
          <input id="quick-weight" type="number" step="0.1" min="0.5" max="120" value="${escapeHtml(p.weightKg)}" />
        </div>
        <div class="mini-field">
          <label for="quick-age-mode">年龄分段</label>
          <select id="quick-age-mode">
            <option value="child" ${p.ageMode === 'child' ? 'selected' : ''}>儿童 (${p.ageYears}岁)</option>
            <option value="infant" ${p.ageMode === 'infant' ? 'selected' : ''}>婴儿 (${p.ageMonths}月)</option>
            <option value="neonate" ${p.ageMode === 'neonate' ? 'selected' : ''}>NICU新生儿</option>
          </select>
        </div>
        <div class="mini-field">
          <label for="quick-severity">感染程度</label>
          <select id="quick-severity">
            <option value="standard" ${p.severity === 'standard' ? 'selected' : ''}>常规感染</option>
            <option value="severe" ${p.severity === 'severe' ? 'selected' : ''}>重症/PICU</option>
            <option value="cns" ${p.severity === 'cns' ? 'selected' : ''}>CNS 脑膜炎</option>
          </select>
        </div>
      </div>
    </div>

    <div class="chip-row" id="category-chips">
      ${CATEGORIES.map((c) => `
        <button class="chip ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${escapeHtml(c.label)}</button>
      `).join('')}
    </div>

    <div class="section-meta">
      <span>共 ${drugs.length} 种抗感染药物（已按 ${p.weightKg} kg 实时算量）</span>
      <span>L1说明书 › L2热病 › L3指南</span>
    </div>

    <div class="drug-list">
      ${drugs.length ? drugs.map(renderDrugCard).join('') : '<div class="empty-state">未找到匹配药品，请尝试其他关键词或切换分类。</div>'}
    </div>

    <div class="disclaimer-box">
      ⚕️ 仅供儿科医师、临床药师及医护专业人员参考。儿童个体差异显著，临床处方请务必核对最新 NMPA 药品说明书、本院制剂规格及患儿肝肾功能与过敏史。
    </div>
  `;
}

function renderDrugDetail(drug) {
  const isFav = state.favorites.includes(drug.id);
  const p = state.patient;
  const ageInfo = getPatientAgeInfo(p);
  const calc = calculatePediatricDose(drug, p);
  const note = getDrugNote(drug.id);

  const alertsHtml = (calc.alerts || []).map((a) => `
    <div class="alert-box ${a.level}">${escapeHtml(a.text)}</div>
  `).join('');

  const formulationsHtml = (calc.formulationHints && calc.formulationHints.length)
    ? calc.formulationHints.map((f) => `
      <div class="formulation-item">
        <div class="formulation-top">
          <span class="formulation-name">${escapeHtml(f.name)}</span>
          <span class="formulation-calc">${escapeHtml(f.calcResult)}</span>
        </div>
        <div class="formulation-spec">
          <span class="badge ${f.origin.includes('原研') ? 'badge-primary' : 'badge-domestic'}" style="margin-right:5px;">${escapeHtml(f.origin)}</span>
          规格：${escapeHtml(f.spec)}
          ${f.tip ? `<div style="margin-top:3px;color:var(--caution-text);font-weight:600;">💡 ${escapeHtml(f.tip)}</div>` : ''}
        </div>
      </div>
    `).join('')
    : (drug.formulations || []).map((f) => `
      <div class="formulation-item">
        <div class="formulation-top">
          <span class="formulation-name">${escapeHtml(f.name)}</span>
          <span class="badge ${f.origin.includes('原研') ? 'badge-primary' : 'badge-domestic'}">${escapeHtml(f.origin)}</span>
        </div>
        <div class="formulation-spec">规格：${escapeHtml(f.spec)} ${f.tip ? `· ${escapeHtml(f.tip)}` : ''}</div>
      </div>
    `).join('');

  const specialShortcut = drug.id === 'amox-clav'
    ? `<button id="btn-jump-amoxclav" class="btn-primary" style="margin-top:10px;">🧪 打开 7:1 / 4:1 / 14:1 多配比防腹泻换算器</button>`
    : (drug.id === 'doxycycline' || drug.id === 'azithromycin' || drug.id === 'levofloxacin')
      ? `<button id="btn-jump-mrmp" class="btn-primary" style="margin-top:10px;">🧬 查看中国耐药肺炎支原体 (MRMP) 决策树</button>`
      : '';

  return `
    <section class="detail-hero">
      <div class="drug-card-head">
        <div>
          <h2 class="drug-name" style="font-size:20px;">${escapeHtml(drug.name)}</h2>
          <div class="drug-en">${escapeHtml(drug.englishName)}</div>
          <div class="drug-brands">原研 / 国产常见：${escapeHtml((drug.brands || []).join(' · '))}</div>
        </div>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${drug.id}" aria-label="收藏">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </button>
      </div>
      <div class="drug-badges" style="margin-top:10px;">
        ${categoryBadge(drug)}
        ${drug.hasNicu ? '<span class="badge badge-nicu">支持 NICU 分档</span>' : ''}
        ${(drug.spectrum || []).map((s) => `<span class="badge" style="background:var(--surface-alt);border:1px solid var(--border);color:var(--text-muted);">${escapeHtml(s)}</span>`).join('')}
      </div>
    </section>

    <!-- 实时精准算量盒 -->
    <section class="calc-result-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:14.5px;color:var(--primary-soft-text);">🎯 当前患儿精准剂量计算 (${p.weightKg} kg · ${escapeHtml(ageInfo.label)})</strong>
        ${!calc.unavailable && calc.evidence ? evidenceBadge(calc.evidence) : ''}
      </div>
      ${calc.unavailable ? `
        <div class="alert-box caution">${escapeHtml(calc.note)}</div>
      ` : `
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;">
          匹配方案：<strong>${escapeHtml(calc.ruleSourceLabel)}</strong> ${calc.formulaText ? `（${escapeHtml(calc.formulaText)}）` : ''}
        </div>
        <div class="calc-result-grid">
          <div class="calc-metric">
            <div class="calc-metric-label">单次给药剂量 (${escapeHtml(calc.route)})</div>
            <div class="calc-metric-val">${escapeHtml(calc.singleText)}</div>
          </div>
          <div class="calc-metric">
            <div class="calc-metric-label">每日总剂量</div>
            <div class="calc-metric-val">${escapeHtml(calc.dailyText)}</div>
          </div>
        </div>
        <div style="margin-top:8px;font-size:13px;font-weight:700;color:var(--text);">
          ⏱️ 给药频次：${escapeHtml(calc.freqText)}
        </div>
        ${calc.note ? `<div style="margin-top:4px;font-size:12.5px;color:var(--text-muted);">📝 ${escapeHtml(calc.note)}</div>` : ''}
      `}
      ${alertsHtml}
      ${specialShortcut}
    </section>

    <!-- 原研/国产市售制剂实操换算 -->
    <section class="detail-card">
      <h3 class="detail-card-title">
        <span>💊 原研 / 国产常见规格与单次用量换算</span>
      </h3>
      ${formulationsHtml}
    </section>

    <!-- 循证优先级对照 (L1 说明书 -> L2 热病 -> L3 指南共识) -->
    <section class="detail-card">
      <h3 class="detail-card-title">📚 循证依据分层对照</h3>
      <div class="evidence-block">
        <div class="evidence-head">${evidenceBadge('L1')} <span>药品说明书（首选依据）</span></div>
        <p class="evidence-body">${formatRichText(drug.evidenceDosing.l1)}</p>
      </div>
      <div class="evidence-block">
        <div class="evidence-head">${evidenceBadge('L2')} <span>《热病》Sanford Guide / Neofax</span></div>
        <p class="evidence-body">${formatRichText(drug.evidenceDosing.l2)}</p>
      </div>
      <div class="evidence-block">
        <div class="evidence-head">${evidenceBadge('L3')} <span>专家指南与国内共识</span></div>
        <p class="evidence-body">${formatRichText(drug.evidenceDosing.l3)}</p>
      </div>
    </section>

    <!-- NICU 新生儿分档 (如有) -->
    ${drug.nicuCalc && drug.nicuCalc.length ? `
      <section class="detail-card">
        <h3 class="detail-card-title">
          <span>👶 NICU 新生儿按胎龄 (GA) / 日龄 (PNA) 精细分档</span>
          <span class="badge badge-nicu">NICU</span>
        </h3>
        <div class="tier-list">
          ${drug.nicuCalc.map((r) => `
            <div class="tier-row ${ageInfo.isNeonate && calc.ruleSourceLabel && calc.ruleSourceLabel.includes(r.label) ? 'is-active' : ''}">
              <div class="tier-head">
                <span>${escapeHtml(r.label)}</span>
                ${evidenceBadge(r.evidence || 'L2')}
              </div>
              <div class="tier-body">
                <strong>${r.minMgKg}${r.maxMgKg && r.maxMgKg !== r.minMgKg ? '–' + r.maxMgKg : ''} mg/kg/次 · ${escapeHtml(r.freqText)}</strong>
                ${r.note ? `<div style="margin-top:2px;">💡 ${escapeHtml(r.note)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <!-- 肾功能调整 -->
    <section class="detail-card">
      <h3 class="detail-card-title">
        <span>🩺 儿童肾功能减退调整 (eGFR)</span>
      </h3>
      <div class="tier-list">
        ${(drug.renal || []).map((r) => `
          <div class="tier-row ${p.renalKey === r.key ? 'is-active' : ''}">
            <div class="tier-head">
              <span>${escapeHtml(r.label)}</span>
              <span class="badge badge-${r.level}">${r.level === 'safe' ? '常规' : r.level === 'danger' ? '高危/慎用' : '需调整'}</span>
            </div>
            <div class="tier-body">${escapeHtml(r.text)}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- 给药方法与安全红线 -->
    <section class="detail-card">
      <h3 class="detail-card-title">⚠️ 给药细节与儿童安全红线</h3>
      <div style="font-size:13.5px;margin-bottom:8px;"><strong>配制与给药：</strong>${formatRichText(drug.administration)}</div>
      <div class="alert-box caution" style="margin-top:0;">${formatRichText(drug.safety)}</div>
    </section>

    <!-- 个人/科室备注 -->
    <section class="detail-card">
      <h3 class="detail-card-title">📝 本院规格 / 个人备注（仅本地保存）</h3>
      <div class="form-field">
        <textarea id="drug-note-input" rows="3" placeholder="例如：本院药房阿莫西林克拉维酸钾为国产 7:1 228.5mg/袋...">${escapeHtml(note)}</textarea>
      </div>
      <div class="btn-row">
        <button id="btn-save-note" class="btn-primary">保存备注</button>
      </div>
    </section>

    <!-- 参考文献 -->
    <section class="detail-card">
      <h3 class="detail-card-title">📖 参考文献与依据</h3>
      <ul class="ref-list">
        ${(drug.references || []).map((ref) => `<li>${escapeHtml(ref)}</li>`).join('')}
      </ul>
    </section>
  `;
}

function renderPathogensTab() {
  const q = state.pathogenQuery.trim().toLowerCase();
  const list = PATHOGENS.filter((item) => {
    if (state.pathogenCategory !== 'all' && item.category !== state.pathogenCategory) return false;
    if (!q) return true;
    const hay = `${item.name} ${item.englishName} ${item.keywords} ${item.sites} ${item.firstLine}`.toLowerCase();
    return hay.includes(q);
  });

  return `
    <div class="search-box">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="pathogen-search" class="search-input" type="search" placeholder="搜病原体或感染部位（如 支原体、百日咳、中耳炎、脑膜炎、NICU）" value="${escapeHtml(state.pathogenQuery)}" />
      ${state.pathogenQuery ? '<button id="btn-clear-pathogen" class="search-clear" aria-label="清空">×</button>' : ''}
    </div>

    <div class="chip-row" id="pathogen-chips">
      ${PATHOGEN_CATEGORIES.map((c) => `
        <button class="chip ${state.pathogenCategory === c.id ? 'active' : ''}" data-pcat="${c.id}">${escapeHtml(c.label)}</button>
      `).join('')}
    </div>

    <div class="section-meta">
      <span>共 ${list.length} 种儿童常见病原体（点击下方药品直接按 ${state.patient.weightKg} kg 算量）</span>
    </div>

    ${list.map((p) => `
      <article class="pathogen-card">
        <div class="drug-card-head">
          <div>
            <h3 class="pathogen-title">${escapeHtml(p.name)}</h3>
            <div class="pathogen-en">${escapeHtml(p.englishName)}</div>
          </div>
          <span class="badge badge-${p.urgency}">${p.urgency === 'danger' ? '重点/高耐药' : p.urgency === 'caution' ? '常见关注' : '经典敏感'}</span>
        </div>
        <div class="pathogen-section">
          <span class="pathogen-label">📍 常见感染部位：</span>${escapeHtml(p.sites)}
        </div>
        <div class="pathogen-section">
          <span class="pathogen-label">🔥 首选方案：</span>${formatRichText(p.firstLine)}
        </div>
        <div class="pathogen-section">
          <span class="pathogen-label">🔄 过敏 / 替代方案：</span>${formatRichText(p.alternatives)}
        </div>
        <div class="alert-box ${p.urgency === 'danger' ? 'danger' : 'caution'}">${formatRichText(p.pitfalls)}</div>
        <div class="drug-link-chips">
          ${(p.drugIds || []).map((id) => {
            const d = getDrugById(id);
            return d ? `<button class="drug-link-chip" data-jump-drug="${d.id}">💊 ${escapeHtml(d.name)} ›</button>` : '';
          }).join('')}
        </div>
      </article>
    `).join('')}
  `;
}

function renderToolsTab() {
  const p = state.patient;
  const egfrRes = calcBedsideSchwartz({ heightCm: p.heightCm, scr: p.scr, scrUnit: p.scrUnit });
  const amoxRes = calcAmoxClav(p.weightKg, state.amoxClavFormId, state.amoxClavTarget);

  let subContent = '';

  if (state.toolTab === 'patient') {
    subContent = `
      <section class="detail-card">
        <h3 class="detail-card-title">👶 患儿基础参数（设置后联动全站精准算量）</h3>
        <div class="form-grid">
          <div class="form-field">
            <label for="pt-weight">体重 (kg)</label>
            <input id="pt-weight" type="number" step="0.1" min="0.4" max="120" value="${escapeHtml(p.weightKg)}" />
          </div>
          <div class="form-field">
            <label for="pt-severity">感染程度 / 部位</label>
            <select id="pt-severity">
              ${SEVERITY_OPTIONS.map((s) => `<option value="${s.key}" ${p.severity === s.key ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field full">
            <label for="pt-age-mode">年龄模式</label>
            <select id="pt-age-mode">
              <option value="child" ${p.ageMode === 'child' ? 'selected' : ''}>儿童（按岁 · ≥1岁）</option>
              <option value="infant" ${p.ageMode === 'infant' ? 'selected' : ''}>婴儿（按月龄 · 1–11月）</option>
              <option value="neonate" ${p.ageMode === 'neonate' ? 'selected' : ''}>NICU 新生儿（按胎龄 GA + 日龄 PNA 精细分档）</option>
            </select>
          </div>
          ${p.ageMode === 'child' ? `
            <div class="form-field full">
              <label for="pt-age-years">年龄（岁）</label>
              <input id="pt-age-years" type="number" step="1" min="1" max="18" value="${escapeHtml(p.ageYears)}" />
            </div>
          ` : p.ageMode === 'infant' ? `
            <div class="form-field full">
              <label for="pt-age-months">月龄（1–11 个月）</label>
              <input id="pt-age-months" type="number" step="1" min="1" max="11" value="${escapeHtml(p.ageMonths)}" />
            </div>
          ` : `
            <div class="form-field">
              <label for="pt-ga">出生胎龄 GA（周）</label>
              <input id="pt-ga" type="number" step="1" min="22" max="42" value="${escapeHtml(p.gaWeeks)}" />
            </div>
            <div class="form-field">
              <label for="pt-pna">生后日龄 PNA（天）</label>
              <input id="pt-pna" type="number" step="1" min="0" max="60" value="${escapeHtml(p.pnaDays)}" />
            </div>
          `}
        </div>
      </section>

      <section class="detail-card">
        <h3 class="detail-card-title">🩺 儿童肾功能 eGFR 计算（Bedside Schwartz 公式）</h3>
        <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:10px;">
          公式：eGFR = 0.413 × 身高(cm) ÷ 血肌酐(mg/dL)，适用于 1–18 岁儿童。
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="pt-height">身高 / 身长 (cm)</label>
            <input id="pt-height" type="number" step="1" min="35" max="195" value="${escapeHtml(p.heightCm)}" />
          </div>
          <div class="form-field">
            <label for="pt-scr-unit">血肌酐单位</label>
            <select id="pt-scr-unit">
              <option value="umol" ${p.scrUnit === 'umol' ? 'selected' : ''}>μmol/L (国内常用)</option>
              <option value="mgdl" ${p.scrUnit === 'mgdl' ? 'selected' : ''}>mg/dL</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="pt-scr">血肌酐数值 (Scr)</label>
            <input id="pt-scr" type="number" step="0.1" min="1" max="2000" value="${escapeHtml(p.scr)}" />
          </div>
        </div>
        ${egfrRes ? `
          <div class="alert-box ${egfrRes.renalKey === 'normal' ? 'safe' : egfrRes.renalKey === 'egfr_lt_10' ? 'danger' : 'caution'}" style="margin-top:10px;">
            估算 eGFR：<strong>${egfrRes.egfr} mL/min/1.73m²</strong>（Scr = ${egfrRes.scrMgDl} mg/dL）· ${escapeHtml(egfrRes.stageLabel)}
          </div>
        ` : ''}
        <div class="btn-row">
          <button id="btn-apply-patient" class="btn-primary">应用患儿参数与 eGFR 到全站药品</button>
        </div>
      </section>
    `;
  } else if (state.toolTab === 'amoxclav') {
    subContent = `
      <section class="detail-card">
        <h3 class="detail-card-title">🧪 阿莫西林克拉维酸钾多配比换算器</h3>
        <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:10px;">
          专门解决 7:1 / 14:1 / 4:1 / 2:1 配比换算与<strong>克拉维酸上限 (≤10 mg/kg/日，防严重腹泻)</strong> 自动核验！
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="ac-weight">患儿体重 (kg)</label>
            <input id="ac-weight" type="number" step="0.1" min="2" max="100" value="${escapeHtml(p.weightKg)}" />
          </div>
          <div class="form-field">
            <label for="ac-target">目标阿莫西林剂量</label>
            <select id="ac-target">
              <option value="25" ${state.amoxClavTarget === 25 ? 'selected' : ''}>25 mg/kg/日 (轻症低剂量)</option>
              <option value="45" ${state.amoxClavTarget === 45 ? 'selected' : ''}>45 mg/kg/日 (常规推荐)</option>
              <option value="80" ${state.amoxClavTarget === 80 ? 'selected' : ''}>80 mg/kg/日 (高剂量抗PRSP)</option>
              <option value="90" ${state.amoxClavTarget === 90 ? 'selected' : ''}>90 mg/kg/日 (AOM/CAP高剂量)</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="ac-form">选择市售制剂配比</label>
            <select id="ac-form">
              ${AMOX_CLAV_FORMULATIONS.map((f) => `
                <option value="${f.id}" ${state.amoxClavFormId === f.id ? 'selected' : ''}>[${f.ratio}] ${escapeHtml(f.name)}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="calc-result-box" style="margin-top:12px;">
          <div style="font-size:13px;font-weight:700;color:var(--primary-soft-text);">
            ${escapeHtml(amoxRes.formulation.name)} · ${escapeHtml(amoxRes.formulation.freqText)}
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">规格：${escapeHtml(amoxRes.formulation.spec)}</div>
          <div class="calc-result-grid">
            <div class="calc-metric">
              <div class="calc-metric-label">单次实操用量</div>
              <div class="calc-metric-val">
                ${amoxRes.mlPerDose != null ? `${amoxRes.mlPerDose} mL` : `${amoxRes.unitsPerDose} ${amoxRes.formulation.unitType}`}
              </div>
              <div style="font-size:11.5px;color:var(--text-subtle);">约 ${amoxRes.unitsPerDose} 份 (${amoxRes.singleAmoxMg} mg 阿莫西林)</div>
            </div>
            <div class="calc-metric">
              <div class="calc-metric-label">每日克拉维酸负荷</div>
              <div class="calc-metric-val" style="color:${amoxRes.clavOverLimit ? 'var(--danger-text)' : 'var(--safe-text)'};">
                ${amoxRes.clavMgKgDay} mg/kg/日
              </div>
              <div style="font-size:11.5px;color:var(--text-subtle);">安全红线 ≤10 mg/kg/日</div>
            </div>
          </div>

          ${amoxRes.clavOverLimit ? `
            <div class="alert-box danger">
              🚨 <strong>克拉维酸严重超标 (${amoxRes.clavMgKgDay} mg/kg/日 > 10 mg/kg/日)！</strong><br/>
              使用当前 ${amoxRes.formulation.ratio} 配比执行 ${amoxRes.targetAmoxMgKgDay} mg/kg/日高剂量极易引发剧烈水样腹泻！请改用 <strong>14:1 (ES-600)</strong>，或采用中国临床巧用方案：<strong>7:1 制剂按 45 mg/kg/日 + 单方阿莫西林颗粒补充 45 mg/kg/日</strong>！
            </div>
          ` : `
            <div class="alert-box safe">
              ✅ 克拉维酸剂量安全 (${amoxRes.clavMgKgDay} mg/kg/日 ≤ 10 mg/kg/日)，胃肠道耐受性良好。
            </div>
          `}
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:8px;">
            💡 临床定位：${escapeHtml(amoxRes.formulation.recommendedFor)}
          </div>
        </div>
      </section>
    `;
  } else if (state.toolTab === 'mrmp') {
    const doxy = getDrugById('doxycycline');
    const azi = getDrugById('azithromycin');
    const levo = getDrugById('levofloxacin');
    const doxyCalc = doxy ? calculatePediatricDose(doxy, p) : null;
    const aziCalc = azi ? calculatePediatricDose(azi, p) : null;

    subContent = `
      <section class="detail-card">
        <h3 class="detail-card-title">🧬 中国儿童耐药肺炎支原体 (MRMP) 临床决策树</h3>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">
          当前患儿 <strong>${p.weightKg} kg · ${escapeHtml(getPatientAgeInfo(p).label)}</strong> 快速剂量参考：
          <div class="calc-result-grid" style="margin-top:6px;">
            <div class="calc-metric">
              <div class="calc-metric-label">多西环素 (MRMP一线)</div>
              <div class="calc-metric-val" style="font-size:15px;">${doxyCalc ? escapeHtml(doxyCalc.singleText) : '-'} q12h</div>
            </div>
            <div class="calc-metric">
              <div class="calc-metric-label">阿奇霉素 (初治试验)</div>
              <div class="calc-metric-val" style="font-size:15px;">${aziCalc ? escapeHtml(aziCalc.singleText) : '-'} qd</div>
            </div>
          </div>
          <div class="drug-link-chips">
            <button class="drug-link-chip" data-jump-drug="doxycycline">💊 多西环素详情 ›</button>
            <button class="drug-link-chip" data-jump-drug="azithromycin">💊 阿奇霉素详情 ›</button>
            <button class="drug-link-chip" data-jump-drug="minocycline">💊 米诺环素 ›</button>
            <button class="drug-link-chip" data-jump-drug="levofloxacin">💊 左氧氟沙星 ›</button>
          </div>
        </div>

        ${MRMP_DECISION_STEPS.map((st) => `
          <div class="evidence-block">
            <div class="evidence-head" style="justify-content:space-between;">
              <span>${escapeHtml(st.stage)}</span>
              <span class="badge badge-${st.level}">${escapeHtml(st.badge)}</span>
            </div>
            <p class="evidence-body" style="font-weight:600;margin-bottom:5px;">${formatRichText(st.summary)}</p>
            <ul class="ref-list">
              ${st.details.map((d) => `<li>${formatRichText(d)}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </section>
    `;
  } else if (state.toolTab === 'skintest') {
    subContent = `
      <section class="detail-card">
        <h3 class="detail-card-title">💉 β-内酰胺类皮试速查（中国 2021 指导原则）</h3>
        <div class="tier-list">
          ${SKIN_TEST_RULES.map((r) => `
            <div class="tier-row">
              <div class="tier-head">
                <span>${escapeHtml(r.drugClass)}</span>
                <span class="badge badge-${r.level}">${escapeHtml(r.needTest)}</span>
              </div>
              <div class="tier-body">${formatRichText(r.rule)}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="detail-card">
        <h3 class="detail-card-title">🧬 青霉素与头孢菌素 R1 侧链交叉过敏速查表</h3>
        <table class="info-table">
          <thead>
            <tr>
              <th style="width:36%;">R1 侧链分组</th>
              <th>临床替代建议</th>
            </tr>
          </thead>
          <tbody>
            ${R1_CROSS_ALLERGY.map((row) => `
              <tr>
                <td>
                  <strong>${escapeHtml(row.group)}</strong>
                  <div style="font-size:11.5px;color:var(--text-subtle);margin-top:2px;">${escapeHtml(row.drugs)}</div>
                </td>
                <td>${formatRichText(row.advice)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    `;
  } else {
    subContent = `
      <section class="detail-card">
        <h3 class="detail-card-title">🏥 儿科常见感染经验性用药速查</h3>
        ${EMPIRIC_SYNDROMES.map((s) => `
          <div class="evidence-block">
            <div class="evidence-head" style="justify-content:space-between;">
              <span>${escapeHtml(s.name)}</span>
              <span class="badge badge-primary">${escapeHtml(s.ageNote)}</span>
            </div>
            <p class="evidence-body">${formatRichText(s.regimen)}</p>
            <div class="drug-link-chips">
              ${s.drugIds.map((id) => {
                const d = getDrugById(id);
                return d ? `<button class="drug-link-chip" data-jump-drug="${d.id}">💊 ${escapeHtml(d.name)} ›</button>` : '';
              }).join('')}
            </div>
          </div>
        `).join('')}
      </section>
    `;
  }

  return `
    <div class="subtab-bar" id="tool-subtabs">
      <button class="subtab-btn ${state.toolTab === 'patient' ? 'active' : ''}" data-tool="patient">👶 患儿/eGFR</button>
      <button class="subtab-btn ${state.toolTab === 'amoxclav' ? 'active' : ''}" data-tool="amoxclav">🧪 7:1/4:1换算</button>
      <button class="subtab-btn ${state.toolTab === 'mrmp' ? 'active' : ''}" data-tool="mrmp">🧬 耐药支原体</button>
      <button class="subtab-btn ${state.toolTab === 'skintest' ? 'active' : ''}" data-tool="skintest">💉 皮试与过敏</button>
      <button class="subtab-btn ${state.toolTab === 'empiric' ? 'active' : ''}" data-tool="empiric">🏥 经验用药</button>
    </div>
    ${subContent}
  `;
}

function renderSavedTab() {
  const favDrugs = state.favorites.map(getDrugById).filter(Boolean);
  const recentDrugs = state.recent.map(getDrugById).filter(Boolean);
  const notes = getAllNotes();
  const noteIds = Object.keys(notes);

  return `
    <section class="detail-card">
      <h3 class="detail-card-title">⭐ 我的收藏 (${favDrugs.length})</h3>
      ${favDrugs.length ? `<div class="drug-list">${favDrugs.map(renderDrugCard).join('')}</div>` : '<div class="empty-state" style="padding:18px;">点击药品卡片右上角星标即可收藏常用药。</div>'}
    </section>

    <section class="detail-card">
      <h3 class="detail-card-title">🕒 最近查阅</h3>
      ${recentDrugs.length ? `
        <div class="drug-link-chips">
          ${recentDrugs.map((d) => `<button class="drug-link-chip" data-jump-drug="${d.id}">💊 ${escapeHtml(d.name)}</button>`).join('')}
        </div>
      ` : '<div style="font-size:13px;color:var(--text-subtle);">暂无查阅记录。</div>'}
    </section>

    <section class="detail-card">
      <h3 class="detail-card-title">📝 本院规格 / 个人备注 (${noteIds.length})</h3>
      ${noteIds.length ? noteIds.map((id) => {
        const d = getDrugById(id);
        return `
          <div class="evidence-block" style="cursor:pointer;" data-jump-drug="${id}">
            <div class="evidence-head"><strong>${escapeHtml(d ? d.name : id)}</strong></div>
            <p class="evidence-body">${escapeHtml(notes[id])}</p>
          </div>
        `;
      }).join('') : '<div style="font-size:13px;color:var(--text-subtle);">在任意药品详情页底部可添加本院规格或个人临床备注。</div>'}
    </section>

    <section class="detail-card">
      <h3 class="detail-card-title">💾 离线数据备份与恢复</h3>
      <div style="font-size:12.5px;color:var(--text-subtle);margin-bottom:10px;">
        所有收藏与备注均安全保存在本机浏览器，支持 JSON 导出迁移到其他设备。
      </div>
      <div class="btn-row">
        <button id="btn-export-data" class="btn-secondary" style="flex:1;">导出备份 JSON</button>
        <label class="btn-secondary" style="flex:1;text-align:center;cursor:pointer;">
          导入备份 JSON
          <input id="input-import-data" type="file" accept=".json" class="hidden" />
        </label>
      </div>
    </section>
  `;
}

function bindEvents() {
  // 药品卡片点击 & 收藏
  els.main.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.favId;
      state.favorites = toggleFavorite(id);
      showToast(state.favorites.includes(id) ? '已加入收藏' : '已取消收藏');
      render();
    });
  });

  els.main.querySelectorAll('.drug-card[data-drug-id]').forEach((card) => {
    card.addEventListener('click', () => openDrug(card.dataset.drugId));
  });

  els.main.querySelectorAll('[data-jump-drug]').forEach((btn) => {
    btn.addEventListener('click', () => openDrug(btn.dataset.jumpDrug));
  });

  // 药品库搜索与筛选
  const drugSearch = document.getElementById('drug-search');
  if (drugSearch) {
    drugSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const nextInput = document.getElementById('drug-search');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });
  }
  const clearSearch = document.getElementById('btn-clear-search');
  if (clearSearch) {
    clearSearch.addEventListener('click', () => {
      state.searchQuery = '';
      render();
    });
  }

  els.main.querySelectorAll('#category-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.cat;
      render();
    });
  });

  // 药品库快捷患儿参数
  const quickWt = document.getElementById('quick-weight');
  if (quickWt) {
    quickWt.addEventListener('change', (e) => {
      const val = parseFloat(e.target.value);
      if (val > 0 && val <= 150) {
        state.patient.weightKg = val;
        savePatientState(state.patient);
        render();
      }
    });
  }
  const quickAgeMode = document.getElementById('quick-age-mode');
  if (quickAgeMode) {
    quickAgeMode.addEventListener('change', (e) => {
      state.patient.ageMode = e.target.value;
      if (e.target.value === 'neonate' && state.patient.weightKg > 6) {
        state.patient.weightKg = 3.2;
      } else if (e.target.value === 'infant' && state.patient.weightKg > 15) {
        state.patient.weightKg = 8;
      }
      savePatientState(state.patient);
      render();
    });
  }
  const quickSev = document.getElementById('quick-severity');
  if (quickSev) {
    quickSev.addEventListener('change', (e) => {
      state.patient.severity = e.target.value;
      savePatientState(state.patient);
      render();
    });
  }
  const gotoFullPt = document.getElementById('btn-goto-full-patient');
  if (gotoFullPt) {
    gotoFullPt.addEventListener('click', () => {
      state.tab = 'calc';
      state.toolTab = 'patient';
      render();
    });
  }

  // 详情页快捷跳转与备注
  const btnJumpAmox = document.getElementById('btn-jump-amoxclav');
  if (btnJumpAmox) {
    btnJumpAmox.addEventListener('click', () => {
      state.selectedDrugId = null;
      state.tab = 'calc';
      state.toolTab = 'amoxclav';
      render();
    });
  }
  const btnJumpMrmp = document.getElementById('btn-jump-mrmp');
  if (btnJumpMrmp) {
    btnJumpMrmp.addEventListener('click', () => {
      state.selectedDrugId = null;
      state.tab = 'calc';
      state.toolTab = 'mrmp';
      render();
    });
  }
  const btnSaveNote = document.getElementById('btn-save-note');
  if (btnSaveNote) {
    btnSaveNote.addEventListener('click', () => {
      const text = document.getElementById('drug-note-input')?.value || '';
      saveDrugNote(state.selectedDrugId, text);
      showToast('备注已保存到本机');
    });
  }

  // 病原体 Tab
  const pSearch = document.getElementById('pathogen-search');
  if (pSearch) {
    pSearch.addEventListener('input', (e) => {
      state.pathogenQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById('pathogen-search');
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }
  const clearP = document.getElementById('btn-clear-pathogen');
  if (clearP) {
    clearP.addEventListener('click', () => {
      state.pathogenQuery = '';
      render();
    });
  }
  els.main.querySelectorAll('#pathogen-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.pathogenCategory = chip.dataset.pcat;
      render();
    });
  });

  // 工具 Tab 切换
  els.main.querySelectorAll('#tool-subtabs .subtab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.toolTab = btn.dataset.tool;
      render();
    });
  });

  // 患儿参数与 eGFR
  const ptAgeMode = document.getElementById('pt-age-mode');
  if (ptAgeMode) {
    ptAgeMode.addEventListener('change', (e) => {
      state.patient.ageMode = e.target.value;
      if (e.target.value === 'neonate' && state.patient.weightKg > 6) state.patient.weightKg = 3.2;
      render();
    });
  }
  const btnApplyPt = document.getElementById('btn-apply-patient');
  if (btnApplyPt) {
    btnApplyPt.addEventListener('click', () => {
      const w = parseFloat(document.getElementById('pt-weight')?.value) || 15;
      const sev = document.getElementById('pt-severity')?.value || 'standard';
      const ageMode = document.getElementById('pt-age-mode')?.value || 'child';
      const h = parseFloat(document.getElementById('pt-height')?.value) || 95;
      const scr = parseFloat(document.getElementById('pt-scr')?.value) || 35;
      const scrUnit = document.getElementById('pt-scr-unit')?.value || 'umol';

      state.patient.weightKg = w;
      state.patient.severity = sev;
      state.patient.ageMode = ageMode;
      if (ageMode === 'child') state.patient.ageYears = parseInt(document.getElementById('pt-age-years')?.value, 10) || 3;
      if (ageMode === 'infant') state.patient.ageMonths = parseInt(document.getElementById('pt-age-months')?.value, 10) || 6;
      if (ageMode === 'neonate') {
        state.patient.gaWeeks = parseInt(document.getElementById('pt-ga')?.value, 10) || 38;
        state.patient.pnaDays = parseInt(document.getElementById('pt-pna')?.value, 10) || 5;
      }
      state.patient.heightCm = h;
      state.patient.scr = scr;
      state.patient.scrUnit = scrUnit;

      const egfr = calcBedsideSchwartz({ heightCm: h, scr, scrUnit });
      if (egfr) {
        state.patient.renalKey = egfr.renalKey;
        state.patient.egfrValue = egfr.egfr;
      }
      savePatientState(state.patient);
      showToast('已更新患儿参数并联动全站药品');
      render();
    });
  }

  // 阿莫西林克拉维酸钾换算器
  const acWeight = document.getElementById('ac-weight');
  if (acWeight) {
    acWeight.addEventListener('change', (e) => {
      const w = parseFloat(e.target.value);
      if (w > 0) {
        state.patient.weightKg = w;
        savePatientState(state.patient);
        render();
      }
    });
  }
  const acTarget = document.getElementById('ac-target');
  if (acTarget) {
    acTarget.addEventListener('change', (e) => {
      state.amoxClavTarget = parseInt(e.target.value, 10) || 45;
      render();
    });
  }
  const acForm = document.getElementById('ac-form');
  if (acForm) {
    acForm.addEventListener('change', (e) => {
      state.amoxClavFormId = e.target.value;
      render();
    });
  }

  // 备份与恢复
  const btnExport = document.getElementById('btn-export-data');
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      const blob = new Blob([exportUserData()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `peds-abx-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出备份文件');
    });
  }
  const inputImport = document.getElementById('input-import-data');
  if (inputImport) {
    inputImport.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importUserData(String(reader.result));
          state.favorites = getFavorites();
          showToast('备份导入成功');
          render();
        } catch {
          showToast('导入失败：JSON 格式无效');
        }
      };
      reader.readAsText(file);
    });
  }
}

function render() {
  updateHeader();
  if (state.selectedDrugId) {
    const drug = getDrugById(state.selectedDrugId);
    els.main.innerHTML = drug ? renderDrugDetail(drug) : '<div class="empty-state">未找到该药品</div>';
  } else if (state.tab === 'drugs') {
    els.main.innerHTML = renderDrugsTab();
  } else if (state.tab === 'pathogens') {
    els.main.innerHTML = renderPathogensTab();
  } else if (state.tab === 'calc') {
    els.main.innerHTML = renderToolsTab();
  } else {
    els.main.innerHTML = renderSavedTab();
  }
  bindEvents();
}

// Global Static Controls
els.btnBack.addEventListener('click', () => {
  state.selectedDrugId = null;
  render();
});

els.btnEditPatient.addEventListener('click', () => {
  state.selectedDrugId = null;
  state.tab = 'calc';
  state.toolTab = 'patient';
  render();
});

els.btnResetPatient.addEventListener('click', () => {
  state.patient = resetPatientState();
  showToast('已重置为默认患儿（15 kg · 3岁 · 常规）');
  render();
});

els.btnTheme.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  setTheme(cur === 'dark' ? 'light' : 'dark');
  applyTheme();
});

els.navItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.selectedDrugId = null;
    state.tab = btn.dataset.tab;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  });
});

// PWA Install & Service Worker
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  els.btnInstall.classList.remove('hidden');
});

els.btnInstall.addEventListener('click', async () => {
  if (!state.deferredInstallPrompt) return;
  state.deferredInstallPrompt.prompt();
  await state.deferredInstallPrompt.userChoice;
  state.deferredInstallPrompt = null;
  els.btnInstall.classList.add('hidden');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Support deep-link URL params for direct sharing & screenshot verification
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('tab')) state.tab = urlParams.get('tab');
if (urlParams.get('tool')) state.toolTab = urlParams.get('tool');
if (urlParams.get('drug')) state.selectedDrugId = urlParams.get('drug');

applyTheme();
render();
