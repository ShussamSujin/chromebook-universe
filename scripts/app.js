// ==========================================================================
// Chromebook Universe - Core Application Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const data = window.CHROMEBOOK_DATA;
  if (!data) return;

  initThemeToggle();
  initMainTabs();
  renderPillars(data.pillars);
  initEcosystem(data.ecosystem);
  renderLineups(data.lineups);
  initKeyboardSection(data.keyboardGuide);
  renderMythbusters(data.myths);
  initFinderQuiz(data.quizSteps);
  initCertificationQuiz(data.certificationQuiz);

  if (window.lucide) {
    window.lucide.createIcons();
  }
});

// 1. Theme Toggle
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('chromebook_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('chromebook_theme', next);
  });
}

// 2. Render Core Pillars
function renderPillars(pillars) {
  const container = document.getElementById('pillarsGrid');
  if (!container) return;

  container.innerHTML = pillars.map(p => `
    <div class="pillar-card">
      <div class="pillar-icon-box">
        <i data-lucide="${p.icon}"></i>
      </div>
      <div class="pillar-stat">${p.stats.number}</div>
      <div class="pillar-stat-label">${p.stats.label}</div>
      <h3 class="pillar-title">${p.title}</h3>
      <p class="pillar-desc">${p.desc}</p>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// 3. Triple App Ecosystem Tabs
function initEcosystem(ecoData) {
  const tabBtns = document.querySelectorAll('.eco-tab-btn');
  const bannerEl = document.getElementById('ecoBanner');
  const appsGridEl = document.getElementById('ecoAppsGrid');

  function showTab(type) {
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-tab') === type));
    const eco = ecoData[type];
    if (!eco || !bannerEl || !appsGridEl) return;

    bannerEl.innerHTML = `
      <div class="eco-banner-info">
        <span class="section-badge">${eco.badge}</span>
        <h3>${eco.name}</h3>
        <p>${eco.description}</p>
      </div>
      <ul class="eco-features-list">
        ${eco.features.map(f => `
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>
    `;

    appsGridEl.innerHTML = eco.apps.map(app => `
      <div class="eco-app-item">
        <div class="eco-app-icon">
          <i data-lucide="${app.icon}"></i>
        </div>
        <div class="eco-app-details">
          <h4>${app.name}</h4>
          <span class="eco-app-cat">${app.cat}</span>
          <p class="eco-app-desc">${app.desc}</p>
        </div>
      </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showTab(btn.getAttribute('data-tab'));
    });
  });

  showTab('web');
}

// 4. Lineups & Specs Matrix
function renderLineups(lineups) {
  const container = document.getElementById('lineupsGrid');
  if (!container) return;

  container.innerHTML = lineups.map(item => `
    <div class="lineup-card ${item.id === 'chromebook-plus' ? 'featured' : ''}">
      <span class="lineup-badge">${item.badge}</span>
      <h3 class="lineup-title">${item.title}</h3>
      <div class="lineup-target">${item.target}</div>
      <div class="lineup-price">${item.priceRange}</div>
      <ul class="lineup-specs">
        <li class="lineup-spec-item"><span class="spec-key">프로세서</span><span class="spec-val">${item.cpu}</span></li>
        <li class="lineup-spec-item"><span class="spec-key">메모리</span><span class="spec-val">${item.ram}</span></li>
        <li class="lineup-spec-item"><span class="spec-key">저장용량</span><span class="spec-val">${item.storage}</span></li>
        <li class="lineup-spec-item"><span class="spec-key">화면규격</span><span class="spec-val">${item.display}</span></li>
        <li class="lineup-spec-item"><span class="spec-key">배터리</span><span class="spec-val">${item.battery}</span></li>
        <li class="lineup-spec-item"><span class="spec-key">AI 기능</span><span class="spec-val" style="color:var(--g-blue-light)">${item.aiFeatures}</span></li>
      </ul>
    </div>
  `).join('');
}

// 5. Interactive Keyboard & Shortcuts
function initKeyboardSection(kbData) {
  const tableBody = document.getElementById('shortcutsTableBody');
  const searchInput = document.getElementById('shortcutSearchInput');
  const inspectorName = document.getElementById('kbInspectorKeyName');
  const inspectorDesc = document.getElementById('kbInspectorDesc');
  const inspectorTip = document.getElementById('kbInspectorTip');
  const soundToggleBtn = document.getElementById('kbSoundToggleBtn');

  let soundEnabled = true;

  // Web Audio API Soft Keyboard Click Synthesizer
  function playKeyClick() {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const audioCtx = new AudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.04);
    } catch (e) {}
  }

  soundToggleBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle('active', soundEnabled);
    soundToggleBtn.innerHTML = soundEnabled 
      ? `<i data-lucide="volume-2" style="width:16px;height:16px"></i><span>타건음 ON</span>`
      : `<i data-lucide="volume-x" style="width:16px;height:16px"></i><span>타건음 OFF</span>`;
    if (window.lucide) window.lucide.createIcons();
  });

  // Update Inspector Card
  function updateInspector(title, desc, tip) {
    if (inspectorName) inspectorName.innerHTML = `<i data-lucide="sparkles" style="width:16px;height:16px"></i><span>${title}</span>`;
    if (inspectorDesc) inspectorDesc.textContent = desc;
    if (inspectorTip) inspectorTip.textContent = tip ? `⭐ 꿀팁: ${tip}` : '';
    if (window.lucide) window.lucide.createIcons();
  }

  // Render Shortcuts Table with Interactive Row Click
  function renderShortcuts(filter = '') {
    if (!tableBody) return;
    const lower = filter.toLowerCase();
    const filtered = kbData.shortcuts.filter(s => 
      s.action.toLowerCase().includes(lower) || 
      s.category.toLowerCase().includes(lower) ||
      (s.easyGuide && s.easyGuide.toLowerCase().includes(lower)) ||
      s.keys.some(k => k.toLowerCase().includes(lower))
    );

    tableBody.innerHTML = filtered.map((s, idx) => `
      <tr class="shortcut-row" data-idx="${idx}">
        <td><span class="section-badge" style="font-size:0.75rem">${s.category}</span></td>
        <td>
          <div style="display:flex; align-items:center; flex-wrap:wrap; gap:4px">
            ${s.keys.map(k => `<span class="key-badge">${k === 'SEARCH' ? '🔍 Everything' : k}</span>`).join('<span style="color:var(--text-muted); font-size:0.8rem">+</span>')}
          </div>
        </td>
        <td>
          <div style="font-weight: 700; color:var(--text-primary); margin-bottom:2px">${s.action}</div>
          <div style="font-size: 0.85rem; color:var(--text-secondary)">${s.easyGuide || ''}</div>
        </td>
      </tr>
    `).join('');

    // Attach click & hover events to shortcut rows
    tableBody.querySelectorAll('.shortcut-row').forEach((row, index) => {
      const shortcut = filtered[index];
      if (!shortcut) return;

      const highlightShortcut = () => {
        playKeyClick();
        updateInspector(`단축키: ${shortcut.action}`, shortcut.easyGuide, shortcut.tip);

        // Highlight matching keyboard keys
        document.querySelectorAll('.kb-key').forEach(k => k.classList.remove('active-key'));
        shortcut.keys.forEach(k => {
          const keyUpper = k.toUpperCase();
          const targetKeys = document.querySelectorAll(`.kb-key[data-key="${keyUpper}"], .kb-key[data-key="${k}"]`);
          targetKeys.forEach(tk => {
            tk.classList.add('active-key');
            setTimeout(() => tk.classList.remove('active-key'), 1200);
          });
        });
      };

      row.addEventListener('click', highlightShortcut);
      row.addEventListener('mouseenter', highlightShortcut);
    });
  }

  searchInput?.addEventListener('input', (e) => {
    renderShortcuts(e.target.value);
  });

  renderShortcuts();

  // Virtual Keyboard Keys Click & Hover
  document.querySelectorAll('.kb-key').forEach(keyEl => {
    const keyVal = keyEl.getAttribute('data-key');
    const detail = kbData.keyDetails[keyVal] || { 
      name: `키 [${keyVal}]`, 
      easyDesc: `키보드의 [${keyVal}] 키입니다.`, 
      tip: `단축키와 조합하여 다양하게 활용할 수 있습니다.` 
    };

    keyEl.addEventListener('click', () => {
      playKeyClick();
      keyEl.classList.add('active-key');
      setTimeout(() => keyEl.classList.remove('active-key'), 300);
      updateInspector(detail.name, detail.easyDesc, detail.tip);
    });

    keyEl.addEventListener('mouseenter', () => {
      updateInspector(detail.name, detail.easyDesc, detail.tip);
    });
  });

  // Physical Keypress Listener
  window.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    const activeKeys = document.querySelectorAll(`.kb-key[data-key="${key}"], .kb-key[data-key="${e.code}"]`);
    if (activeKeys.length > 0) {
      playKeyClick();
      activeKeys.forEach(k => k.classList.add('active-key'));
      const keyVal = activeKeys[0].getAttribute('data-key');
      const detail = kbData.keyDetails[keyVal];
      if (detail) {
        updateInspector(detail.name, detail.easyDesc, detail.tip);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    const key = e.key.toUpperCase();
    const activeKeys = document.querySelectorAll(`.kb-key[data-key="${key}"], .kb-key[data-key="${e.code}"]`);
    activeKeys.forEach(k => k.classList.remove('active-key'));
  });
}

// 6. Mythbusters Accordion
function renderMythbusters(myths) {
  const container = document.getElementById('mythsGrid');
  if (!container) return;

  container.innerHTML = myths.map((m, idx) => `
    <div class="myth-accordion-item ${idx === 0 ? 'open' : ''}">
      <div class="myth-header">
        <div class="myth-question">
          <span class="verdict-tag ${m.verdict.startsWith('FALSE') ? 'verdict-false' : 'verdict-true'}">${m.verdict.split(' ')[0]}</span>
          <span>${m.question}</span>
        </div>
        <i data-lucide="chevron-down"></i>
      </div>
      <div class="myth-body">
        ${m.answer}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.myth-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.myth-accordion-item');
      item.classList.toggle('open');
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

// 7. Find My Chromebook (Quiz)
function initFinderQuiz(steps) {
  const container = document.getElementById('finderQuizContainer');
  if (!container) return;

  let currentStep = 0;
  let answers = {};

  function renderStep() {
    if (currentStep >= steps.length) {
      renderResult();
      return;
    }

    const step = steps[currentStep];
    const progress = ((currentStep + 1) / steps.length) * 100;

    container.innerHTML = `
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: ${progress}%"></div>
      </div>
      <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.5rem">질문 ${currentStep + 1} / ${steps.length}</div>
      <h3 class="quiz-step-title">${step.question}</h3>
      <div class="quiz-options-list">
        ${step.options.map((opt, i) => `
          <button class="quiz-opt-btn" data-val="${opt.value}">
            <span>${opt.label}</span>
            <i data-lucide="arrow-right" style="width:18px;height:18px;opacity:0.5"></i>
          </button>
        `).join('')}
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    container.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        answers[step.id] = btn.getAttribute('data-val');
        currentStep++;
        renderStep();
      });
    });
  }

  function renderResult() {
    let recModel = "크롬북 플러스 (Chromebook Plus)";
    let recBadge = "구글 공인 프리미엄 표준";
    let recDesc = "뛰어난 인텔/AMD CPU 성능과 8GB RAM, 구글 AI 기능(매직 이레이저, 화상회의 조명 최적화, Gemini)이 기본 탑재되어 있어 대학 과제, 업무, 영상 편집 및 멀티태스킹에 가장 완벽합니다.";

    if (answers.primaryUse === 'study' || answers.budget === 'low') {
      recModel = "가성비 표준 크롬북 (Standard Chromebook)";
      recBadge = "가성비 & 온라인 학습 최강";
      recDesc = "초·중·고등학생 학습, EBS 인강, 넷플릭스 영상 감상, 가벼운 웹서핑에 20~30만 원대 최고의 효율을 자랑합니다.";
    } else if (answers.primaryUse === 'pen' || answers.formFactor === 'convertible' || answers.formFactor === 'detachable') {
      recModel = "2-in-1 컨버터블 / 디스플레이 분리형 크롬북";
      recBadge = "디지털 필기 & 360도 자유로운 변형";
      recDesc = "USI 스타일러스 펜으로 GoodNotes/Squid 필기와 PDF 논문 첨삭이 가능하며, 키보드를 젖혀 태블릿이나 텐트 모드로 감상하기에 가장 좋습니다.";
    } else if (answers.primaryUse === 'pro') {
      recModel = "크롬북 플러스 & 리눅스(Crostini) 개발 스펙";
      recBadge = "전문가 & 개발자 & 게이밍";
      recDesc = "16GB RAM 및 Core i5/i7 기반으로 리눅스 가상화 환경(VS Code, Docker, Python) 및 클라우드 게이밍을 최상의 성능으로 구동할 수 있습니다.";
    }

    container.innerHTML = `
      <div class="quiz-result-card">
        <span class="result-badge">${recBadge}</span>
        <h3 class="result-title">추천: ${recModel}</h3>
        <p class="result-desc">${recDesc}</p>
        <button class="btn-primary" id="retryQuizBtn" style="margin: 0 auto">
          <i data-lucide="rotate-ccw"></i>
          <span>다시 진단해보기</span>
        </button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    document.getElementById('retryQuizBtn')?.addEventListener('click', () => {
      currentStep = 0;
      answers = {};
      renderStep();
    });
  }

  renderStep();
}

// 8. Certification Master Quiz
function initCertificationQuiz(questions) {
  const container = document.getElementById('certQuizContainer');
  if (!container) return;

  let currentQ = 0;
  let score = 0;

  function renderQ() {
    if (currentQ >= questions.length) {
      renderCertResult();
      return;
    }

    const q = questions[currentQ];
    container.innerHTML = `
      <div style="font-size:0.85rem; color:var(--g-blue-light); font-weight:700; margin-bottom:0.5rem">문제 ${currentQ + 1} / ${questions.length}</div>
      <h3 style="font-size:1.35rem; font-weight:800; margin-bottom:1.5rem">${q.q}</h3>
      <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.5rem">
        ${q.options.map((opt, idx) => `
          <button class="quiz-opt-btn cert-choice-btn" data-idx="${idx}">
            <span>${idx + 1}. ${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="certFeedbackArea" style="min-height:40px"></div>
    `;

    container.querySelectorAll('.cert-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = parseInt(btn.getAttribute('data-idx'));
        const fbArea = document.getElementById('certFeedbackArea');
        const isCorrect = choice === q.answer;

        if (isCorrect) {
          score++;
          btn.style.borderColor = 'var(--g-green)';
          btn.style.background = 'rgba(16, 185, 129, 0.15)';
          fbArea.innerHTML = `<div style="color:var(--g-green); font-weight:700; margin-bottom:0.75rem">정답입니다! 🎉</div><p style="font-size:0.875rem; color:var(--text-secondary)">${q.explanation}</p>`;
        } else {
          btn.style.borderColor = 'var(--g-red)';
          btn.style.background = 'rgba(239, 68, 68, 0.15)';
          fbArea.innerHTML = `<div style="color:var(--g-red); font-weight:700; margin-bottom:0.75rem">오답입니다. (정답: ${q.answer + 1}번)</div><p style="font-size:0.875rem; color:var(--text-secondary)">${q.explanation}</p>`;
        }

        // Disable all buttons
        container.querySelectorAll('.cert-choice-btn').forEach(b => b.disabled = true);

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary';
        nextBtn.style.marginTop = '1rem';
        nextBtn.textContent = currentQ === questions.length - 1 ? '결과 확인하기' : '다음 문제';
        nextBtn.addEventListener('click', () => {
          currentQ++;
          renderQ();
        });
        fbArea.appendChild(nextBtn);
      });
    });
  }

  function renderCertResult() {
    const isPass = score >= 4;
    container.innerHTML = `
      <div style="text-align:center; padding:1.5rem 0">
        <div style="font-size:3rem; margin-bottom:0.5rem">${isPass ? '🎓' : '📚'}</div>
        <span class="section-badge">${isPass ? 'CHROMEBOOK MASTER' : '학습 완료'}</span>
        <h3 style="font-size:1.8rem; font-weight:800; margin:0.75rem 0">${questions.length}문제 중 ${score}문제 정답!</h3>
        <p style="color:var(--text-secondary); max-width:500px; margin:0 auto 1.5rem">
          ${isPass 
            ? '축하합니다! 크롬북의 생태계와 핵심 기능을 마스터하셨습니다. 이제 스마트하고 가벼운 클라우드 컴퓨팅을 만끽하세요!' 
            : '아쉽게도 마스터 기준(4문제 이상)에 조금 못 미쳤습니다. 가이드를 다시 살펴보고 재도전해보세요!'}
        </p>
        <button class="btn-secondary" id="restartCertBtn">
          <i data-lucide="rotate-ccw"></i>
          <span>다시 도전하기</span>
        </button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    document.getElementById('restartCertBtn')?.addEventListener('click', () => {
      currentQ = 0;
      score = 0;
      renderQ();
    });
  }

  renderQ();
}

// 9. Top Main Category Tabs Management
function initMainTabs() {
  const tabBtns = document.querySelectorAll('.main-tab-btn');

  window.switchMainTab = function(tabId, scroll = true) {
    if (!tabId) tabId = 'home';
    const targetPane = document.getElementById(`pane-${tabId}`);
    if (!targetPane) return;

    // Update active tab panes
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    targetPane.classList.add('active');

    // Update active tab buttons
    tabBtns.forEach(btn => {
      const isTarget = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', isTarget);
      if (isTarget) {
        // Auto scroll tab into view horizontally in strip
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    // Update URL hash smoothly
    if (history.pushState) {
      history.pushState(null, null, `#${tabId}`);
    } else {
      location.hash = tabId;
    }

    // Scroll to top of viewport
    if (scroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Button clicks
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      window.switchMainTab(tab);
    });
  });

  // Handle URL hash on load
  const currentHash = window.location.hash.replace('#', '');
  if (currentHash && document.getElementById(`pane-${currentHash}`)) {
    window.switchMainTab(currentHash, false);
  }

  // Handle browser back/forward
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (document.getElementById(`pane-${hash}`)) {
      window.switchMainTab(hash, false);
    }
  });
}
