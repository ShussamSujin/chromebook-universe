// ==========================================================================
// Chromebook Universe - Teacher Focused Core Application Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const data = window.CHROMEBOOK_DATA;
  if (!data) return;

  initThemeToggle();
  initMainTabs();
  renderClassroomReasons(data.classroomReasons);
  renderSplitFeatures(data.windowSplitFeatures);
  renderExtensions(data.chromeExtensions);
  renderClassroomApps(data.classroomApps);
  initKeyboardSection(data.keyboardGuide);
  renderTeacherFaq(data.teacherMyths);
  initTeacherQuiz(data.teacherQuiz);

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

// 2. Render Classroom Reasons (Why Great for Schools)
function renderClassroomReasons(reasons) {
  const container = document.getElementById('classroomReasonsGrid');
  if (!container) return;

  container.innerHTML = reasons.map(r => `
    <div class="classroom-reason-card">
      <span class="classroom-reason-badge">${r.badge}</span>
      <div class="classroom-reason-icon">
        <i data-lucide="${r.icon}"></i>
      </div>
      <h3 class="classroom-reason-title">${r.title}</h3>
      <div class="classroom-reason-subtitle">${r.subtitle}</div>
      <p class="classroom-reason-desc">${r.desc}</p>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// 3. Render Window Split & Multi-Tasking Features
function renderSplitFeatures(features) {
  const container = document.getElementById('splitFeaturesGrid');
  if (!container) return;

  container.innerHTML = features.map(f => `
    <div class="split-feature-card">
      <div class="split-key-badge-row">
        ${f.keys.map(k => `<span class="key-badge" style="font-size:0.85rem">${k}</span>`).join('')}
        ${f.keysRight ? `<span style="color:var(--text-muted); font-size:0.8rem; margin:0 4px">또는</span>${f.keysRight.map(k => `<span class="key-badge" style="font-size:0.85rem">${k}</span>`).join('')}` : ''}
      </div>
      <h3 class="split-feature-title">${f.title}</h3>
      <p class="split-feature-desc">${f.desc}</p>
      <div class="split-feature-tip">
        💡 <b>선생님 수업 팁:</b> ${f.tip}
      </div>
    </div>
  `).join('');
}

// 4. Render Recommended Chrome Extensions
function renderExtensions(extensions) {
  const container = document.getElementById('extensionsGrid');
  if (!container) return;

  container.innerHTML = extensions.map(ext => `
    <div class="extension-card">
      <div class="ext-header">
        <div class="ext-icon-wrap">
          <i data-lucide="${ext.icon}"></i>
        </div>
        <span class="section-badge" style="margin:0">${ext.badge}</span>
      </div>
      <h3 class="ext-title">${ext.name}</h3>
      <span class="ext-cat">${ext.cat}</span>
      <p class="ext-desc">${ext.desc}</p>
      <div class="ext-usecase">
        🎯 <b>교실 활용:</b> ${ext.useCase}
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// 5. Render Classroom Apps Collection
function renderClassroomApps(apps) {
  const container = document.getElementById('classroomAppsGrid');
  if (!container) return;

  container.innerHTML = apps.map(app => `
    <div class="classroom-app-card">
      <div class="app-header">
        <div class="app-icon-wrap">
          <i data-lucide="${app.icon}"></i>
        </div>
        <span class="section-badge" style="margin:0">${app.tag}</span>
      </div>
      <h3 class="app-title">${app.name}</h3>
      <span class="app-cat">${app.category}</span>
      <p class="app-desc">${app.desc}</p>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// 6. Interactive Keyboard & Shortcuts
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

  // Global helper to highlight key combos (e.g. from quick pills)
  window.highlightKeyCombo = function(keyArr) {
    playKeyClick();
    document.querySelectorAll('.kb-key').forEach(k => k.classList.remove('active-key'));
    keyArr.forEach(k => {
      const upper = k.toUpperCase();
      const targetKeys = document.querySelectorAll(`.kb-key[data-key="${upper}"], .kb-key[data-key="${k}"]`);
      targetKeys.forEach(tk => {
        tk.classList.add('active-key');
        setTimeout(() => tk.classList.remove('active-key'), 1200);
      });
    });

    const detail = kbData.shortcuts.find(s => s.keys.some(k => keyArr.includes(k.toUpperCase()) || keyArr.includes(k)));
    if (detail) {
      updateInspector(`단축키: ${detail.action}`, detail.easyGuide, detail.tip);
    }
  };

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
            ${s.keys.map(k => `<span class="key-badge">${k}</span>`).join('<span style="color:var(--text-muted); font-size:0.8rem">+</span>')}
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
        (shortcut.keyCodes || shortcut.keys).forEach(k => {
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
  function normalizeKey(e) {
    if (e.key === 'Escape') return 'ESC';
    if (e.key === 'Control') return 'CTRL';
    if (e.key === 'Alt') return 'ALT';
    if (e.key === 'Shift') return 'SHIFT';
    if (e.key === ' ' || e.code === 'Space') return 'SPACE';
    if (e.key === 'Backspace') return 'BACKSPACE';
    if (e.key === 'Enter') return 'ENTER';
    if (e.key === 'Tab') return 'TAB';
    if (e.key === 'Meta' || e.key === 'OS' || e.code === 'MetaLeft' || e.code === 'MetaRight') return 'SEARCH';
    if (e.key === 'HangulMode' || e.code === 'Lang1') return 'HANYOUNG';
    if (e.key === 'HanjaMode' || e.code === 'Lang2') return 'HANJA';
    if (e.key === 'ArrowLeft') return 'ARROWLEFT';
    if (e.key === 'ArrowRight') return 'ARROWRIGHT';
    if (e.key === 'ArrowUp') return 'ARROWUP';
    if (e.key === 'ArrowDown') return 'ARROWDOWN';
    if (e.key === 'F1') return 'BACK';
    if (e.key === 'F2') return 'FORWARD';
    if (e.key === 'F3' || e.key === 'F5') return 'RELOAD';
    if (e.key === 'F4' || e.key === 'F11') return 'FULLSCREEN';
    if (e.key === 'F5') return 'OVERVIEW';
    return e.key.toUpperCase();
  }

  window.addEventListener('keydown', (e) => {
    const key = normalizeKey(e);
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
    const key = normalizeKey(e);
    const activeKeys = document.querySelectorAll(`.kb-key[data-key="${key}"], .kb-key[data-key="${e.code}"]`);
    activeKeys.forEach(k => k.classList.remove('active-key'));
  });
}

// 7. Teacher FAQ (Myths & Practical Guide)
function renderTeacherFaq(myths) {
  const container = document.getElementById('teacherFaqGrid');
  if (!container) return;

  container.innerHTML = myths.map((m, idx) => `
    <div class="myth-accordion-item ${idx === 0 ? 'open' : ''}">
      <div class="myth-header">
        <div class="myth-question">
          <span class="verdict-tag verdict-true">해결책</span>
          <span>${m.question}</span>
        </div>
        <i data-lucide="chevron-down"></i>
      </div>
      <div class="myth-body">
        <div style="font-weight:700; color:var(--g-blue-light); margin-bottom:6px">💡 ${m.verdict}</div>
        ${m.answer}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.myth-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.myth-accordion-item');
      item.classList.toggle('open');
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

// 8. Teacher Certification Master Quiz
function initTeacherQuiz(questions) {
  const container = document.getElementById('teacherQuizContainer');
  if (!container) return;

  let currentQ = 0;
  let score = 0;

  function renderQ() {
    if (currentQ >= questions.length) {
      renderQuizResult();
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

        container.querySelectorAll('.cert-choice-btn').forEach(b => b.disabled = true);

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

  function renderQuizResult() {
    const isPass = score >= 4;
    container.innerHTML = `
      <div style="text-align:center; padding:1.5rem 0">
        <div style="font-size:3rem; margin-bottom:0.5rem">${isPass ? '🎓' : '📚'}</div>
        <span class="section-badge">${isPass ? '크롬북 수업 마스터 교사' : '연수 완료'}</span>
        <h3 style="font-size:1.8rem; font-weight:800; margin:0.75rem 0">${questions.length}문제 중 ${score}문제 정답!</h3>
        <p style="color:var(--text-secondary); max-width:500px; margin:0 auto 1.5rem">
          ${isPass 
            ? '축하합니다! 선생님은 이제 크롬북과 크롬 브라우저를 교실 수업에서 200% 활용할 수 있는 스마트 교실 마스터이십니다!' 
            : '아쉽게도 마스터 기준(4문제 이상)에 조금 못 미쳤습니다. 가이드를 다시 살펴보고 재도전해보세요!'}
        </p>
        <button class="btn-secondary" id="restartTeacherQuizBtn">
          <i data-lucide="rotate-ccw"></i>
          <span>다시 도전하기</span>
        </button>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();

    document.getElementById('restartTeacherQuizBtn')?.addEventListener('click', () => {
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
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    // Update URL hash smoothly
    if (history.pushState) {
      history.pushState(null, null, `#${tabId}`);
    } else {
      location.hash = tabId;
    }

    if (scroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      window.switchMainTab(tab);
    });
  });

  const currentHash = window.location.hash.replace('#', '');
  if (currentHash && document.getElementById(`pane-${currentHash}`)) {
    window.switchMainTab(currentHash, false);
  }

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (document.getElementById(`pane-${hash}`)) {
      window.switchMainTab(hash, false);
    }
  });
}
