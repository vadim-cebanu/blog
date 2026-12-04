import { useEffect, useRef } from 'react';
import './MatrixRain.css';

// comenzile care cad; adaugă-le pe ale tale în listă
const COMMANDS = [
  'ls -la',
  'cd /var/www',
  'pwd',
  'cat /etc/passwd',
  'grep -rn TODO .',
  'find . -name "*.log"',
  'tail -f access.log',
  'chmod 600 id_ed25519',
  'chown -R www-data:',
  'sudo apt update',
  'systemctl restart nginx',
  'journalctl -xe',
  'df -h',
  'du -sh *',
  'ps aux',
  'kill -9 1337',
  'htop',
  'crontab -e',
  'tar -czvf backup.tgz .',
  'ssh root@server',
  'ssh-keygen -t ed25519',
  'ssh-copy-id deploy@vps',
  'scp dist.zip vps:~',
  'rsync -avz ./ vps:/srv',
  'curl -I https://',
  'dig vadimcebanu.dev',
  'ss -tulpn',
  'ping -c 4 1.1.1.1',
  'nmap -sV -p- target',
  'ufw enable',
  'ufw allow 22/tcp',
  'fail2ban-client status',
  'certbot --nginx',
  'openssl rand -hex 32',
  'nikto -h localhost',
  'sqlmap -u "?id=1"',
  'gobuster dir -u /',
  'hydra -l admin',
  'trivy image app',
  'gitleaks detect',
  'docker ps -a',
  'docker build -t app .',
  'docker compose up -d',
  'docker logs -f web',
  'docker system prune',
  'kubectl get pods',
  'kubectl apply -f k8s/',
  'helm upgrade --install',
  'git status',
  'git add .',
  'git commit -m "fix"',
  'git push origin main',
  'git rebase main',
  'git log --oneline',
  'npm run build',
  'ng serve',
  'pip install -r requirements.txt',
  'python manage.py migrate',
  'pytest -q',
  'psql -U postgres',
  'nginx -t',
];
const TEXT = COMMANDS.join('   ') + '   ';

export default function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let drops: number[] = [];
    let w = 0;
    let h = 0;
    let last = 0;
    let frame = 0;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      drops = Array.from({ length: Math.ceil(w / 16) }, () => Math.random() * -50);
    };

    const step = (time: number) => {
      frame = requestAnimationFrame(step);
      if (time - last < 55) return;
      last = time;
      if (canvas.offsetWidth !== w || canvas.offsetHeight !== h) resize();
      ctx.fillStyle = 'rgba(10,10,15,0.12)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#00FF41';
      ctx.font = '14px JetBrains Mono, monospace';
      drops.forEach((y, i) => {
        // literele vin în ordine, ca să se citească de sus în jos; fiecare coloană pornește din alt loc
        const n = (((Math.floor(y) + i * 97) % TEXT.length) + TEXT.length) % TEXT.length;
        ctx.fillText(TEXT[n], i * 16, y * 16);
        drops[i] = y * 16 > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    };

    resize();
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}
