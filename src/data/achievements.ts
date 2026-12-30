import type { Locale } from '../i18n/config';

type Localized = Record<Locale, string>;

export type AchievementGroupKey = 'publications' | 'patents' | 'openSource' | 'competitions';

export interface AchievementItem {
  title: Localized;
  detail: Localized;
  href?: string;
}

export interface AchievementGroup {
  key: AchievementGroupKey;
  label: Localized;
  items: AchievementItem[];
}

export const publications: AchievementGroup = {
  key: 'publications',
  label: { en: 'Publications', zh: '论文' },
  items: [
    {
      title: {
        en: 'Ratio of the interferon-γ signature to the immunosuppression signature predicts anti-PD-1 therapy response in melanoma',
        zh: '干扰素-γ 特征与免疫抑制特征之比预测黑色素瘤 anti-PD-1 治疗响应',
      },
      detail: { en: 'npj Genomic Medicine 6, 7 (2021) · Co-first author', zh: 'npj Genomic Medicine 6, 7（2021）· 共同第一作者' },
      href: 'https://doi.org/10.1038/s41525-021-00169-w',
    },
    {
      title: {
        en: 'A machine learning framework to determine geolocations from metagenomic profiling',
        zh: '基于微生物宏基因组特征确定地理位置的机器学习框架',
      },
      detail: { en: 'Biology Direct 15, 27 (2020) · Co-first author', zh: 'Biology Direct 15, 27（2020）· 共同第一作者' },
      href: 'https://doi.org/10.1186/s13062-020-00278-z',
    },
    {
      title: {
        en: 'Inconsistent prediction capability of ImmuneCells.Sig across different RNA-seq datasets',
        zh: 'ImmuneCells.Sig 在不同 RNA-seq 数据集上的预测能力不一致',
      },
      detail: { en: 'Nature Communications 12, 4167 (2021) · Co-author', zh: 'Nature Communications 12, 4167（2021）· 共同作者' },
      href: 'https://doi.org/10.1038/s41467-021-24303-5',
    },
  ],
};

export const patents: AchievementGroup = {
  key: 'patents',
  label: { en: 'Patents', zh: '专利' },
  items: [
    {
      title: {
        en: 'Method for geolocating an unknown sample through microbial metagenomics',
        zh: '一种通过微生物宏基因组对未知样本进行地理定位的方法',
      },
      detail: { en: 'Chinese invention patent application · CN110827915A', zh: '中国发明专利申请 · CN110827915A' },
      href: 'https://patents.google.com/patent/CN110827915A/zh',
    },
    {
      title: {
        en: 'GMM-based algorithm for Stereo-seq data bias correction',
        zh: '基于高斯混合模型的 Stereo-seq 数据偏差校正算法',
      },
      detail: {
        en: 'PCT application · WO2024000313A1 / PCT/CN2022/102505',
        zh: 'PCT 专利申请 · WO2024000313A1 / PCT/CN2022/102505',
      },
      href: 'https://patents.google.com/patent/WO2024000313A1/zh',
    },
    {
      title: {
        en: 'Multi-modal transfer learning framework for predicting the efficacy of tumor immune checkpoint inhibitors',
        zh: '用于肿瘤免疫检查点抑制剂疗效预测的多模态迁移学习框架',
      },
      detail: { en: 'Chinese invention patent application · CN112634985A', zh: '中国发明专利申请 · CN112634985A' },
      href: 'https://patents.google.com/patent/CN112634985A/zh',
    },
  ],
};

export const openSource: AchievementGroup = {
  key: 'openSource',
  label: { en: 'Open source', zh: '开源' },
  items: [
    {
      title: { en: 'Core-AI', zh: 'Core-AI' },
      detail: {
        en: 'A team-built open-source agent framework; contributions span durable execution, model interfaces, state recovery, sandbox lifecycle, and observability.',
        zh: '由团队共同建设的开源智能体框架；参与持久化执行、模型接口、状态恢复、沙箱生命周期与可观测性建设。',
      },
      href: 'https://github.com/chancetop-com/core-ai',
    },
  ],
};

export const competitions: AchievementGroup = {
  key: 'competitions',
  label: { en: 'Competitions', zh: '竞赛' },
  items: [
    {
      title: { en: 'The 2026 NeuroGolf Championship', zh: '2026 NeuroGolf 锦标赛' },
      detail: {
        en: 'Kaggle · Silver medal · Rank 63 of 2,963',
        zh: 'Kaggle · 银牌 · 2,963 支队伍中排名第 63',
      },
      href: 'https://www.kaggle.com/competitions/neurogolf-2026/leaderboard',
    },
    {
      title: { en: 'Orbit Wars', zh: 'Orbit Wars' },
      detail: {
        en: 'Kaggle · Silver medal · Rank 112 of 4,729',
        zh: 'Kaggle · 银牌 · 4,729 支队伍中排名第 112',
      },
      href: 'https://www.kaggle.com/competitions/orbit-wars/leaderboard',
    },
    {
      title: { en: 'Enveda CASMI 2026 — Molecule ID From Mass Spectra', zh: 'Enveda CASMI 2026 — 质谱分子鉴定' },
      detail: {
        en: 'Kaggle · Silver medal · Rank 209 of 7,275',
        zh: 'Kaggle · 银牌 · 7,275 支队伍中排名第 209',
      },
      href: 'https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra/leaderboard',
    },
    {
      title: {
        en: 'AI Mathematical Olympiad — Progress Prize 3',
        zh: 'AI 数学奥林匹克 — Progress Prize 3',
      },
      detail: {
        en: 'Kaggle · Bronze medal · Rank 405 of 4,138 · Solution write-up',
        zh: 'Kaggle · 铜牌 · 4,138 支队伍中排名第 405 · 附方案报告',
      },
      href: 'https://www.kaggle.com/competitions/ai-mathematical-olympiad-progress-prize-3/writeups/self-consistency-tir-with-python-verification',
    },
    {
      title: { en: 'Prostate cANcer graDe Assessment (PANDA) Challenge', zh: '前列腺癌分级评估（PANDA）挑战赛' },
      detail: {
        en: 'Kaggle · Bronze medal · Rank 62 of 1,010',
        zh: 'Kaggle · 铜牌 · 1,010 支队伍中排名第 62',
      },
      href: 'https://www.kaggle.com/canqiang',
    },
    {
      title: { en: 'AI Agent Security — Multi-Step Tool Attacks', zh: 'AI Agent Security — 多步骤工具攻击' },
      detail: {
        en: 'Kaggle · Bronze medal · Rank 268 of 4,186',
        zh: 'Kaggle · 铜牌 · 4,186 支队伍中排名第 268',
      },
      href: 'https://www.kaggle.com/competitions/ai-agent-security-multi-step-tool-attacks',
    },
    {
      title: { en: 'Kaggriculture', zh: 'Kaggriculture' },
      detail: {
        en: 'Kaggle · Bronze medal · Rank 628 of 10,148',
        zh: 'Kaggle · 铜牌 · 10,148 支队伍中排名第 628',
      },
      href: 'https://www.kaggle.com/competitions/kaggriculture',
    },
    {
      title: { en: 'The Pokémon Company — PTCG AI Battle Challenge Simulation', zh: '宝可梦 PTCG AI 对战模拟挑战赛' },
      detail: {
        en: 'Kaggle · Bronze medal · Rank 671 of 6,807',
        zh: 'Kaggle · 铜牌 · 6,807 支队伍中排名第 671',
      },
      href: 'https://www.kaggle.com/competitions/pokemon-tcg-ai-battle',
    },
    {
      title: {
        en: 'Brain Cancer Predictive Modeling and Biomarker Discovery Challenge',
        zh: '脑癌预测建模与生物标志物发现挑战赛',
      },
      detail: {
        en: 'PrecisionFDA and Georgetown ICBI · Member of the fourth-place team',
        zh: 'PrecisionFDA 与 Georgetown ICBI · 第四名团队成员',
      },
      href: 'https://precision.fda.gov/challenges/8/results',
    },
  ],
};

export const achievementGroups: AchievementGroup[] = [publications, patents, openSource, competitions];
