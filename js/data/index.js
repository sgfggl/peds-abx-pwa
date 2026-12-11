import { PENICILLINS } from './penicillins.js';
import { CEPHALOSPORINS } from './cephalosporins.js';
import { CARBAPENEMS_AND_OTHER } from './carbapenems-other.js';
import { MACROLIDES_AND_GRAM_POS } from './macrolides-gram-pos.js';
import { ANTIFUNGALS_AND_ANTIVIRALS } from './antifungals-antivirals.js';

export const CATEGORIES = [
  { id: 'all', label: '全部药品' },
  { id: 'penicillin', label: '青霉素/酶抑制剂' },
  { id: 'cephalosporin', label: '头孢菌素' },
  { id: 'carbapenem', label: '碳青霉烯' },
  { id: 'macrolide', label: '大环内酯' },
  { id: 'gram_pos', label: '抗MRSA/G+' },
  { id: 'other_abx', label: '四环素/氨基糖苷/其他' },
  { id: 'antifungal', label: '抗真菌药' },
  { id: 'antiviral', label: '抗病毒药' },
  { id: 'nicu', label: 'NICU 新生儿' },
  { id: 'domestic', label: '国产特色/常用' }
];

export const RENAL_OPTIONS = [
  { key: 'normal', short: '肾功正常', label: 'eGFR ≥ 50 mL/min/1.73m²' },
  { key: 'egfr_30_50', short: 'eGFR 30-49', label: 'eGFR 30–49 (轻中度减退)' },
  { key: 'egfr_10_30', short: 'eGFR 10-29', label: 'eGFR 10–29 (中重度减退)' },
  { key: 'egfr_lt_10', short: 'eGFR <10', label: 'eGFR < 10 (重度肾衰)' }
];

export const SEVERITY_OPTIONS = [
  { key: 'standard', short: '常规感染', label: '门诊/普通病房常规感染' },
  { key: 'severe', short: '重症/PICU', label: '重症感染 / PICU / 耐药高剂量' },
  { key: 'cns', short: 'CNS 脑膜炎', label: '中枢神经系统 / 化脓性脑膜炎' }
];

export const ALL_DRUGS = [
  ...PENICILLINS,
  ...CEPHALOSPORINS,
  ...CARBAPENEMS_AND_OTHER,
  ...MACROLIDES_AND_GRAM_POS,
  ...ANTIFUNGALS_AND_ANTIVIRALS
];

export function getDrugById(id) {
  return ALL_DRUGS.find((d) => d.id === id) || null;
}
