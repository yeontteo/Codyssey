// =========================================================
// 설정값 (README에도 같은 값을 적어 두었다)
// =========================================================
const GITHUB_USERNAME = 'yeontteo';
const HEADER_SCROLL_THRESHOLD = 60; // 이 값 이상 스크롤하면 헤더 배경 변경
const SCROLL_TOP_THRESHOLD = 300; // 이 값 이상 스크롤하면 맨 위로 버튼 표시
const REVEAL_THRESHOLD = 0.2; // 요소가 20% 보이면 등장 애니메이션
const TYPING_TEXTS = ['소프트웨어학부 학생입니다.', '웹 인터랙션을 좋아합니다.', '매일 조금씩 성장 중입니다.'];

// =========================================================
// DOM 요소 선택 (한 곳에 모아 두면 어떤 요소를 쓰는지 한눈에 보인다)
// =========================================================
const root = document.documentElement;
const header = document.querySelector('.site-header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const scrollTopBtn = document.querySelector('#scroll-top');
const revealTargets = document.querySelectorAll('.reveal');
const typingEl = document.querySelector('#hero-typing');
const filterBar = document.querySelector('#filter-bar');
const projectArea = document.querySelector('#project-area');
const form = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');
const yearEl = document.querySelector('#year');

// =========================================================
// 1. 햄버거 메뉴
// =========================================================
const setMenuOpen = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  const isOpen = !navMenu.classList.contains('active');
  setMenuOpen(isOpen);
});

// =========================================================
// 2. 부드러운 스크롤 (메뉴 클릭 → 해당 섹션으로 이동)
// =========================================================
// 페이지 안의 모든 "#..." 링크(메뉴, 로고, CTA 버튼)에 적용
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault(); // 기본 동작(즉시 점프 + 주소창 변경) 방지
    target.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false); // 모바일에서 메뉴를 누르면 메뉴를 닫는다
  });
});

// =========================================================
// 3 & 4. 스크롤 이벤트: 헤더 배경 변경 + 맨 위로 버튼
// =========================================================
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당
  header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침했을 때 이미 스크롤된 위치일 수 있으니 처음에 한 번 실행

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================
// 5. 다크 모드  [상태 흐름 ①]
//    클릭 → theme 상태 변경 → data-theme 속성 반영(화면 변경) → localStorage 저장
// =========================================================
let theme = root.getAttribute('data-theme') ?? 'light'; // theme-init.js가 먼저 정해 둔 값

const renderTheme = () => {
  root.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // 1) 상태 변경
  localStorage.setItem('theme', theme); // 2) 저장
  renderTheme(); // 3) 화면 반영
});

renderTheme();

// =========================================================
// 6. 스크롤 애니메이션 (Intersection Observer)
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 더 관찰하지 않는다
    });
  },
  { threshold: REVEAL_THRESHOLD }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// =========================================================
// 7. Hero 타이핑 효과 (보너스)
// =========================================================
const startTyping = () => {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const current = TYPING_TEXTS[textIndex];
    charIndex += isDeleting ? -1 : 1;
    typingEl.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 50 : 110;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1500; // 다 쓰면 잠깐 멈춤
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % TYPING_TEXTS.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  };

  tick();
};

startTyping();

// =========================================================
// 8. Contact 폼 유효성 검사  [상태 흐름 ③]
//    입력 → 유효성 상태(errors) 변경 → 에러 메시지 표시/숨김
// =========================================================
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드별 검사 규칙: 문제가 있으면 에러 문구, 없으면 빈 문자열을 돌려준다
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

const fieldNames = Object.keys(validators); // ['name', 'email', 'message']
const errors = {}; // 상태: { name: '', email: '...', message: '' }
const touched = {}; // 사용자가 한 번이라도 제출했거나 입력을 마친 필드

const renderFieldError = (fieldName) => {
  const input = form.elements[fieldName];
  const errorEl = document.querySelector(`#${fieldName}-error`);
  const message = touched[fieldName] ? errors[fieldName] : '';

  errorEl.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

const validateField = (fieldName) => {
  const value = form.elements[fieldName].value.trim();
  errors[fieldName] = validators[fieldName](value);
};

fieldNames.forEach((fieldName) => {
  const input = form.elements[fieldName];

  // 입력할 때마다 다시 검사 (이미 에러를 본 필드는 고치는 즉시 메시지가 사라진다)
  input.addEventListener('input', () => {
    validateField(fieldName);
    renderFieldError(fieldName);
    formSuccess.textContent = '';
  });

  // 칸을 벗어나면 그때부터 에러를 보여준다 (타이핑 도중 빨간 글씨가 뜨지 않게)
  input.addEventListener('blur', () => {
    touched[fieldName] = true;
    validateField(fieldName);
    renderFieldError(fieldName);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 방지

  fieldNames.forEach((fieldName) => {
    touched[fieldName] = true;
    validateField(fieldName);
    renderFieldError(fieldName);
  });

  const firstInvalid = fieldNames.find((fieldName) => errors[fieldName]);
  if (firstInvalid) {
    form.elements[firstInvalid].focus();
    return;
  }

  const { value: name } = form.elements.name;
  formSuccess.textContent = `${name.trim()}님, 메시지가 전송되었습니다. 감사합니다!`;
  form.reset();
  fieldNames.forEach((fieldName) => {
    touched[fieldName] = false;
    renderFieldError(fieldName);
  });
});

// =========================================================
// 9. GitHub 프로젝트  [상태 흐름 ②]
//    API 호출 → status 변경(loading/success/error/empty) → renderProjects()
//    필터 클릭 → filter 변경 → renderProjects()  [상태 흐름 ④]
// =========================================================
const projectState = {
  status: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  filter: 'All',
  errorMessage: '',
};

// 상태를 바꾸는 유일한 통로. 바꾸고 나면 항상 다시 그린다.
const setProjectState = (changes) => {
  Object.assign(projectState, changes);
  renderProjects();
};

// API 데이터는 외부에서 온 글자라서, innerHTML에 넣기 전에 HTML 특수문자를 바꿔 둔다
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

// 저장소 1개 → 카드 HTML 1개
const createProjectCard = ({ name, html_url, description, language, stargazers_count, updated_at }) => `
  <article class="project-card">
    <h3 class="project-name">
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
    </h3>
    <p class="project-desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="project-meta">
      <span>💻 ${escapeHTML(language ?? 'etc')}</span>
      <span>⭐ ${stargazers_count}</span>
      <span>🕒 ${formatDate(updated_at)}</span>
    </div>
  </article>
`;

const renderFilterBar = () => {
  const { status, repos, filter } = projectState;

  if (status !== 'success') {
    filterBar.innerHTML = '';
    return;
  }

  // 저장소들의 언어만 뽑아서 중복 제거
  const languages = ['All', ...new Set(repos.map((repo) => repo.language ?? 'etc'))];

  filterBar.innerHTML = languages
    .map(
      (lang) => `
        <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}"
          aria-pressed="${lang === filter}">${escapeHTML(lang)}</button>
      `
    )
    .join('');
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;

  renderFilterBar();

  if (status === 'loading') {
    projectArea.innerHTML = `
      <div class="state-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>
    `;
    return;
  }

  if (status === 'error') {
    projectArea.innerHTML = `
      <div class="state-box state-error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn-primary" data-action="retry">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    projectArea.innerHTML = `
      <div class="state-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  // success
  const visibleRepos =
    filter === 'All' ? repos : repos.filter((repo) => (repo.language ?? 'etc') === filter);

  projectArea.innerHTML = `
    <div class="project-grid">
      ${visibleRepos.map(createProjectCard).join('')}
    </div>
  `;
};

const fetchProjects = async () => {
  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);

    // fetch는 403, 404 같은 응답에서도 실패(reject)하지 않는다. 그래서 직접 확인해서 던진다.
    if (!res.ok) {
      const reason =
        res.status === 403
          ? 'GitHub API 요청 한도(시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.'
          : `서버 응답 오류 (${res.status})`;
      throw new Error(reason);
    }

    const data = await res.json();
    const repos = data.filter((repo) => !repo.fork); // 내가 만든 저장소만

    if (repos.length === 0) {
      setProjectState({ status: 'empty', repos: [] });
      return;
    }

    setProjectState({ status: 'success', repos, filter: 'All' });
  } catch (error) {
    // 네트워크 끊김(fetch 자체 실패)과 위에서 던진 에러가 모두 여기로 온다
    console.error('GitHub API 오류:', error);
    setProjectState({ status: 'error', errorMessage: error.message });
  }
};

// 버튼이 JS로 계속 새로 그려지기 때문에, 부모에 이벤트를 한 번만 걸어 둔다 (이벤트 위임)
filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectState({ filter: button.dataset.lang });
});

projectArea.addEventListener('click', (event) => {
  if (event.target.closest('[data-action="retry"]')) {
    fetchProjects();
  }
});

fetchProjects();

// =========================================================
// 10. Footer 연도
// =========================================================
yearEl.textContent = new Date().getFullYear();
