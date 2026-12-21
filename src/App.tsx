import { For, Show, createMemo, createSignal, onCleanup, onMount } from "solid-js";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Atom, Boxes, Braces, Check,
  ChevronDown, Cloud, Code2, Command, Container, Cpu, Database, ExternalLink,
  Github, Globe2, GraduationCap, Layers3, Menu, Network, Rocket, Server,
  ShieldCheck, Sparkles, Terminal, Workflow, X, Zap,
} from "lucide-solid";
import ThreeScene from "./ThreeScene";

const skills = [
  { title: "Cloud & Infrastructure", subtitle: "클라우드 인프라", description: "AWS 리소스와 네트워크의 구조를 이해하고 가용성과 확장성을 고려해 설계합니다.", icon: Cloud, color: "blue", tags: ["AWS", "VPC", "EC2", "ALB", "Route 53", "RDS", "S3"] },
  { title: "DevOps & Platform", subtitle: "배포와 플랫폼", description: "반복 가능한 배포 환경과 컨테이너 기반 실행 환경을 학습하고 있습니다.", icon: Workflow, color: "purple", tags: ["Docker", "Kubernetes", "Git", "GitHub Actions", "CI/CD"] },
  { title: "Development", subtitle: "개발 기초", description: "서비스와 인프라를 더 깊이 이해하기 위해 프로그래밍과 데이터 처리 기초를 다집니다.", icon: Code2, color: "cyan", tags: ["Java", "Python", "C / C++", "SQL", "TypeScript"] },
  { title: "System & Operations", subtitle: "시스템 운영", description: "로그와 지표를 통해 문제를 추적하고 안정적인 서비스 운영 방법을 고민합니다.", icon: Activity, color: "pink", tags: ["Linux", "Networking", "Monitoring", "Troubleshooting", "Documentation"] },
];
const projects = [
  { id: "01", category: "CLOUD", type: "AWS ARCHITECTURE", state: "DESIGN / STUDY", title: "쇼핑몰 주문 웹 서비스", subtitle: "Scalable AWS Architecture", description: "AWS 서울 리전을 기준으로 사용자 규모에 따른 인프라 확장 단계를 설계합니다. VPC와 2개 가용 영역, ALB, EC2, RDS Multi-AZ를 활용해 가용성과 확장성을 고민합니다.", icon: Network, color: "blue", tags: ["AWS", "VPC", "ALB", "EC2", "RDS Multi-AZ"], href: "https://github.com/ab3631/261207_arch", linkLabel: "Architecture Repository" },
  { id: "02", category: "DEVELOPMENT", type: "VR · EDUCATION", state: "PROJECT", title: "Coding Room", subtitle: "A Puzzle-driven VR Experience", description: "VR 환경에서 퍼즐을 해결하는 교육형 방탈출 프로젝트입니다. 체험으로 문제 해결에 흥미를 느끼고, 이후 프로그래밍 수업으로 연결하는 경험을 기획했습니다.", icon: Boxes, color: "purple", tags: ["Unity", "C#", "XR Interaction Toolkit", "Problem Solving"], href: "https://github.com/ab3631", linkLabel: "GitHub Profile" },
];
const timeline = [
  { no: "01", title: "클라우드 기초 강화", desc: "네트워크, IAM, 컴퓨팅, 스토리지, 데이터베이스의 동작 원리와 보안 설정을 탄탄하게 익힙니다.", icon: Cloud },
  { no: "02", title: "자동화와 배포", desc: "컨테이너와 CI/CD를 활용해 일관되고 반복 가능한 배포 파이프라인을 구성합니다.", icon: Workflow },
  { no: "03", title: "운영 관점 확장", desc: "모니터링, 로그, 비용 최적화, 백업과 장애 복구를 실습하며 신뢰성 있는 인프라를 고민합니다.", icon: ShieldCheck },
];

function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [filter, setFilter] = createSignal("ALL");
  const [motionOn, setMotionOn] = createSignal(true);
  const [activeSection, setActiveSection] = createSignal("home");
  const [scrollProgress, setScrollProgress] = createSignal(0);
  const visibleProjects = createMemo(() => filter() === "ALL" ? projects : projects.filter((project) => project.category === filter()));

  onMount(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    onCleanup(() => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", updateScroll);
    });
  });

  const navItems = [
    ["about", "ABOUT"], ["skills", "STACK"], ["projects", "PROJECTS"], ["journey", "JOURNEY"],
  ];

  return (
    <div class="app-shell">
      <div class="scroll-progress"><span style={{ width: scrollProgress() + "%" }} /></div>
      <div class="ambient ambient-a" /><div class="ambient ambient-b" /><div class="noise" />
      <header class="topbar">
        <nav class="nav-wrap">
          <a class="brand-mark" href="#home" aria-label="처음으로"><span class="brand-symbol">A</span><span>AB<span class="brand-muted">3631</span><small> CLOUD / DEVOPS</small></span></a>
          <div class="desktop-nav">
            <For each={navItems}>{([id, label]) => <a classList={{ active: activeSection() === id }} href={"#" + id}>{label}</a>}</For>
          </div>
          <div class="nav-right">
            <button class="motion-toggle" onClick={() => { setMotionOn(!motionOn()); document.documentElement.classList.toggle("motion-off", !motionOn()); }} aria-label="애니메이션 켜기 또는 끄기" title="Motion toggle"><Show when={motionOn()} fallback={<Zap size={15} />}><Sparkles size={15} /></Show></button>
            <a class="nav-contact" href="#contact">LET'S TALK <ArrowUpRight size={14} /></a>
            <button class="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen())} aria-label="메뉴 열기">{menuOpen() ? <X /> : <Menu />}</button>
          </div>
        </nav>
        <Show when={menuOpen()}>
          <div class="mobile-menu"><For each={navItems}>{([id, label]) => <a href={"#" + id} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={14} /></a>}</For><a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT<ArrowUpRight size={14} /></a></div>
        </Show>
      </header>

      <main>
        <section class="hero-section" id="home">
          <div class="hero-grid shell">
            <div class="hero-copy reveal">
              <div class="availability"><span class="availability-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
              <p class="hero-kicker">COMPUTER ENGINEERING STUDENT <span>✳</span> CLOUD & DEVOPS</p>
              <h1>Building the<br />invisible <span class="gradient-text">engine</span><br />behind the web<span class="hero-period">.</span></h1>
              <p class="hero-description">안정적인 서비스의 기반을 만드는 클라우드 엔지니어를 꿈꿉니다. 인프라를 설계하고, 자동화하고, 더 나은 운영 방법을 탐구합니다.</p>
              <div class="hero-cta"><a class="btn-primary" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16} /></a><a class="btn-ghost" href="#about">MORE ABOUT ME <ArrowDown size={15} /></a></div>
              <div class="hero-social"><a href="https://github.com/ab3631" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB <ArrowUpRight size={12} /></a><span class="social-divider" /><span>SEOUL, SOUTH KOREA</span></div>
            </div>
            <div class="hero-visual">
              <div class="visual-label label-top"><span>FIG. 001</span><span>REAL-TIME RENDER</span></div>
              <ThreeScene />
              <div class="visual-orbit orbit-label-one"><span class="orbit-pip" /> CLOUD INFRASTRUCTURE</div>
              <div class="visual-orbit orbit-label-two"><span class="orbit-pip cyan" /> SYSTEM THINKING</div>
              <div class="visual-center-caption"><span>01 / DIGITAL CORE</span><strong>Infrastructure<br />in motion.</strong></div>
              <div class="visual-label label-bottom"><span>THREE.JS / WEBGL</span><span>37° 33' N · 126° 59' E</span></div>
            </div>
          </div>
          <div class="hero-bottom shell"><span>SCROLL TO DISCOVER</span><div class="scroll-line"><span /></div><span>01 — 05</span></div>
        </section>

        <section class="intro-section shell section-pad" id="about">
          <div class="section-aside reveal"><span class="section-number">01 / ABOUT</span><span class="vertical-note">THE PERSON BEHIND THE SYSTEM</span></div>
          <div class="intro-main reveal">
            <p class="micro-label">A LITTLE INTRODUCTION</p>
            <h2>기술을 연결해<br /><span class="gradient-text">가치를 만드는 사람.</span></h2>
            <p class="intro-text">컴퓨터공학을 공부하며 소프트웨어가 안정적으로 실행되는 환경과 그 환경을 뒷받침하는 인프라에 관심을 갖게 되었습니다. 새로운 기술을 직접 실습하고, 문제를 해결하는 과정을 기록하며 성장하고 있습니다.</p>
            <div class="stats-row">
              <div><strong>01<span>+</span></strong><small>CORE FOCUS<br />CLOUD & DEVOPS</small></div>
              <div><strong>∞</strong><small>MINDSET<br />ALWAYS LEARNING</small></div>
              <div><strong>24<span>/7</span></strong><small>IDEA TO<br />IMPROVEMENT</small></div>
            </div>
          </div>
        </section>

        <section class="stack-section section-pad" id="skills">
          <div class="shell">
            <div class="section-header reveal"><div><span class="section-number">02 / TOOLKIT</span><p class="micro-label">MY DIGITAL TOOLBOX</p><h2>Tools I use to<br /><span class="gradient-text">build & operate.</span></h2></div><p class="section-description">실습과 프로젝트를 통해 익히고 있는 기술입니다. 숙련도를 과장하기보다, 직접 다뤄본 경험과 학습 과정을 꾸준히 쌓아가고 있습니다.</p></div>
            <div class="skill-grid">
              <For each={skills}>{(skill, index) => <article class={"skill-card reveal " + skill.color}><div class="skill-card-head"><span class="skill-index">0{index() + 1} / 04</span><div class="skill-icon"><skill.icon size={23} strokeWidth={1.6} /></div></div><p class="skill-subtitle">{skill.subtitle}</p><h3>{skill.title}</h3><p class="skill-description">{skill.description}</p><div class="skill-tags"><For each={skill.tags}>{(tag) => <span>{tag}</span>}</For></div><div class="card-corner"><ArrowUpRight size={17} /></div></article>}</For>
            </div>
            <div class="stack-marquee" aria-label="기술 키워드"><div class="marquee-track"><For each={[0,1]}>{() => <div class="marquee-group"><span><Cloud /> AWS</span><i>✳</i><span><Container /> DOCKER</span><i>✳</i><span><Boxes /> KUBERNETES</span><i>✳</i><span><Terminal /> LINUX</span><i>✳</i><span><Database /> DATABASE</span><i>✳</i><span><Workflow /> CI / CD</span><i>✳</i></div>}</For></div></div>
          </div>
        </section>

        <section class="projects-section section-pad shell" id="projects">
          <div class="section-header reveal"><div><span class="section-number">03 / SELECTED WORK</span><p class="micro-label">THINGS I'VE BUILT & EXPLORED</p><h2>Ideas into<br /><span class="gradient-text">real projects.</span></h2></div><p class="section-description">관심 분야를 실제 결과물로 연결하는 과정입니다. 설계 의도와 기술적 선택, 그 과정에서 배운 점을 중요하게 생각합니다.</p></div>
          <div class="project-toolbar reveal"><div class="filter-tabs"><For each={["ALL", "CLOUD", "DEVELOPMENT"]}>{(item) => <button classList={{ selected: filter() === item }} onClick={() => setFilter(item)}>{item}<span>{item === "ALL" ? "02" : "01"}</span></button>}</For></div><span class="project-count">SHOWING {visibleProjects().length.toString().padStart(2, "0")} PROJECTS</span></div>
          <div class="project-grid">
            <For each={visibleProjects()}>{(project) => <article class={"project-card reveal " + project.color}><div class="project-art"><div class="project-art-grid" /><div class="project-art-glow" /><div class="project-art-icon"><project.icon size={74} strokeWidth={0.85} /></div><span class="project-art-no">{project.id}</span><span class="project-art-type">{project.type}</span><div class="project-art-orbit" /></div><div class="project-info"><div class="project-meta"><span>{project.category} / {project.state}</span><span>2026</span></div><h3>{project.title}</h3><p class="project-subtitle">{project.subtitle}</p><p class="project-description">{project.description}</p><div class="project-tags"><For each={project.tags}>{(tag) => <span>{tag}</span>}</For></div><a class="project-link" href={project.href} target="_blank" rel="noreferrer"><span>{project.linkLabel}</span><ArrowUpRight size={17} /></a></div></article>}</For>
          </div>
        </section>

        <section class="journey-section section-pad" id="journey">
          <div class="shell journey-layout">
            <div class="journey-heading reveal"><span class="section-number">04 / THE JOURNEY</span><p class="micro-label">ALWAYS IN PROGRESS</p><h2>Next stop:<br /><span class="gradient-text">what's possible.</span></h2><p>기초를 탄탄히 다지고 실제 운영 환경에 가까운 경험으로 역량을 넓혀갑니다. 배움은 현재 진행형입니다.</p><div class="journey-stamp"><GraduationCap size={24} /><span>LEARN<br />BUILD<br />REPEAT</span></div></div>
            <div class="timeline"><For each={timeline}>{(item) => <article class="timeline-item reveal"><div class="timeline-marker"><item.icon size={19} /></div><div class="timeline-content"><span class="timeline-no">PHASE {item.no}</span><h3>{item.title}</h3><p>{item.desc}</p></div><ArrowUpRight class="timeline-arrow" size={18} /></article>}</For></div>
          </div>
        </section>

        <section class="contact-section section-pad shell" id="contact">
          <div class="contact-panel reveal"><div class="contact-glow" /><div class="contact-top"><span class="section-number">05 / GET IN TOUCH</span><span class="contact-orbit"><Globe2 size={16} /> CONNECTING IDEAS</span></div><p class="micro-label">HAVE A GOOD CHALLENGE?</p><h2>Let's build<br /><span class="gradient-text">something meaningful.</span></h2><p class="contact-description">클라우드와 인프라 분야의 경험을 나누고 함께 성장할 기회를 기다립니다. 프로젝트와 학습 기록은 GitHub에서 확인할 수 있습니다.</p><a class="contact-button" href="https://github.com/ab3631" target="_blank" rel="noreferrer"><Github size={18} /> FIND ME ON GITHUB <ArrowUpRight size={17} /></a><div class="contact-decoration">AB<span>3631</span></div></div>
        </section>
      </main>

      <footer class="footer"><div class="shell footer-top"><a class="brand-mark" href="#home"><span class="brand-symbol">A</span><span>AB<span class="brand-muted">3631</span><small> CLOUD / DEVOPS</small></span></a><span>DESIGNED TO LEARN. BUILT TO LAST.</span><a href="#home">BACK TO TOP ↑</a></div><div class="shell footer-bottom"><span>© 2026 AB3631. ALL RIGHTS RESERVED.</span><span>POWERED BY SOLIDJS · THREE.JS · CURIOSITY</span></div></footer>
      <a class="floating-top" href="#home" aria-label="맨 위로"><ChevronDown size={18} /></a>
    </div>
  );
}
export default App;
