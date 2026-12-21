import { For } from "solid-js";

const skills = [
  { title: "Cloud & Infrastructure", description: "클라우드 리소스와 네트워크의 기본 구조를 이해하고 직접 구성합니다.", tags: ["AWS", "VPC", "EC2", "ALB", "Route 53", "RDS", "S3"] },
  { title: "DevOps & Deployment", description: "배포 과정을 표준화하고 컨테이너 기반 실행 환경을 학습합니다.", tags: ["Docker", "Kubernetes", "Git", "GitHub", "CI/CD 기초"] },
  { title: "Development", description: "서비스와 인프라를 이해하는 데 필요한 프로그래밍 기초를 다집니다.", tags: ["Java", "Python", "C / C++", "SQL", "Linux"] },
  { title: "Operations Mindset", description: "서비스의 상태를 관찰하고 문제를 추적하는 운영 역량을 키웁니다.", tags: ["로그 분석", "모니터링 기초", "네트워크 기초", "문서화"] },
];
const projects = [
  { type: "AWS ARCHITECTURE", state: "설계·학습", title: "쇼핑몰 주문 웹 서비스 인프라 설계", description: "AWS 서울 리전을 기준으로 사용자 규모에 따른 인프라 확장 단계를 설계합니다. 가용 영역 분리, 로드 밸런싱, 데이터베이스 고가용성을 고려합니다.", tags: ["AWS", "VPC", "ALB", "EC2", "RDS Multi-AZ"] },
  { type: "VR · EDUCATION", state: "프로젝트", title: "Coding Room", description: "VR 환경에서 퍼즐을 해결하는 교육형 방탈출 프로젝트입니다. 체험을 통해 문제 해결에 흥미를 느끼고 이후 학습으로 연결하는 경험을 기획했습니다.", tags: ["Unity", "XR Interaction Toolkit", "Problem Solving"] },
];

function App() {
  return (
    <>
      <a class="skip-link" href="#main">본문 바로가기</a>
      <header class="site-header">
        <nav class="shell nav" aria-label="주요 메뉴">
          <a class="brand" href="#home" aria-label="맨 위로 이동">CLOUD / DEVOPS</a>
          <ul class="nav-links">
            <li><a href="#about">소개</a></li><li><a href="#skills">기술</a></li><li><a href="#projects">프로젝트</a></li><li><a href="#growth">성장 계획</a></li><li><a href="#contact">연락</a></li>
          </ul>
        </nav>
      </header>
      <main id="main" class="shell">
        <section class="hero" id="home" aria-labelledby="hero-title">
          <div>
            <span class="eyebrow">Cloud · DevOps · Infrastructure</span>
            <h1 id="hero-title">안정적인 서비스를 만드는<br /><span>클라우드 엔지니어</span>를 꿈꿉니다.</h1>
            <p class="hero-copy">AWS 클라우드와 DevOps, 인프라 자동화를 중심으로 배우고 직접 구축하며 성장하고 있습니다. 작은 실습도 기록하고 개선하며 운영 관점으로 생각하는 엔지니어가 되겠습니다.</p>
            <div class="hero-actions"><a class="button" href="#projects">프로젝트 보기</a><a class="button secondary" href="#contact">연락하기</a></div>
          </div>
          <aside class="hero-card" aria-label="현재 목표">
            <span class="card-label">CURRENT FOCUS</span><strong>AWS &amp; DevOps</strong>
            <p>클라우드 인프라의 구성부터 배포, 모니터링, 장애 대응까지 서비스 운영에 필요한 기반을 차근차근 익히고 있습니다.</p>
            <span class="status">꾸준히 학습하고 실습 중</span>
          </aside>
        </section>
        <section id="about" aria-labelledby="about-title">
          <div class="section-heading"><span class="eyebrow">About</span><h2 id="about-title">배우는 과정을 결과로 연결합니다.</h2><p>컴퓨터공학을 공부하며 소프트웨어가 안정적으로 실행되는 환경과 그 환경을 뒷받침하는 인프라에 관심을 갖게 되었습니다.</p></div>
          <div class="grid">
            <article class="z-card"><h3>관심 분야</h3><p>AWS 기반 클라우드 아키텍처, 컨테이너 오케스트레이션, CI/CD, 모니터링과 안정적인 서비스 운영에 관심이 있습니다.</p></article>
            <article class="z-card"><h3>일하는 방식</h3><p>문제를 작게 나누어 원인을 확인하고, 문서화와 반복 가능한 자동화를 통해 같은 문제가 다시 발생하지 않도록 개선하는 것을 지향합니다.</p></article>
          </div>
        </section>
        <section id="skills" aria-labelledby="skills-title">
          <div class="section-heading"><span class="eyebrow">Skills</span><h2 id="skills-title">학습하고 있는 기술</h2><p>실습과 프로젝트를 통해 익히고 있는 기술입니다. 숙련도는 프로젝트 경험과 함께 계속 확장하고 있습니다.</p></div>
          <div class="grid">
            <For each={skills}>{(skill) => <article class="z-card"><h3>{skill.title}</h3><p>{skill.description}</p><ul class="skill-list"><For each={skill.tags}>{(tag) => <li>{tag}</li>}</For></ul></article>}</For>
          </div>
        </section>
        <section id="projects" aria-labelledby="projects-title">
          <div class="section-heading"><span class="eyebrow">Projects</span><h2 id="projects-title">실습과 프로젝트</h2><p>설계 의도와 트레이드오프를 설명할 수 있는 프로젝트를 만드는 것을 목표로 합니다.</p></div>
          <div class="grid">
            <For each={projects}>{(project) => <article class="project-card"><div class="project-top"><span class="project-type">{project.type}</span><span class="project-state">{project.state}</span></div><h3>{project.title}</h3><p>{project.description}</p><ul class="skill-list"><For each={project.tags}>{(tag) => <li>{tag}</li>}</For></ul></article>}</For>
          </div>
        </section>
        <section id="growth" aria-labelledby="growth-title">
          <div class="section-heading"><span class="eyebrow">Growth</span><h2 id="growth-title">앞으로의 성장 계획</h2><p>기초를 탄탄히 다지고, 실제 운영 환경에 가까운 경험으로 역량을 넓혀가겠습니다.</p></div>
          <div class="steps">
            <article class="step"><h3>클라우드 기초 강화</h3><p>네트워크, IAM, 컴퓨팅, 스토리지, 데이터베이스의 동작 원리와 보안 설정을 익힙니다.</p></article>
            <article class="step"><h3>자동화와 배포</h3><p>컨테이너와 CI/CD를 활용해 일관되고 반복 가능한 배포 파이프라인을 구성합니다.</p></article>
            <article class="step"><h3>운영 관점 확장</h3><p>모니터링, 로그, 비용 최적화, 백업과 장애 복구를 실습하며 신뢰성 있는 인프라를 고민합니다.</p></article>
          </div>
        </section>
        <section id="contact" aria-labelledby="contact-title"><div class="contact"><span class="eyebrow">Contact</span><h2 id="contact-title">함께 배우고 성장하겠습니다.</h2><p>클라우드와 인프라 분야의 경험을 나누고 협업할 기회를 기다립니다. 프로젝트와 학습 기록은 GitHub에서 확인할 수 있습니다.</p><a class="button" href="https://github.com/ab3631" target="_blank" rel="noopener noreferrer">GitHub 방문하기 ↗</a></div></section>
      </main>
      <footer><div class="shell footer-inner"><span>© 2026 Cloud &amp; DevOps Portfolio</span><span>배우고, 만들고, 개선합니다.</span></div></footer>
    </>
  );
}
export default App;
