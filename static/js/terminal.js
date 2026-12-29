(() => {
  const command = document.getElementById('typed-command');
  const output = document.getElementById('terminal-output');
  if (!command || !output || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (command) command.textContent = 'whoami';
    if (output) output.textContent = 'Cybersecurity Engineer | Penetration Tester';
    return;
  }
  const lines = [
    {cmd:'whoami',out:'Cybersecurity Engineer | Penetration Tester'},
    {cmd:'cat focus.txt',out:'Web · Network · Active Directory · Red Team'},
    {cmd:'ls ./research',out:'[+] Security assessments\n[+] Vulnerability research\n[+] Technical write-ups'},
    {cmd:'echo $STATUS',out:'<span class="ok">Available for selected projects</span>'}
  ];
  let index = 0;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  async function run() {
    while (true) {
      const item = lines[index % lines.length];
      command.textContent = '';
      output.textContent = '';
      for (const char of item.cmd) { command.textContent += char; await wait(65); }
      await wait(380);
      output.innerHTML = item.out;
      await wait(2100);
      index++;
    }
  }
  run();
})();