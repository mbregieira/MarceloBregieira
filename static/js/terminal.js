(() => {
  const command = document.getElementById('typed-command');
  const output = document.getElementById('terminal-output');
  if (!command || !output) return;

  const sessions = [
    {
      cmd: 'whoami',
      lines: [
        '<span class="term-highlight">Marcelo Bregieira</span>',
        'Offensive Security | Red Team | Penetration Testing',
        '<span class="term-muted">Cybersecurity professional · Digital Forensics</span>'
      ]
    },
    {
      cmd: 'cat focus.txt',
      lines: [
        'Red Team Operations & Adversary Emulation',
        'Internal & External Penetration Testing',
        'Active Directory & Windows Security',
        'Exploit Development · Evasion Techniques',
        'C2 Frameworks · Web Application & API Security'
      ]
    },
    {
      cmd: 'ls -la ./research',
      lines: [
        'drwxr-xr-x  MagicGuess/',
        'drwxr-xr-x  Windows-Internals/',
        'drwxr-xr-x  Offensive-Security-Research/'
      ]
    },
    {
      cmd: 'echo $STATUS',
      lines: ['<span class="term-success">Available for selected projects</span>']
    }
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(resolve => window.setTimeout(resolve, ms));

  function renderStatic() {
    command.textContent = 'echo $STATUS';
    output.innerHTML = '<span class="term-success">Available for selected projects</span>';
  }

  if (reducedMotion) {
    renderStatic();
    return;
  }

  let index = 0;
  let stopped = false;

  async function typeCommand(value) {
    command.textContent = '';
    for (const char of value) {
      if (stopped) return;
      command.textContent += char;
      await wait(38);
    }
  }

  async function run() {
    while (!stopped) {
      const session = sessions[index % sessions.length];
      output.innerHTML = '';
      await typeCommand(session.cmd);
      await wait(280);

      output.innerHTML = session.lines
        .map(line => '<span class="term-row">' + line + '</span>')
        .join('');
      await wait(session.cmd === 'echo $STATUS' ? 2300 : 2800);
      index += 1;
    }
  }

  run();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopped = true;
    }
  }, { once: true });
})();
