(() => {
  const command = document.getElementById('typed-command');
  const output = document.getElementById('terminal-output');
  if (!command || !output) return;

  const sessions = [
    { cmd: 'whoami', lines: ['<span class="term-highlight">marcelo</span>'] },
    { cmd: 'cat focus.txt', lines: [
      'Red Team Operations & Adversary Emulation',
      'Internal & External Penetration Testing',
      'Active Directory & Windows Security',
      'Exploit Development · Evasion Techniques'
    ]},
    { cmd: 'ls -la ./research', lines: [
      'total 12',
      'drwxr-xr-x  2 marcelo marcelo 4096 MagicGuess/',
      'drwxr-xr-x  2 marcelo marcelo 4096 Windows-Internals/',
      'drwxr-xr-x  2 marcelo marcelo 4096 Offensive-Security-Research/'
    ]},
    { cmd: 'echo $STATUS', lines: ['<span class="term-success">Available for selected projects</span>'] }
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(resolve => window.setTimeout(resolve, ms));
  let stopped = false;
  let index = 0;

  function show(session) {
    command.textContent = session.cmd;
    output.innerHTML = session.lines.map(line => '<span class="term-row">' + line + '</span>').join('');
  }

  if (reducedMotion) {
    show(sessions[3]);
    return;
  }

  async function type(value) {
    command.textContent = '';
    for (const char of value) {
      if (stopped) return;
      command.textContent += char;
      await wait(52);
    }
  }

  async function run() {
    while (!stopped) {
      const session = sessions[index % sessions.length];
      output.innerHTML = '';
      await type(session.cmd);
      if (stopped) break;
      await wait(420);
      output.innerHTML = session.lines.map(line => '<span class="term-row">' + line + '</span>').join('');
      await wait(3200);
      index++;
    }
  }

  run();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopped = true;
  }, { once: true });
})();
