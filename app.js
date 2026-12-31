(() => {
  const THEMES = ['2049-violet', 'obsidian-purple', 'las-vegas-2049'];
  let themeIdx = 0;
  let lang = 'en';
  let overdrive = false;
  const history = [];
  let historyPtr = -1;

  const I18N = {
    pt: {
      ff_role_k: 'Função',
      ff_role_v: 'Applied AI (LLMs) & Web Design',
      ff_focus_k: 'Foco',
      ff_loc_k: 'Base',
      ff_status_k: 'Status',
      ff_status_v: 'disponível p/ projetos fechados',
      hero_h1: 'Engenharia de LLMs e IA Aplicada com Web Design sob medida.',
      hero_p:
        'Sou Ellyan Gonzalez — Engenheiro de Software com 3+ anos levando LLMs, pipelines RAG, agentes de IA e gateways (LiteLLM) para produção, aliado a Web Design autoral, UI/UX responsivo e desenvolvimento em React, Python e APIs.',
      cta_projects: 'Ver projetos ao vivo →',
      cta_resume: 'Currículo (EN / PDF)',
      cta_contact: 'Entrar em contato',
      proj_hint: '3 demos interativos ao vivo + 1 sistema autônomo em produção',
      p1_title: 'Instituto Nogueira · Clínica Editorial',
      p1_desc:
        'Site institucional com direção visual editorial, tipografia clássica, especialidades numeradas e agendamento responsivo para clínicas e consultórios.',
      p2_title: 'Bruno Rocha · Consultoria & Planos',
      p2_desc:
        'Página de serviços em design suíço de alto contraste, com alternância interativa de cobrança (Mensal/Trimestral), método em etapas e FAQ.',
      p3_title: 'Verba · Consulta de Contratos com IA (RAG)',
      p3_desc:
        'Aplicação web em tela dividida com visualizador de contrato + chat de IA fundamentado que grifa automaticamente a cláusula citada.',
      p4_title: 'Freela Radar · Agente Autônomo de Triagem',
      p4_desc:
        'Sistema serverless em Python + FastAPI que monitora APIs e e-mails em tempo real, ranqueia oportunidades com Gemini/Groq e entrega análises + copiloto de negociação no Telegram.',
      open_demo: 'Abrir demo ao vivo ↗',
      inspect_radar: 'Inspecionar arquitetura no terminal →',
      contact_h2: 'Vamos tirar seu projeto do papel?',
      contact_p:
        'Disponível para projetos pontuais de criação de sites, aplicações web em React, integrações de APIs e soluções com IA aplicada.',
      copy_btn: 'Copiar',
      copied_btn: 'Copiado!',
      footer_rice: 'INTERLINKED · Arch Linux + Hyprland',
      term_placeholder: "digite 'help' ou clique acima...",
    },
    en: {
      ff_role_k: 'Role',
      ff_role_v: 'Applied AI (LLMs) & Web Design',
      ff_focus_k: 'Focus',
      ff_loc_k: 'Base',
      ff_status_k: 'Status',
      ff_status_v: 'open for fixed-scope projects',
      hero_h1: 'Applied AI & LLM engineering paired with bespoke Web Design.',
      hero_p:
        "I'm Ellyan Gonzalez — a Software Engineer with 3+ years bringing LLMs, RAG pipelines, AI agents, and LiteLLM gateways to production, combined with bespoke Web Design, responsive UI/UX, React, Python, and APIs.",
      cta_projects: 'Explore live projects →',
      cta_resume: 'Resume (EN / PDF)',
      cta_contact: 'Get in touch',
      proj_hint: '3 live interactive demos + 1 autonomous production AI system',
      p1_title: 'Instituto Nogueira · Editorial Clinic Site',
      p1_desc:
        'Editorial website for boutique healthcare clinics featuring classic serif typography, numbered specialty rows, and responsive appointment requests.',
      p2_title: 'Bruno Rocha · Coaching & Pricing Site',
      p2_desc:
        'High-contrast Swiss-style service page with interactive billing toggle (Monthly/Quarterly), structured methodology, and collapsible FAQ.',
      p3_title: 'Verba · AI Contract Review App (RAG)',
      p3_desc:
        'Split-screen web application pairing a live contract viewer with grounded LLM Q&A that automatically highlights cited clauses.',
      p4_title: 'Freela Radar · Autonomous AI Triage Bot',
      p4_desc:
        'Serverless Python + FastAPI system polling live project APIs and email alerts, scoring opportunities with Gemini/Groq, and delivering Telegram alerts + negotiation copilot.',
      open_demo: 'Open live demo ↗',
      inspect_radar: 'Inspect architecture in terminal →',
      contact_h2: "Let's build your next project?",
      contact_p:
        'Available for fixed-scope websites, React web apps, API integrations, and practical Applied AI workflows.',
      copy_btn: 'Copy',
      copied_btn: 'Copied!',
      footer_rice: 'INTERLINKED · Arch Linux + Hyprland',
      term_placeholder: "type 'help' or click a command...",
    },
  };

  // === Blade Runner 2049 Atmospheric Rain + Holographic Dust Canvas ===
  const canvas = document.getElementById('brCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    const drops = [];
    const embers = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 65; i++) {
      drops.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        len: 14 + Math.random() * 26,
        speed: 3.2 + Math.random() * 5.2,
        isAmber: Math.random() < 0.24,
      });
    }
    for (let i = 0; i < 28; i++) {
      embers.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.9 + Math.random() * 1.9,
        vx: -0.25 + Math.random() * 0.5,
        vy: -0.2 - Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        isAmber: Math.random() < 0.45,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      const styles = getComputedStyle(document.documentElement);
      const rainA = styles.getPropertyValue('--rain-a').trim() || 'rgba(192,132,252,0.34)';
      const rainB = styles.getPropertyValue('--rain-b').trim() || 'rgba(245,158,11,0.24)';

      // Slanted neon rain streaks
      ctx.lineWidth = overdrive ? 1.4 : 1;
      const mult = overdrive ? 1.9 : 1;
      for (const d of drops) {
        ctx.strokeStyle = d.isAmber ? rainB : rainA;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - (overdrive ? 4 : 2.5), d.y + d.len * (overdrive ? 1.35 : 1));
        ctx.stroke();

        d.y += d.speed * mult;
        d.x -= 0.45 * mult;
        if (d.y > h + 30) {
          d.y = -d.len;
          d.x = Math.random() * (w + 80);
        }
      }

      // Floating 2049 dust / embers
      for (const e of embers) {
        e.phase += 0.025;
        const alpha = 0.2 + 0.35 * Math.abs(Math.sin(e.phase));
        ctx.fillStyle = e.isAmber
          ? `rgba(245, 158, 11, ${alpha.toFixed(2)})`
          : `rgba(192, 132, 252, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();

        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -10) {
          e.y = h + 10;
          e.x = Math.random() * w;
        }
        if (e.x < -10) e.x = w + 10;
        if (e.x > w + 10) e.x = -10;
      }

      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  // === Subtle 3D Tilt on Project Cards ===
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // === Clock (Brasília UTC-3) ===
  function updateClock() {
    const el = document.getElementById('clockBrt');
    if (!el) return;
    try {
      const now = new Date().toLocaleTimeString('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      el.textContent = now + ' BRT';
    } catch {
      el.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // === Waybar active window title ===
  const activeWinTitle = document.getElementById('activeWinTitle');
  document.querySelectorAll('.win[data-title]').forEach((win) => {
    win.addEventListener('mouseenter', () => {
      if (activeWinTitle) activeWinTitle.textContent = win.dataset.title;
    });
  });

  // === Workspace highlight ===
  document.querySelectorAll('.ws').forEach((ws) => {
    ws.addEventListener('click', () => {
      document.querySelectorAll('.ws').forEach((w) => w.classList.remove('active'));
      ws.classList.add('active');
    });
  });

  // === Theme switcher ===
  const themeBtn = document.getElementById('themeBtn');
  const themeLabel = document.getElementById('themeLabel');
  function cycleTheme() {
    themeIdx = (themeIdx + 1) % THEMES.length;
    const next = THEMES[themeIdx];
    document.documentElement.setAttribute('data-theme', next);
    themeLabel.textContent = next;
    return next;
  }
  themeBtn.addEventListener('click', () => {
    const next = cycleTheme();
    printLine(`colorscheme → ${next}`, 't-accent');
  });

  // === Bilingual PT/EN switcher ===
  const langBtn = document.getElementById('langBtn');
  const langLabel = document.getElementById('langLabel');
  const langOther = document.getElementById('langOther');
  const termInput = document.getElementById('termInput');

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    langLabel.textContent = lang.toUpperCase();
    langOther.textContent = lang === 'pt' ? 'EN' : 'PT';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (termInput) termInput.placeholder = dict.term_placeholder;
  }
  langBtn.addEventListener('click', () => applyLang(lang === 'pt' ? 'en' : 'pt'));

  // === Copy Email ===
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('ellyang.lopes@gmail.com');
      copyBtn.textContent = I18N[lang].copied_btn;
      setTimeout(() => {
        copyBtn.textContent = I18N[lang].copy_btn;
      }, 1800);
    } catch {
      window.location.href = 'mailto:ellyang.lopes@gmail.com';
    }
  });

  // === Interactive Zsh Terminal with Typing Animation ===
  const termOutput = document.getElementById('termOutput');
  const termForm = document.getElementById('termForm');

  function printLine(text, cls = 't-muted') {
    const div = document.createElement('div');
    div.className = `t-line ${cls}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
    return div;
  }

  function typeCommand(cmd, onDone) {
    const line = printLine('ellyan@arch ~/portfolio ❯ ', 't-cmd');
    let i = 0;
    const timer = setInterval(() => {
      line.textContent += cmd[i];
      i++;
      termOutput.scrollTop = termOutput.scrollHeight;
      if (i >= cmd.length) {
        clearInterval(timer);
        if (onDone) onDone();
      }
    }, 38);
  }

  function executeCommandBody(cmd) {
    const [base, ...args] = cmd.toLowerCase().split(/\s+/);
    const arg = args.join(' ');

    switch (base) {
      case 'help':
        printLine(
          lang === 'pt'
            ? [
                'Comandos disponíveis:',
                '  whoami      → resumo do perfil',
                '  projects    → lista os 4 projetos (use "open 1", "open 2", "open 3")',
                '  radar       → arquitetura do bot Freela Radar',
                '  skills      → stack principal (Web + IA + Back-end)',
                '  2049        → [SECRETO] iniciar Baseline Test holográfico 3D',
                '  theme       → alterna tema (2049-violet / obsidian-purple / las-vegas-2049)',
                '  lang        → alterna idioma PT / EN',
                '  contact     → e-mail, LinkedIn e GitHub',
                '  clear       → limpa o terminal',
              ].join('\n')
            : [
                'Available commands:',
                '  whoami      → profile summary',
                '  projects    → list all 4 projects (try "open 1", "open 2", "open 3")',
                '  radar       → inspect Freela Radar AI architecture',
                '  skills      → core stack (Web + AI + Backend)',
                '  2049        → [SECRET] launch 3D holographic Baseline Test',
                '  theme       → cycle 2049 colorschemes',
                '  lang        → toggle PT / EN',
                '  contact     → email, LinkedIn & GitHub',
                '  clear       → clear terminal',
              ].join('\n'),
          't-accent'
        );
        break;

      case 'whoami':
        printLine(
          lang === 'pt'
            ? 'Ellyan Gonzalez · Engenheiro de Software | Web (React) & IA Aplicada (LLMs, RAG, LiteLLM). Foco em entregas limpas de escopo fechado.'
            : 'Ellyan Gonzalez · Software Engineer | Web (React) & Applied AI (LLMs, RAG, LiteLLM). Focused on clean, fixed-scope deliveries.',
          't-green'
        );
        break;

      case 'ls':
      case 'projects':
        printLine(
          [
            'drwxr-xr-x  01  instituto-nogueira/   [Editorial Clinic Site]   → open 1',
            'drwxr-xr-x  02  bruno-rocha/          [Swiss Coaching & Plans]  → open 2',
            'drwxr-xr-x  03  verba-rag/            [AI Contract Review RAG]  → open 3',
            '-rwxr-xr-x  04  freela-radar.py       [Autonomous AI Bot Case]  → radar',
          ].join('\n'),
          't-green'
        );
        break;

      case 'open': {
        const map = {
          '1': './demos/01-clinica-odonto/index.html',
          clinica: './demos/01-clinica-odonto/index.html',
          '2': './demos/02-consultoria-fitness/index.html',
          treino: './demos/02-consultoria-fitness/index.html',
          '3': './demos/03-assistente-ia-rag/index.html',
          verba: './demos/03-assistente-ia-rag/index.html',
        };
        const target = map[arg];
        if (target) {
          printLine(`launching ${target} ...`, 't-accent');
          window.open(target, '_blank', 'noopener');
        } else {
          printLine('usage: open 1 | open 2 | open 3', 't-peach');
        }
        break;
      }

      case 'radar':
        printLine(
          [
            '=== FREELA RADAR // ARCHITECTURE ===',
            '  Sources : Freelancer.com Official REST API + Gmail IMAP',
            '  AI Core : 2-Stage Triage & Scoring (Gemini + Groq fallback)',
            '  UX      : Telegram Bot (/resumo, /negociar, 1-tap proposals)',
            '  Deploy  : GitHub Actions Cron + Vercel FastAPI (R$ 0/mês)',
            '  Tests   : 16/16 automated pytest checks passing',
          ].join('\n'),
          't-green'
        );
        break;

      case '2049':
      case 'joi':
      case 'baseline':
        printLine('>> launching LAPD NEXUS-9 3D hologram baseline...', 't-accent');
        openBaselineOverlay();
        break;

      case 'btd':
      case 'killerqueen':
      case 'jojo':
        printLine('ゴゴゴ KILLER QUEEN · DAISAN NO BAKUDAN: BITES THE DUST!', 't-accent');
        triggerBitesTheDust();
        break;

      case 'sudo':
      case 'rm':
        if (cmd.toLowerCase().includes('rm -rf')) {
          triggerKernelPanic();
        } else {
          printLine('ellyan is already in wheel. Try "sudo rm -rf /" if you dare.', 't-peach');
        }
        break;

      case 'skills':
        printLine(
          [
            '[web]     React, TypeScript, JavaScript, HTML5, CSS3',
            '[ai]      LLMs, RAG Pipelines, Agents, LiteLLM Gateway',
            '[backend] Python, FastAPI, Java, Spring Boot 3, SQL',
            '[ops]     Arch Linux, Hyprland, GitHub Actions, Vercel',
          ].join('\n'),
          't-accent'
        );
        break;

      case 'theme': {
        const next = cycleTheme();
        printLine(`hyprland colorscheme → ${next}`, 't-peach');
        break;
      }

      case 'lang':
        applyLang(lang === 'pt' ? 'en' : 'pt');
        printLine(`locale → ${lang.toUpperCase()}`, 't-accent');
        break;

      case 'cv':
      case 'resume':
        printLine('opening English ATS resume (./resume.html)...', 't-accent');
        window.open('./resume.html', '_blank', 'noopener');
        break;

      case 'contact':
        printLine(
          [
            'email    : ellyang.lopes@gmail.com',
            'linkedin : https://www.linkedin.com/in/ellyanlopes',
            'github   : https://github.com/EllyanL',
          ].join('\n'),
          't-green'
        );
        break;

      case 'uname':
        printLine('Linux arch 6.12-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 Hyprland', 't-muted');
        break;

      case 'neofetch':
      case 'fastfetch':
        printLine('ellyan@arch [NEXUS-9] | Arch Linux + Hyprland | React · Python · LLMs/RAG', 't-accent');
        break;

      case 'clear':
        termOutput.innerHTML = '';
        break;

      default:
        printLine(`zsh: command not found: ${base} (type 'help')`, 't-red');
    }
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    history.unshift(cmd);
    historyPtr = -1;
    printLine(`ellyan@arch ~/portfolio ❯ ${cmd}`, 't-cmd');
    executeCommandBody(cmd);
  }

  // Animated boot sequence on load
  printLine(':: boot arch::2049 on tty1 (Hyprland Wayland)', 't-muted');
  setTimeout(() => {
    typeCommand('whoami', () => {
      executeCommandBody('whoami');
      setTimeout(() => {
        typeCommand('projects', () => {
          executeCommandBody('projects');
        });
      }, 280);
    });
  }, 320);

  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = '';
  });

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      historyPtr = Math.min(historyPtr + 1, history.length - 1);
      termInput.value = history[historyPtr];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyPtr = Math.max(historyPtr - 1, -1);
      termInput.value = historyPtr >= 0 ? history[historyPtr] : '';
    }
  });

  document.querySelectorAll('.quick-cmds button').forEach((btn) => {
    btn.addEventListener('click', () => {
      runCommand(btn.dataset.cmd);
      termInput.focus();
    });
  });

  const inspectRadarBtn = document.getElementById('inspectRadarBtn');
  if (inspectRadarBtn) {
    inspectRadarBtn.addEventListener('click', () => {
      runCommand('radar');
      document.getElementById('ws-home').scrollIntoView({ behavior: 'smooth' });
      termInput.focus();
    });
  }

  // =========================================================================
  // EASTER EGG #1: Blade Runner 2049 3D Rotating ASCII Hologram + Synth Drone
  // Trigger: type "2049" / "baseline" / "joi" OR click arch::2049 logo 3x
  // =========================================================================
  const eeOverlay = document.getElementById('eeOverlay');
  const eeDonut = document.getElementById('eeDonut');
  const eeForm = document.getElementById('eeForm');
  const eeInput = document.getElementById('eeInput');
  const eeResult = document.getElementById('eeResult');
  const eeCloseBtn = document.getElementById('eeCloseBtn');
  const eeMuteBtn = document.getElementById('eeMuteBtn');

  let donutTimer = null;
  let donutA = 0;
  let donutB = 0;
  let baselineStart = 0;
  let audioCtx = null;
  let masterGain = null;
  let audioMuted = false;

  function startBladeRunnerSynth() {
    if (audioMuted) return;
    try {
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      audioCtx = new AudioContextCls();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.11, audioCtx.currentTime + 1.8);

      // Lowpass filter for warm Hans Zimmer / Vangelis CS-80 brass pad
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(640, audioCtx.currentTime + 3.5);
      filter.Q.value = 3.2;

      filter.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      // Iconic deep D-minor / suspended 2049 drone chord (D1, A1, D2, F2)
      [36.71, 55.0, 73.42, 87.31].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1.5) * 6;
        osc.connect(filter);
        osc.start();
      });
    } catch {
      // Audio autoplay blocked or unsupported; silently continue visual mode
    }
  }

  function stopBladeRunnerSynth() {
    if (audioCtx) {
      try {
        if (masterGain) {
          masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
        }
        const ctxRef = audioCtx;
        setTimeout(() => ctxRef.close().catch(() => {}), 400);
      } catch {}
      audioCtx = null;
      masterGain = null;
    }
  }

  // Real-time 3D Torus Projection in ASCII characters
  function renderAsciiTorusFrame() {
    const W = 54;
    const H = 22;
    const b = new Array(W * H).fill(' ');
    const z = new Array(W * H).fill(0);
    const chars = '.,-~:;=!*#$@';

    const sinA = Math.sin(donutA);
    const cosA = Math.cos(donutA);
    const sinB = Math.sin(donutB);
    const cosB = Math.cos(donutB);

    for (let j = 0; j < 6.28; j += 0.08) {
      const cosJ = Math.cos(j);
      const sinJ = Math.sin(j);
      for (let i = 0; i < 6.28; i += 0.03) {
        const sinI = Math.sin(i);
        const cosI = Math.cos(i);
        const h = cosJ + 2;
        const D = 1 / (sinI * h * sinA + sinJ * cosA + 5);
        const t = sinI * h * cosA - sinJ * sinA;
        const x = Math.floor(W / 2 + 24 * D * (cosI * h * cosB - t * sinB));
        const y = Math.floor(H / 2 + 11 * D * (cosI * h * sinB + t * cosB));
        const o = x + W * y;
        const N = Math.floor(
          8 * ((sinJ * sinA - sinI * cosJ * cosA) * cosB - sinI * cosJ * sinA - sinJ * cosA - cosI * cosJ * sinB)
        );
        if (y >= 0 && y < H && x >= 0 && x < W && D > z[o]) {
          z[o] = D;
          b[o] = chars[Math.max(0, Math.min(chars.length - 1, N))];
        }
      }
    }

    let out = '';
    for (let k = 0; k < W * H; k++) {
      out += k % W === W - 1 ? '\n' : b[k];
    }
    eeDonut.textContent = out;
    donutA += 0.055;
    donutB += 0.03;
  }

  function openBaselineOverlay() {
    eeOverlay.classList.add('open');
    eeOverlay.setAttribute('aria-hidden', 'false');
    eeResult.textContent = '';
    eeInput.value = '';
    baselineStart = performance.now();
    renderAsciiTorusFrame();
    clearInterval(donutTimer);
    donutTimer = setInterval(renderAsciiTorusFrame, 42);
    startBladeRunnerSynth();
    setTimeout(() => eeInput.focus(), 120);
  }

  function closeBaselineOverlay() {
    eeOverlay.classList.remove('open');
    eeOverlay.setAttribute('aria-hidden', 'true');
    clearInterval(donutTimer);
    donutTimer = null;
    stopBladeRunnerSynth();
  }

  eeCloseBtn.addEventListener('click', closeBaselineOverlay);
  eeOverlay.addEventListener('click', (e) => {
    if (e.target === eeOverlay) closeBaselineOverlay();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && eeOverlay.classList.contains('open')) closeBaselineOverlay();
  });
  eeMuteBtn.addEventListener('click', () => {
    audioMuted = !audioMuted;
    eeMuteBtn.textContent = audioMuted ? 'AUDIO: OFF' : 'AUDIO: ON';
    if (audioMuted) stopBladeRunnerSynth();
    else startBladeRunnerSynth();
  });

  eeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (eeInput.value || 'interlinked').trim().toLowerCase();
    const ms = Math.max(120, Math.round(performance.now() - baselineStart));
    if (val === 'interlinked' || val === 'cells interlinked' || val === '') {
      overdrive = true;
      document.body.classList.add('overdrive');
      const archSpan = document.querySelector('.arch-pill span');
      if (archSpan) archSpan.textContent = 'arch::2049 [BASELINE OK]';
      eeResult.textContent = `>> CONSTANT K VERIFIED (${ms}ms) · DEVIATION 0.00% · OVERDRIVE RAIN UNLOCKED.`;
      printLine(`>> BASELINE PASSED (${ms}ms) · 2049 Overdrive ativo!`, 't-green');
      setTimeout(closeBaselineOverlay, 1750);
    } else {
      eeResult.textContent = '>> OFF BASELINE. Digite "interlinked" ou clique no botão ao lado.';
    }
  });

  // Secret triple-click on Waybar arch::2049 pill
  const archPill = document.querySelector('.arch-pill');
  let archClicks = 0;
  let archClickReset = null;
  if (archPill) {
    archPill.addEventListener('click', (e) => {
      archClicks++;
      clearTimeout(archClickReset);
      archClickReset = setTimeout(() => { archClicks = 0; }, 700);
      if (archClicks >= 3) {
        e.preventDefault();
        archClicks = 0;
        openBaselineOverlay();
      }
    });
  }

  // =========================================================================
  // EASTER EGG #2: sudo rm -rf / (Fake Kernel Panic + Btrfs Snapshot Restore)
  // =========================================================================
  const btrfsToast = document.getElementById('btrfsToast');
  function triggerKernelPanic() {
    printLine('[sudo] password for ellyan: ********', 't-muted');
    printLine('rm: removing /usr/bin/hyprland ...', 't-red');
    printLine('rm: removing /etc/pacman.conf ...', 't-red');
    document.body.classList.add('kernel-panic');
    setTimeout(() => {
      document.body.classList.remove('kernel-panic');
      printLine('[BTRFS] Nice try. Snapshot @root-2049 restaurado em 0.04s. 😉', 't-green');
      if (btrfsToast) {
        btrfsToast.textContent = '⚡ [BTRFS] Boa tentativa — snapshot do Arch + Hyprland restaurado!';
        btrfsToast.classList.add('show');
        setTimeout(() => btrfsToast.classList.remove('show'), 3600);
      }
    }, 1250);
  }

  // =========================================================================
  // EASTER EGG #3: Killer Queen — Bites The Dust (Black Hole Suction + Rewind)
  // Trigger: click tiny Killer Queen in bottom-right OR type "btd" / "killerqueen"
  // =========================================================================
  const kqBtn = document.getElementById('kqBtn');
  const btdVoid = document.getElementById('btdVoid');
  const btdAscii = document.getElementById('btdAscii');
  const btdClock = document.getElementById('btdClock');
  let btdRunning = false;
  let vortexTimer = null;

  // Real-time swirling ASCII Black Hole Singularity (gravitational lensing + inward spiral)
  function startAsciiSingularity() {
    if (!btdAscii) return;
    let phase = 0;
    const cols = 86;
    const rows = 36;
    const ramp = ' .:-=+*#%@';

    function drawFrame() {
      let out = '';
      for (let y = 0; y < rows; y++) {
        const ny = (y - rows / 2) / (rows / 2) * 1.18;
        for (let x = 0; x < cols; x++) {
          const nx = (x - cols / 2) / (cols / 2) * 1.85;
          const r = Math.hypot(nx, ny);
          const angle = Math.atan2(ny, nx);

          // Pitch-black Event Horizon center
          if (r < 0.26) {
            out += ' ';
            continue;
          }
          // Glowing Photon Ring right around event horizon
          if (r < 0.34) {
            const ringPulse = Math.sin(angle * 4 - phase * 2.4);
            out += ringPulse > 0.2 ? '@' : '#';
            continue;
          }
          // Logarithmic accretion spiral pulling inward
          const swirl = angle * 3 + 5.2 / (r + 0.15) - phase * 2.1;
          const arms = (Math.sin(swirl) + 1) * 0.5;
          const falloff = Math.max(0, 1 - (r - 0.34) / 1.35);
          const warpNoise = (Math.cos(r * 14 + phase * 3.2) + 1) * 0.22;
          const intensity = Math.min(1, Math.max(0, (arms * 0.78 + warpNoise) * falloff));

          const idx = Math.floor(intensity * (ramp.length - 1));
          out += ramp[idx];
        }
        out += '\n';
      }
      btdAscii.textContent = out;
      phase += 0.22;
    }

    drawFrame();
    clearInterval(vortexTimer);
    vortexTimer = setInterval(drawFrame, 38);
  }

  function stopAsciiSingularity() {
    clearInterval(vortexTimer);
    vortexTimer = null;
  }

  function playBitesTheDustSfx() {
    try {
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      const ctx = new AudioContextCls();
      const now = ctx.currentTime;

      // 1. Sharp thumb *CLICK*
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(1600, now);
      clickOsc.frequency.exponentialRampToValueAtTime(120, now + 0.06);
      clickGain.gain.setValueAtTime(0.18, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      clickOsc.connect(clickGain).connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.08);

      // 2. Black hole gravitational suction sweep (descending sub-bass)
      const gravOsc = ctx.createOscillator();
      const gravGain = ctx.createGain();
      gravOsc.type = 'sawtooth';
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.setValueAtTime(520, now + 0.12);
      lpf.frequency.exponentialRampToValueAtTime(75, now + 1.7);
      gravOsc.frequency.setValueAtTime(140, now + 0.12);
      gravOsc.frequency.exponentialRampToValueAtTime(28, now + 1.7);
      gravGain.gain.setValueAtTime(0.001, now + 0.12);
      gravGain.gain.exponentialRampToValueAtTime(0.16, now + 0.55);
      gravGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);
      gravOsc.connect(lpf).connect(gravGain).connect(ctx.destination);
      gravOsc.start(now + 0.12);
      gravOsc.stop(now + 1.95);

      // 3. Time rewind upward whoosh
      const revOsc = ctx.createOscillator();
      const revGain = ctx.createGain();
      revOsc.type = 'triangle';
      revOsc.frequency.setValueAtTime(120, now + 2.0);
      revOsc.frequency.exponentialRampToValueAtTime(880, now + 2.95);
      revGain.gain.setValueAtTime(0.001, now + 2.0);
      revGain.gain.exponentialRampToValueAtTime(0.12, now + 2.55);
      revGain.gain.exponentialRampToValueAtTime(0.001, now + 3.05);
      revOsc.connect(revGain).connect(ctx.destination);
      revOsc.start(now + 2.0);
      revOsc.stop(now + 3.1);

      setTimeout(() => ctx.close().catch(() => {}), 3500);
    } catch {}
  }

  function triggerBitesTheDust() {
    if (btdRunning || !btdVoid) return;
    btdRunning = true;
    playBitesTheDustSfx();

    const targets = Array.from(document.querySelectorAll('.waybar, .sec-banner, .win'));
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    // Phase 1: Open ASCII Black Hole Singularity in center
    startAsciiSingularity();
    btdVoid.classList.add('active');
    btdVoid.setAttribute('aria-hidden', 'false');

    // Phase 2: Spaghettify, warp, and suck every window into the ASCII singularity
    requestAnimationFrame(() => {
      targets.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const dx = cx - (rect.left + rect.width / 2);
        const dy = cy - (rect.top + rect.height / 2);
        const angleDeg = Math.atan2(dy, dx) * (180 / Math.PI);
        const spin = (idx % 2 === 0 ? 1 : -1) * (460 + idx * 55);
        const skewX = (idx % 2 === 0 ? 1 : -1) * 34;
        const skewY = (idx % 2 === 0 ? -1 : 1) * 22;
        el.classList.remove('restored-target');
        el.classList.add('sucked-target');
        el.style.transform = `translate(${dx}px, ${dy}px) rotate(${angleDeg + spin}deg) skew(${skewX}deg, ${skewY}deg) scale(0.01, 0.22)`;
        el.style.opacity = '0';
        el.style.filter = 'blur(8px) contrast(2) hue-rotate(65deg)';
      });
    });

    // Phase 3: Show Bites The Dust caption + rapid rewinding clock
    let clockInterval = null;
    setTimeout(() => {
      btdVoid.classList.add('show-text');
      let fakeMins = 60;
      clockInterval = setInterval(() => {
        fakeMins = Math.max(0, fakeMins - 4);
        const mm = String(fakeMins).padStart(2, '0');
        if (btdClock) btdClock.textContent = `⏪ REWINDING TIMELINE ... -00:${mm}`;
      }, 65);
    }, 950);

    // Phase 4: Collapse black hole & restore all tiles back into place
    setTimeout(() => {
      clearInterval(clockInterval);
      btdVoid.classList.remove('show-text');
      btdVoid.classList.add('collapse');

      targets.forEach((el) => {
        el.classList.remove('sucked-target');
        el.classList.add('restored-target');
        el.style.transform = '';
        el.style.opacity = '';
        el.style.filter = '';
      });
    }, 2550);

    setTimeout(() => {
      stopAsciiSingularity();
      btdVoid.classList.remove('active', 'collapse');
      btdVoid.setAttribute('aria-hidden', 'true');
      targets.forEach((el) => el.classList.remove('restored-target'));
      printLine('[STAND] 「Killer Queen já tocou neste portfólio.」 — timeline restaurada.', 't-accent');
      if (btrfsToast) {
        btrfsToast.textContent = 'ゴゴゴ BITES THE DUST — timeline restaurada!';
        btrfsToast.classList.add('show');
        setTimeout(() => btrfsToast.classList.remove('show'), 3200);
      }
      btdRunning = false;
    }, 3450);
  }

  if (kqBtn) {
    kqBtn.addEventListener('click', triggerBitesTheDust);
  }
})();
