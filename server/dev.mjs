// `npm start`: chạy server lưu tiến độ + `ng serve` (proxy /api -> server tiến độ).
import { spawn } from 'node:child_process';
import { startProgressServer } from './progress-server.mjs';

const progress = startProgressServer();
const ng = spawn('npx', ['ng', 'serve', ...process.argv.slice(2)], { stdio: 'inherit', shell: true });

const stop = () => {
  progress.close();
  ng.kill();
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
ng.on('exit', (code) => {
  progress.close();
  process.exit(code ?? 0);
});
