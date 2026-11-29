import { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Asterisk, AtSign, QrCode, X } from 'lucide-react';
import FoldText from './FoldText';
import SplitText from './SplitText';

const BASE_URL = import.meta.env.BASE_URL;
const asset = (path) => `${BASE_URL}${path.replace(/^\/+/, '')}`;
const projectUrl = (slug) => `${BASE_URL}?project=${encodeURIComponent(slug)}`;

const projects = [
  {
    id: '01',
    slug: 'skin-center',
    name: '皮肤中心体验改版',
    type: 'CONSUMER PRODUCT / COMMERCIAL EXPERIENCE',
    description: '围绕年轻用户的个性化装扮需求，贯通皮肤发现、选择与设置流程。',
    metric: '16',
    metricUnit: '%',
    metricLabel: '阵地页整体点击率',
    theme: 'skin',
    tag: 'ALIPAY · 2025',
    roles: ['视觉体验设计', '交互设计'],
    fullName: '支付宝端皮肤中心体验改版',
    challenge: '用户需要快速看懂皮肤内容、判断是否喜欢并完成设置；内容层级、权益表达或反馈不清楚，都可能让用户在完成前离开。',
    approach: '以“发现—理解—选择—设置”为主线，强化皮肤内容呈现与操作状态反馈，让个性表达和商业化权益在同一条体验路径中自然发生。',
    result: '2025 年 12 月、100 万用户范围内：整体设置率由 20% 升至 40%（增加 20 个百分点），整体点击率提升 16%，有效皮肤设置 LT30 提升 3%。订单转化率提升 2.4% 来自灰度阶段。项目已上线，后期下线。',
    gallery: [3, 4, 5, 6, 7, 8, 9, 10].map((number) => asset(`assets/projects/skin/${number}.jpg`)),
    galleryTotal: 10,
    heroImage: asset('assets/portfolio/skin-center-cover-v3.jpg'),
    facts: [['项目类型', '消费端产品 / 商业化体验'], ['个人职责', '视觉体验设计、交互设计']],
  },
  {
    id: '02',
    slug: 'ai-skin-studio',
    name: '皮肤小窝',
    type: 'AI PRODUCT / 0—1 EXPERIENCE',
    description: '从照片到专属数字皮肤，探索如何让 AI 生成过程清晰、轻松、可信。',
    metric: '20',
    metricUnit: 'pp',
    metricLabel: '整体设置率提升',
    theme: 'nest',
    tag: 'AI MINI PROGRAM',
    roles: ['产品规划', '交互设计', '视觉设计'],
    fullName: 'AI 皮肤定制小程序「皮肤小窝」',
    challenge: '上传照片与 AI 生成会带来输入成本、结果不确定和隐私顾虑。用户需要知道如何操作、会得到什么，以及照片将如何使用。',
    approach: '参与 0—1 产品规划，建立照片上传、类型选择、风格选择和生成结果的核心流程；用上传指引、隐私说明、示例与过程反馈降低使用门槛。',
    result: '小程序曾上线，后期已下线，目前没有可公开的独立业务数据。项目沉淀了从产品规划到交互、视觉落地的完整 AI 产品实践。',
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((number) => asset(`assets/projects/ai-studio/${number}.jpg`)),
    galleryTotal: 13,
    heroImage: asset('assets/portfolio/ai-skin-studio-cover-v2.jpg'),
    facts: [['项目类型', 'AI 产品 / 小程序 / 0—1 体验'], ['个人职责', '产品规划、交互设计、视觉设计']],
  },
  {
    id: '03',
    slug: 'marketing-visuals',
    name: '营销视觉页面设计',
    type: 'MARKETING VISUAL / AIGC ART DIRECTION',
    description: '以支付国际版 29 城文旅内容为代表，探索城市文化的系列化视觉表达。',
    metric: '29',
    metricLabel: '座城市 · 主题插画',
    theme: 'cities',
    tag: 'ALIPAY+ · MARKETING',
    roles: ['营销视觉设计', '页面视觉设计', 'AIGC 图片生成'],
    fullName: '营销视觉页面设计',
    challenge: '城市文旅内容既要呈现地标与文化特色，也要在多城市、多营销场景中维持系列一致性。',
    approach: '将地标、文化元素、视角、风格和氛围拆解为可组合的生成方向，通过 AIGC 视觉探索、筛选和调整建立统一的系列表达。',
    result: '29 城插画用于支付国际版首页及城市开放后的旅游景点营销内容，体现营销视觉设计、AIGC 探索与系列化审美控制。',
    gallery: [2, 3, 4, 5, 6].map((number) => asset(`assets/projects/marketing/${number}.jpg`)),
    galleryTotal: 6,
    heroImage: asset('assets/portfolio/marketing-visuals-cover-v2.jpg'),
    facts: [['项目类型', '营销视觉 / 活动页面 / AIGC'], ['个人职责', '营销视觉、页面视觉、AIGC 图片生成'], ['代表内容', '支付国际版 29 城文旅主题插画']],
  },
  {
    id: '04',
    slug: 'b2b-dashboard',
    name: 'B 端后台体验设计',
    type: 'B2B PRODUCT / DASHBOARD EXPERIENCE',
    description: 'B 端后台相关设计素材，呈现数据分析与业务管理界面探索。',
    metric: 'B端',
    metricLabel: '后台设计素材',
    theme: 'b2b',
    tag: 'B2B · PRODUCT DESIGN',
    roles: ['界面设计'],
    fullName: 'B 端后台体验设计',
    challenge: '项目背景、目标用户与业务问题尚未整理，暂不展示未经确认的信息。',
    approach: '本页仅呈现现有的后台设计画板素材。',
    result: '具体项目职责、设计方案与结果数据待补充。',
    gallery: [2, 3, 4].map((number) => asset(`assets/projects/b2b/${number}.jpg`)),
    galleryTotal: 4,
    heroImage: asset('assets/portfolio/b2b-dashboard.jpg'),
    facts: [['项目类型', 'B 端后台体验设计'], ['可见内容', '现有设计画板素材'], ['项目说明', '背景、职责与结果待补充']],
  },
];

const capabilities = [
  ['01', '体验策略', '从用户需求与业务目标出发，梳理问题、提炼洞察并定义方向。', 'EXPERIENCE STRATEGY'],
  ['02', '消费端产品设计', '熟悉场景拆解、信息架构、交互设计、视觉设计与上线迭代。', 'CONSUMER PRODUCT'],
  ['03', '商业化体验', '连接用户价值与业务目标，通过清晰指标观察设计效果。', 'COMMERCIAL EXPERIENCE'],
  ['04', 'AI 产品设计', '具备从 0 到 1 规划 AI 定制体验的实践，关注信任与结果可用性。', 'AI PRODUCT'],
  ['05', 'AIGC 营销视觉', '探索生成式视觉并建立兼具创意与一致性的系列化表达。', 'AIGC VISUAL'],
  ['06', '协作与落地', '与产品、研发协作，将设计方案转化为可执行的产品体验。', 'COLLABORATION'],
];

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span className="label-line" /><span>{children}</span></div>;
}

function ContactModal({ onClose }) {
  const [wechatCopied, setWechatCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  const copyWechat = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText('haliaseyou');
      copied = true;
    } catch {
      const input = document.createElement('textarea');
      input.value = 'haliaseyou';
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      copied = document.execCommand('copy');
      input.remove();
    }
    if (copied) {
      setWechatCopied(true);
      window.setTimeout(() => setWechatCopied(false), 1800);
    }
  };

  return (
    <div className="contact-modal" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="wechat-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="关闭"><X size={19} /></button>
        <span className="modal-kicker">WECHAT · CONTACT</span>
        <h2 id="wechat-title">喜欢就联系我</h2>
        <div className="qr-placeholder"><img className="wechat-qr" src={asset('assets/weixin.png')} alt="赵艳的微信二维码" /><p>微信扫码添加</p></div>
        <div className="wechat-id"><span>微信号</span><strong>haliaseyou</strong></div>
        <button className="copy-wechat" type="button" onClick={copyWechat}>{wechatCopied ? '已复制' : '复制微信号'}</button>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article
      className="project-card"
      style={{ zIndex: index + 1 }}
    >
      <div className="project-card-image">
        <img src={project.heroImage} alt={`${project.name} 项目封面`} loading="lazy" decoding="async" />
        <span>{project.id} / {project.tag}</span>
      </div>
      <div className="project-card-copy">
        <div>
          <span>{project.type}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="project-card-roles">{project.roles.map(role => <small key={role}>{role}</small>)}</div>
        </div>
        <div className="project-card-metric">
          <strong>{project.metric}{project.metricUnit && <small className="project-card-metric-unit">{project.metricUnit}</small>}</strong>
          <span>{project.metricLabel}</span>
          <a className="project-cta" href={projectUrl(project.slug)}><span className="project-cta-label"><span>查看项目详情</span><span>查看项目详情</span></span><ArrowRight size={14} /></a>
        </div>
      </div>
      <a className="project-card-hit" href={projectUrl(project.slug)} aria-label={`查看项目详情：${project.name}`} />
      </article>
  );
}

function ProjectPage({ project, onContact }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="project-page">
      <header className="nav detail-nav wrap">
        <a className="wordmark" href={BASE_URL}><span className="wordmark-symbol">Z<span>.</span></span><span>YAN ZHAO<br /><small>EXPERIENCE DESIGNER</small></span></a>
        <a className="detail-back" href={BASE_URL}><ArrowDownLeft size={15} /> 返回首页</a>
        <button className="nav-contact" type="button" onClick={onContact}>联系我 <ArrowUpRight size={15} /></button>
      </header>
      <section className="detail-hero wrap">
        <div className="detail-kicker"><span>{project.id} / SELECTED PROJECT</span><span>{project.tag}</span></div>
        <h1>{project.name}</h1>
        <p className="detail-lead">{project.description}</p>
        <div className="detail-facts">{project.facts.map(([label, value]) => <div key={label}><small>{label}</small><span>{value}</span></div>)}</div>
      </section>
      <section className="detail-gallery">
        <div className="gallery-list wrap">{project.gallery.map((src, itemIndex) => { const pageNumber = Number(src.split('/').pop().replace('.jpg', '')); return <figure className="gallery-image" key={src}><img src={src} loading={itemIndex === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={itemIndex === 0 ? 'high' : 'auto'} alt={`${project.name} 设计画板 ${pageNumber}`} /><figcaption><span>{project.name}</span><span>{String(pageNumber).padStart(2, '0')} / {String(project.galleryTotal).padStart(2, '0')}</span></figcaption></figure>; })}</div>
      </section>
      <section className="next-project wrap"><div><small>NEXT PROJECT · {next.id}</small><h2>{next.name}</h2></div><a href={projectUrl(next.slug)} aria-label={`查看${next.name}`}><ArrowUpRight size={24} /></a></section>
      <footer className="detail-footer"><a href={BASE_URL}>赵艳 / 短腿书生</a><button type="button" onClick={onContact}>喜欢就联系我 <ArrowUpRight size={15} /></button><span>© 2026 YAN ZHAO</span></footer>
    </main>
  );
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const selectedSlug = new URLSearchParams(window.location.search).get('project');
  const selectedProject = projects.find((project) => project.slug === selectedSlug);

  useEffect(() => {
    document.title = selectedProject ? `${selectedProject.name} / 赵艳作品集` : '赵艳 · 短腿书生 / 资深体验设计师';
  }, [selectedProject]);

  useEffect(() => {
    const revealTargets = document.querySelectorAll([
      '.hero-display-title',
      '.hero-intro-copy > *, .hero-aside, .hero-index',
      '.intro-section > .section-label > *',
      '.intro-section .portrait-panel, .intro-section .portrait-signature',
      '.intro-section .portrait-initials, .intro-section .portrait-caption, .intro-section .portrait-coordinate',
      '.intro-section .intro-copy > :not(.contact-row)',
      '.intro-section .intro-copy .contact-row > *',
      '.intro-section .stats-row > *, .intro-section .stat-card > img, .intro-section .stat-card > div > *',
      '.intro-section .career-strip > *, .intro-section .career-strip div > *',
      '.work-section .section-label > *',
      '.project-card-image',
      '.project-card-copy > div:first-child > :not(.project-card-roles), .project-card-roles > *, .project-card-metric > *',
      '.work-section .work-note',
      '.capabilities-section > .section-label > *',
      '.capabilities-section .capabilities-heading > h2 > span, .capabilities-section .capabilities-heading > h2 > em, .capabilities-section .capabilities-heading > p',
      '.capabilities-section .capability-meta > *, .capabilities-section .capability > h3, .capabilities-section .capability > p, .capabilities-section .capability > .capability-tag',
      '.capabilities-section .tool-line > *',
      '.contact-section .contact-main, .contact-section .contact-main > *, .contact-section .wechat-expand',
    ].join(','));
    revealTargets.forEach((item) => item.setAttribute('data-reveal', ''));
    revealTargets.forEach((item) => { item.dataset.revealRepeat = 'true'; });
    document.querySelectorAll('.hero-intro-copy > *').forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${450 + index * 300}ms`);
    });
    document.querySelector('.hero-aside')?.style.setProperty('--reveal-delay', '1650ms');
    document.querySelector('.hero-index')?.style.setProperty('--reveal-delay', '1950ms');
    const setStagger = (selector, interval, offset = 0) => {
      document.querySelectorAll(selector).forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${offset + index * interval}ms`);
      });
    };
    setStagger('.intro-section .intro-copy > :not(.contact-row)', 300, 140);
    setStagger('.intro-section .intro-copy .contact-row > *', 120);
    document.querySelector('.intro-section .portrait-panel')?.style.setProperty('--reveal-delay', '140ms');
    document.querySelector('.intro-section .portrait-signature')?.style.setProperty('--reveal-delay', '440ms');
    setStagger('.intro-section .portrait-initials, .intro-section .portrait-caption, .intro-section .portrait-coordinate', 300, 240);
    setStagger('.intro-section .stats-row > *', 300);
    setStagger('.intro-section .stat-card > img, .intro-section .stat-card > div > *', 120);
    setStagger('.intro-section .career-strip > *, .intro-section .career-strip div > *', 120, 120);
    setStagger('.work-section .section-label > *, .project-card-image', 120);
    document.querySelector('.work-section .work-note')?.style.setProperty('--reveal-delay', '120ms');
    document.querySelectorAll('.project-card').forEach((card) => {
      card.querySelectorAll('.project-card-copy > div:first-child > :not(.project-card-roles), .project-card-roles > *, .project-card-metric > *').forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${800 + index * 120}ms`);
      });
    });
    setStagger('.capabilities-section > .section-label > *, .capabilities-section .capabilities-heading > h2 > *, .capabilities-section .capabilities-heading > p', 120);
    document.querySelectorAll('.capabilities-section .capability').forEach((card) => {
      card.querySelectorAll('.capability-meta > *, h3, p, .capability-tag').forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${index * 120}ms`);
      });
    });
    setStagger('.capabilities-section .tool-line > *', 120);
    document.querySelectorAll('.contact-section .contact-main > *').forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${index * 300}ms`);
    });
    document.querySelector('.contact-section .wechat-expand')?.style.setProperty('--reveal-delay', '300ms');
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (!entry.target.dataset.revealRepeat) observer.unobserve(entry.target);
        } else if (entry.target.dataset.revealRepeat) {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.14 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [selectedProject]);

  const openContact = () => setContactOpen(true);

  if (selectedProject) return <>{<ProjectPage project={selectedProject} onContact={openContact} />}{contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}</>;

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <div className="hero-image-fallback" style={{ backgroundImage: `url("${asset('assets/portfolio/home-background-8.jpg')}")` }} />
          <div className="hero-shade" />
        </div>
        <header className="nav wrap">
          <a className="wordmark" href="#top"><span className="wordmark-symbol">Z<span>.</span></span><span>Yan ZHAO<br /><small>EXPERIENCE DESIGNER</small></span></a>
          <nav aria-label="主导航"><a href="#about">关于</a><a href="#work">项目</a><a href="#capabilities">优势</a></nav>
          <button className="nav-contact" type="button" onClick={openContact}>联系我 <ArrowUpRight size={15} /></button>
        </header>
        <div className="hero-content wrap">
          <div className="hero-display-title"><FoldText text={['DESIGN', 'CONNECTIONS', 'CREATE GROWTH']} trigger="view" foldAngle={92} duration={0.65} stagger={0.045} perspective={700} creaseShading={0.55} /></div>
          <div className="hero-bottom">
            <div className="hero-intro-copy"><div className="hero-kicker"><span className="status-dot" /> INDEPENDENT DESIGN PRACTICE <span className="kicker-year">HANGZHOU · 2026</span></div><img className="hero-script-art" src={asset('assets/portfolio/hero-script.png')} alt="设计连接感受，也创造增长。" /><p className="hero-subtitle">好的设计始于对人的理解。</p><a className="resume-download" href={asset('assets/portfolio/yan-zhao-resume.pdf')} download="赵艳-简历.pdf"><img src={asset('assets/portfolio/home-download.svg')} alt="" />下载简历</a></div>
            <div className="hero-aside"><span>SCROLL TO EXPLORE</span><i /></div>
          </div>
        </div>
        <a className="hero-scroll" href="#about" aria-label="向下浏览"><img src={asset('assets/portfolio/home-scroll.svg')} alt="" /></a>
        <div className="hero-index"><span>01 / 04</span><span>DESIGN FOR PEOPLE<br />BUILT FOR IMPACT</span></div>
      </section>

      <section className="intro-section section wrap" id="about">
        <SectionLabel number="01">ABOUT THE DESIGNER</SectionLabel>
        <div className="intro-grid">
          <div className="portrait-panel">
            <div className="portrait-bg" style={{ backgroundImage: `url("${asset('assets/portfolio/portrait-cutout.png')}")` }} />
            <img className="portrait-signature" src={asset('assets/portfolio/signature.png')} alt="赵艳签名" />
          </div>
          <div className="intro-copy">
            <div className="intro-identity"><span className="intro-name"><img src={asset('assets/portfolio/intro-name.png')} alt="我是赵艳！" /></span></div>
            <h2><SplitText text={['一名懂技术的体验设计师', '从用户需求出发，用技术实现设计']} effect="rise" splitType="chars" duration={1.25} stagger={0.05} trigger="view" hoverEffect="lift" threshold={0.1} rootMargin="-100px" /></h2>
            <p>拥有 8 年 UI 与体验设计经验，长期参与消费端产品、商业化体验和 AI 创新设计。我擅长从用户场景和业务目标出发，完成问题梳理、体验策略、信息架构、交互与视觉设计，并与产品、研发共同推动落地。我重视用户的情绪与体验细节，也关注设计对业务目标的实际贡献。近年来持续探索 AI 在产品与视觉创作中的应用，关注生成体验、用户信任和结果质量。</p>
            <div className="intro-pills"><span>AI设计</span><span>体验设计</span><span>交互设计</span><span>动效设计</span><span>8年UI经验</span></div>
          </div>
        </div>
        <div className="career-strip">
          <div className="career-education">南京邮电大学通达学院&nbsp;&nbsp;计算机科学与技术 · 本科</div>
          <div className="career-content">
            <span className="career-label">CAREER PATH</span>
            <div className="career-timeline">
              <article className="career-entry"><b>2021.08 — 2026.09</b><span>杭州全速网络技术有限公司 / 资深视觉设计师</span><p>负责金融 App 皮肤频道、搜索、直播、B 端搜索、国际支付后台体验设计；参与需求分析、交互与视觉设计、上线走查和迭代。搭建搜索组件库与资产入库流程，推进设计工程化及 AIGC 工作流。</p></article>
              <article className="career-entry"><b>2019.06 — 2021.08</b><span>南京泰禾网络科技有限公司 / UI 设计师</span><p>负责 App、小程序、公众号、官网、B 端后台及 H5 设计；参与需求拆解、竞品分析、信息架构与原型设计，协同产品及前端推动落地与体验优化。</p></article>
            </div>
          </div>
        </div>
        <div className="stats-band">
          <div className="stats-row">
            <div className="stat-card"><img src={asset('assets/portfolio/stat-icon-2024-new.png')} alt="" /><div><strong>2024</strong><small>年度优质作品</small></div></div>
            <div className="stat-card"><img src={asset('assets/portfolio/stat-icon-cities-new.png')} alt="" /><div><strong>30+</strong><small>设计输出服务城市</small></div></div>
            <div className="stat-card"><img src={asset('assets/portfolio/stat-icon-partners-new.png')} alt="" /><div><strong>100+</strong><small>设计落地对接品牌合作商</small></div></div>
          </div>
        </div>
      </section>

      <section className="work-section section" id="work">
        <div className="wrap">
          <div className="work-heading-row"><SectionLabel number="02">SELECTED WORK · PRODUCT & AI</SectionLabel></div>
        </div>
        <div className="project-list">
          {projects.filter((project) => project.id !== '04').map((project, index) => <ProjectCard project={project} index={index} key={project.id} />)}
        </div>
        <div className="wrap">
          <p className="work-note">* 皮肤中心数据口径：2025 年 12 月，100 万用户范围内；订单转化率提升 2.4% 来自灰度阶段。LT30 指用户在 30 天内的活跃天数，用于衡量用户黏性与留存。</p>
        </div>
      </section>

      <section className="capabilities-section section wrap" id="capabilities">
        <SectionLabel number="03">HOW I CREATE VALUE</SectionLabel>
        <div className="capabilities-heading"><h2><span>把复杂问题，</span><br /><em>设计成清晰体验。</em></h2><p>从发现问题到推动落地，<br />我关注每一步如何为用户和业务创造价值。</p></div>
        <div className="capability-grid">{capabilities.map(([num, title, body, tag]) => <article className="capability" key={num}><div className="capability-meta"><span>{num}</span><Asterisk size={17} /></div><h3>{title}</h3><p>{body}</p><span className="capability-tag">{tag}</span></article>)}</div>
        <div className="tool-line"><span>TOOLS & WORKFLOW</span><p>Figma · Sketch · Photoshop · Illustrator · After Effects · Blender · Midjourney · Cursor<br /><span className="tool-note">熟悉 Lovart、Stable Diffusion、即梦等 AIGC 工具，以及常见的设计工程化工作流。</span></p></div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="contact-bg" style={{ backgroundImage: `linear-gradient(90deg,rgba(4,7,25,.74),rgba(4,7,25,.38) 56%,rgba(4,7,25,.2)),linear-gradient(0deg,rgba(4,7,25,.62),transparent 43%),url("${asset('assets/portfolio/contact-background.jpg')}")` }} />
        <div className="wrap contact-inner">
          <SectionLabel number="04">LET'S MAKE SOMETHING MATTER</SectionLabel>
          <div className="contact-stage">
            <div className="contact-main"><h2><FoldText text={['BRING GREAT', 'EXPERIENCES TO MORE', 'PEOPLE']} trigger="view" foldAngle={92} duration={0.65} stagger={0.045} perspective={700} creaseShading={0.55} /></h2><img className="contact-title-art" src={asset('assets/portfolio/contact-script.png')} alt="让好的体验，抵达更多人。" /><button className="contact-button" type="button" onClick={openContact}>喜欢就联系我 <ArrowUpRight size={17} /></button></div>
            <aside className="wechat-expand">
              <div className="wechat-expand-heading">
                <span className="wechat-expand-icon"><QrCode size={18} /></span>
                <span>我的微信二维码</span>
              </div>
              <div className="wechat-expand-panel" id="footer-wechat-panel">
                <div className="wechat-expand-content">
                  <img src={asset('assets/weixin.png')} alt="赵艳的微信二维码" />
                  <span>微信扫码添加</span>
                </div>
              </div>
            </aside>
          </div>
        <div className="contact-bottom"><span className="contact-email">982808545@qq.com</span><div className="footer-meta"><span>赵艳 / 短腿书生</span><span>HANGZHOU, CHINA</span><span>© 2026 YAN ZHAO</span></div><a className="back-top" href={`${BASE_URL}#top`}>BACK TO TOP ↑</a></div>
        </div>
      </footer>
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </main>
  );
}
