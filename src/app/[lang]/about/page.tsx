import { notFound } from 'next/navigation';
import PortraitCutout from '@/components/poster/PortraitCutout';
import { isValidLocale, type Locale } from '@/lib/i18n/config';
import { createPageMetadata } from '@/lib/metadata';
import { profile, skills } from '@/lib/site-content';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return createPageMetadata(lang, 'about', {
    en: {
      title: 'About',
      description: 'Background, interests, and academic journey of Yuning Gu.',
    },
    zh: {
      title: '关于我',
      description: '谷昱宁的学术背景、研究兴趣与个人经历。',
    },
  });
}

const copy = {
  en: {
    title: 'About me',
    intro:
      'I am an M2 student in Development of Drugs and Health Products (D2HP) at the Faculty of Pharmacy, Université Paris-Saclay.',
    storyHeading: 'Academic profile',
    paragraphs: [
      'My undergraduate training in Pharmaceutics at Heilongjiang University of Chinese Medicine gave me a foundation in formulation science, modern drug-delivery systems, pharmaceutical analysis, and experimental pharmacology. Together, these subjects taught me to see drug development across design, manufacture, quality evaluation, and biological effect.',
      'Beyond coursework, I investigated natural-product interventions for diabetes using GC–MS, enzyme-inhibition assays, network pharmacology, molecular docking, and in vivo validation. Quality-control experience at Bayer (China) and Dihon Pharmaceutical further introduced me to HPLC, near-infrared spectroscopy, microbiological testing, and GMP systems.',
      'In the D2HP programme at Université Paris-Saclay, my training has expanded to drug development, major pathologies, pharmacy and biotechnology, and interdisciplinary pharmaceutical science. I have also extended my experimental background into clinical data analysis, using NHANES data to study the predictive performance of UHR for cardiovascular disease in cancer patients.',
      'From April to July 2026, under the supervision of Dr. habil. Tamás Sovány at the University of Szeged, I investigated hot-melt extrusion of HPMC-based filaments for potential FDM tablet printing. Across these experiences, I am most interested in connecting formulation technology, drug delivery, experimental pharmacology, and population evidence to develop health products that are both scientifically robust and practically relevant.',
    ],
    focusLabel: 'Working across',
    focusAreas: [
      'Formulation science',
      'Drug delivery',
      'Experimental pharmacology',
      'Pharmaceutical analysis',
      'Clinical data',
    ],
    beyondTitle: 'Beyond research',
    interests: [
      {
        title: 'Fishing',
        text: 'Fishing gives me a slower rhythm outside the laboratory and a quiet way to observe changing natural environments.',
      },
      {
        title: 'Badminton & swimming',
        text: 'Regular movement helps me reset, stay active, and return to study and research with a clearer mind.',
      },
      {
        title: 'Travel',
        text: 'I enjoy discovering places through architecture, food, museums, and everyday local life.',
      },
      {
        title: 'Video games & alternate history',
        text: 'Strategy games and alternate-history fiction let me explore complex systems and think about how small choices reshape larger outcomes.',
      },
      {
        title: 'Electronic music & J-pop',
        text: 'Music sets the rhythm of my day, whether focusing on research or travelling between cities.',
      },
    ],
  },
  zh: {
    title: '关于我',
    intro: '我现就读于巴黎萨克雷大学药学院药物与健康产品开发 M2（D2HP）项目。',
    storyHeading: '学术简介',
    paragraphs: [
      '在黑龙江中医药大学攻读药物制剂学本科期间，我系统学习了制剂科学、现代药物递送系统、药物分析与实验药理学，逐步建立起从处方设计、制备工艺、质量评价到生物学效应的整体药物研发视角。',
      '课堂之外，我围绕糖尿病天然产物干预开展了 GC–MS 分析、酶抑制实验、网络药理学、分子对接与体内验证等研究；在拜耳（中国）和滇虹药业的质量控制实习中，我也接触了 HPLC、近红外光谱、微生物检测与 GMP 质量管理体系。',
      '进入巴黎萨克雷大学 D2HP 项目后，我的学习拓展至药物研发、重大疾病机制、药学与生物技术及跨学科药学训练，并将实验背景延伸至临床数据分析，基于 NHANES 数据库研究了 UHR 对癌症患者心血管疾病的预测价值。',
      '2026 年 4 月至 7 月，我在塞格德大学 Tamás Sovány 副教授指导下，研究了用于 FDM 片剂 3D 打印的 HPMC 基丝材热熔挤出。综合这些经历，我最关注的是将制剂技术、药物递送、实验药理与人群证据连接起来，开发兼具科学严谨性与实际应用价值的健康产品。',
    ],
    focusLabel: '主要交叉领域',
    focusAreas: ['制剂科学', '药物递送', '实验药理', '药物分析', '临床数据'],
    beyondTitle: '研究之外',
    interests: [
      {
        title: '钓鱼',
        text: '钓鱼让我放慢节奏，也让我在安静的等待中观察水域、天气与自然环境的细微变化。',
      },
      {
        title: '羽毛球与游泳',
        text: '规律的运动帮助我恢复专注、保持状态，并以更清晰的思路回到学习与研究中。',
      },
      {
        title: '旅行',
        text: '我喜欢通过城市空间、食物、博物馆和当地人的日常生活认识一个新的地方。',
      },
      {
        title: '电子游戏与架空历史',
        text: '策略游戏和架空历史小说让我探索复杂系统，也让我思考微小选择如何改变更大的历史走向。',
      },
      {
        title: '电子音乐与 J-pop',
        text: '音乐构成了我的日常节奏，无论是专注学习，还是在不同城市之间旅行。',
      },
    ],
  },
} satisfies Record<
  Locale,
  {
    title: string;
    intro: string;
    storyHeading: string;
    paragraphs: string[];
    focusLabel: string;
    focusAreas: string[];
    beyondTitle: string;
    interests: Array<{ title: string; text: string }>;
  }
>;

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const content = copy[lang];
  const skillCategories = skills[lang];

  return (
    <div className="page-shell">
      <header className="page-heading">
        <h1>{content.title}</h1>
        <p className="page-intro">{content.intro}</p>
      </header>

      <div className="about-grid">
        <article className="about-story">
          <h2>{content.storyHeading}</h2>
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {content.focusAreas.length > 0 ? (
            <p className="about-focus">
              <strong>{content.focusLabel}</strong>
              {content.focusAreas.join(' · ')}
            </p>
          ) : null}
        </article>

        <aside className="profile-card">
          <PortraitCutout
            label={lang === 'zh' ? `${profile.chineseName}肖像` : `${profile.name} portrait`}
          />
          <div className="profile-card-copy">
            <p>
              {lang === 'zh'
                ? '药物科学、制剂技术、临床研究'
                : 'Pharmaceutical sciences, formulation, clinical research'}
            </p>
          </div>
        </aside>
      </div>

      {skillCategories.length > 0 ? (
        <section className="page-section" aria-labelledby="skills-title">
          <h2 id="skills-title">{lang === 'zh' ? '方法与工具' : 'Methods and tools'}</h2>
          <div className="skills-grid">
            {skillCategories.map((category) => (
              <div className="skill-group" key={category.title}>
                <h3>{category.title}</h3>
                <ul className="skill-list">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {content.interests.length > 0 ? (
        <section className="page-section" aria-label={content.beyondTitle}>
          <details className="interests-disclosure">
            <summary>{content.beyondTitle}</summary>
            <ul className="interests-list">
              {content.interests.map((interest) => (
                <li key={interest.title}>
                  <h3>{interest.title}</h3>
                  <p>{interest.text}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>
      ) : null}
    </div>
  );
}
