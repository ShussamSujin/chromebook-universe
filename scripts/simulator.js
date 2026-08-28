// ==========================================================================
// Chromebook Universe - Virtual ChromeOS Desktop Simulator Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initSimulator();
});

function initSimulator() {
  const launcherBtn = document.getElementById('simLauncherBtn');
  const launcherPopup = document.getElementById('simLauncherPopup');
  const quickSettingsBtn = document.getElementById('simQuickSettingsBtn');
  const quickSettingsPopup = document.getElementById('simQuickSettingsPopup');
  const phoneHubBtn = document.getElementById('simPhoneHubBtn');
  const phoneHubPopup = document.getElementById('simPhoneHubPopup');
  const simClock = document.getElementById('simClock');
  const termInput = document.getElementById('simTermInput');
  const termOutput = document.getElementById('simTermOutput');
  const geminiInput = document.getElementById('simGeminiInput');
  const geminiChatArea = document.getElementById('simGeminiChatArea');
  const geminiSendBtn = document.getElementById('simGeminiSendBtn');

  // 1. Clock Update
  function updateClock() {
    if (!simClock) return;
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? '오후' : '오전';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    simClock.textContent = `${ampm} ${hours}:${minutes}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Shelf Popups Toggle
  function closeAllPopups() {
    launcherPopup?.classList.remove('open');
    launcherBtn?.classList.remove('active');
    quickSettingsPopup?.classList.remove('open');
    phoneHubPopup?.classList.remove('open');
  }

  launcherBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = launcherPopup?.classList.contains('open');
    closeAllPopups();
    if (!isOpen) {
      launcherPopup?.classList.add('open');
      launcherBtn?.classList.add('active');
    }
  });

  quickSettingsBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = quickSettingsPopup?.classList.contains('open');
    closeAllPopups();
    if (!isOpen) {
      quickSettingsPopup?.classList.add('open');
    }
  });

  phoneHubBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = phoneHubPopup?.classList.contains('open');
    closeAllPopups();
    if (!isOpen) {
      phoneHubPopup?.classList.add('open');
    }
  });

  // Click outside to close popups
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sim-launcher-popup') && !e.target.closest('#simLauncherBtn')) {
      launcherPopup?.classList.remove('open');
      launcherBtn?.classList.remove('active');
    }
    if (!e.target.closest('.sim-quicksettings-popup') && !e.target.closest('#simQuickSettingsBtn')) {
      quickSettingsPopup?.classList.remove('open');
    }
    if (!e.target.closest('.sim-phonehub-popup') && !e.target.closest('#simPhoneHubBtn')) {
      phoneHubPopup?.classList.remove('open');
    }
  });

  // Quick Settings Toggles
  document.querySelectorAll('.qs-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
    });
  });

  // 3. Window Management
  const windows = {
    browser: document.getElementById('winBrowser'),
    files: document.getElementById('winFiles'),
    playstore: document.getElementById('winPlaystore'),
    terminal: document.getElementById('winTerminal'),
    gemini: document.getElementById('winGemini'),
    settings: document.getElementById('winSettings')
  };

  let highestZ = 25;

  window.openSimWindow = function(winKey) {
    closeAllPopups();
    const win = windows[winKey];
    if (!win) return;

    highestZ++;
    win.style.zIndex = highestZ;
    win.classList.add('active-window');

    // Update shelf icon indicator
    const shelfIcon = document.querySelector(`.shelf-app-icon[data-app="${winKey}"]`);
    if (shelfIcon) shelfIcon.classList.add('running');
  };

  window.closeSimWindow = function(winKey) {
    const win = windows[winKey];
    if (!win) return;
    win.classList.remove('active-window');

    const shelfIcon = document.querySelector(`.shelf-app-icon[data-app="${winKey}"]`);
    if (shelfIcon) shelfIcon.classList.remove('running');
  };

  window.bringToFront = function(winElement) {
    highestZ++;
    winElement.style.zIndex = highestZ;
  };

  // Attach click listeners to titlebars & window controls
  Object.keys(windows).forEach(key => {
    const win = windows[key];
    if (!win) return;

    win.addEventListener('mousedown', () => window.bringToFront(win));

    const closeBtn = win.querySelector('.win-btn.close');
    closeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      window.closeSimWindow(key);
    });

    const maxBtn = win.querySelector('.win-btn.maximize');
    maxBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      win.classList.toggle('maximized');
      if (win.classList.contains('maximized')) {
        win.style.top = '10px';
        win.style.left = '10px';
        win.style.width = 'calc(100% - 20px)';
        win.style.height = 'calc(100% - 70px)';
      } else {
        win.style.top = '60px';
        win.style.left = '60px';
        win.style.width = '620px';
        win.style.height = '380px';
      }
    });

    // Make window draggable by titlebar
    const titlebar = win.querySelector('.win-titlebar');
    if (titlebar) {
      let isDragging = false;
      let startX, startY, initialLeft, initialTop;

      titlebar.addEventListener('mousedown', (e) => {
        if (e.target.closest('.win-controls')) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = win.getBoundingClientRect();
        const parentRect = win.parentElement.getBoundingClientRect();
        initialLeft = rect.left - parentRect.left;
        initialTop = rect.top - parentRect.top;
        window.bringToFront(win);
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        win.style.left = `${Math.max(0, initialLeft + dx)}px`;
        win.style.top = `${Math.max(0, initialTop + dy)}px`;
      });

      document.addEventListener('mouseup', () => {
        isDragging = false;
      });
    }
  });

  // Shelf App Clicks
  document.querySelectorAll('.shelf-app-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      const app = icon.getAttribute('data-app');
      if (app) window.openSimWindow(app);
    });
  });

  // Launcher App Clicks
  document.querySelectorAll('.launcher-app-item').forEach(item => {
    item.addEventListener('click', () => {
      const app = item.getAttribute('data-app');
      if (app) window.openSimWindow(app);
    });
  });

  // 4. Virtual Desks
  document.querySelectorAll('.desk-item').forEach(desk => {
    desk.addEventListener('click', () => {
      document.querySelectorAll('.desk-item').forEach(d => d.classList.remove('active'));
      desk.classList.add('active');
    });
  });

  // 5. Interactive Crostini Linux Terminal
  if (termInput && termOutput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = termInput.value.trim();
        termInput.value = '';
        handleTerminalCommand(cmd);
      }
    });
  }

  function handleTerminalCommand(cmd) {
    const line = document.createElement('div');
    line.innerHTML = `<span class="terminal-prompt">user@penguin:~$</span> ${cmd}`;
    termOutput.appendChild(line);

    const response = document.createElement('div');
    response.style.color = '#cbd5e1';
    response.style.margin = '4px 0 8px';

    const lower = cmd.toLowerCase();
    if (lower === 'help') {
      response.innerHTML = `사용 가능한 명령어 목록:<br>
      - <b style="color:#38bdf8">uname -a</b> : Linux 커널 정보 확인<br>
      - <b style="color:#38bdf8">ls</b> : 현재 디렉토리 파일 목록<br>
      - <b style="color:#38bdf8">cat welcome.txt</b> : 크롬북 환영 메시지<br>
      - <b style="color:#38bdf8">python3</b> : 파이썬 3.12 실행 시뮬레이션<br>
      - <b style="color:#38bdf8">code .</b> : VS Code 실행<br>
      - <b style="color:#38bdf8">clear</b> : 터미널 화면 청소`;
    } else if (lower === 'ls') {
      response.innerHTML = `<span style="color:#60a5fa">Desktop</span> &nbsp; <span style="color:#60a5fa">Projects</span> &nbsp; <span style="color:#34d399">welcome.txt</span> &nbsp; <span style="color:#f59e0b">app.py</span>`;
    } else if (lower === 'uname -a') {
      response.innerHTML = `Linux penguin 6.6.137-08726-g6d9f8c6 #1 SMP PREEMPT Debian 12 (bookworm) x86_64 GNU/Linux`;
    } else if (lower === 'cat welcome.txt') {
      response.innerHTML = `🚀 ChromeOS Linux(Crostini) 환경에 오신 것을 환영합니다!<br>실제 데비안 12 리눅스 컨테이너에서 VS Code, Node.js, Python, Docker를 완벽하게 구동할 수 있습니다.`;
    } else if (lower === 'python3' || lower.startsWith('python')) {
      response.innerHTML = `Python 3.12.3 (main, Feb 2026)<br>[GCC 12.2.0] on linux<br>Type "help", "copyright", "credits" or "license" for more information.<br>&gt;&gt;&gt; print("Hello ChromeOS Developers!")<br><span style="color:#4ade80">Hello ChromeOS Developers!</span>`;
    } else if (lower === 'code .' || lower === 'code') {
      response.innerHTML = `Visual Studio Code를 시작하는 중... (성공적으로 연결되었습니다)`;
    } else if (lower === 'clear') {
      termOutput.innerHTML = '';
      return;
    } else if (cmd === '') {
      return;
    } else {
      response.innerHTML = `bash: ${cmd}: command not found. 도움말을 보려면 '<b style="color:#38bdf8">help</b>'를 입력하세요.`;
    }

    termOutput.appendChild(response);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  // 6. Interactive Gemini Assistant
  if (geminiSendBtn && geminiInput && geminiChatArea) {
    const sendGemini = () => {
      const txt = geminiInput.value.trim();
      if (!txt) return;
      geminiInput.value = '';

      // Append user msg
      const userBubble = document.createElement('div');
      userBubble.className = 'gemini-msg user';
      userBubble.textContent = txt;
      geminiChatArea.appendChild(userBubble);
      geminiChatArea.scrollTop = geminiChatArea.scrollHeight;

      // Simulate AI response
      setTimeout(() => {
        const aiBubble = document.createElement('div');
        aiBubble.className = 'gemini-msg ai';

        if (txt.includes('플러스') || txt.includes('Plus')) {
          aiBubble.innerHTML = `✨ <b>크롬북 플러스(Chromebook Plus)</b>는 인텔 Core i3 / AMD Ryzen 7000 이상, 8GB RAM, 1080p 웹캠을 갖춘 고성능 표준 모델입니다. Google AI 기능(Magic Eraser, 화상회의 조명 최적화, Gemini 통합)을 독점으로 지원합니다!`;
        } else if (txt.includes('배터리') || txt.includes('시간')) {
          aiBubble.innerHTML = `🔋 크롬북은 고효율 OS 아키텍처 덕분에 단 한 번 완충으로 평균 <b>10~14시간</b> 연속 사용이 가능합니다. 충전기 없이 하루 종일 외출해도 안심할 수 있습니다.`;
        } else if (txt.includes('보안') || txt.includes('백신')) {
          aiBubble.innerHTML = `🛡️ ChromeOS는 샌드박싱과 검증된 부팅(Verified Boot) 및 Titan-C 보안 칩이 하드웨어 레벨에서 보호하므로 <b>백신 소프트웨어 설치가 전혀 필요 없습니다.</b>`;
        } else {
          aiBubble.innerHTML = `✨ 안녕하세요! 크롬북 내장 Gemini AI입니다. 문서 요약, 글쓰기 도우미, 사진 배경 매직 지우개(Magic Eraser), 개발 코딩 질문 등 무엇이든 물어보세요!`;
        }

        geminiChatArea.appendChild(aiBubble);
        geminiChatArea.scrollTop = geminiChatArea.scrollHeight;
      }, 400);
    };

    geminiSendBtn.addEventListener('click', sendGemini);
    geminiInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendGemini();
    });
  }

  // Initial Open Windows for show
  setTimeout(() => {
    window.openSimWindow('browser');
  }, 400);
}
