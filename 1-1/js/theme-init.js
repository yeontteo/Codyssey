// 페이지가 그려지기 "전에" 저장된 테마를 적용해서, 새로고침할 때 밝은 화면이 번쩍이는 것을 막는다.
// 그래서 이 파일만 defer 없이 head에서 바로 실행한다.
(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved ?? (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
