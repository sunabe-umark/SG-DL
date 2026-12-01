import { defineConfig, devices } from '@playwright/test';
import path from 'path';

// ★ プロジェクト（DLP または SG）を強力に自動判別する関数
function resolveActiveProject(): 'DLP' | 'SG' | null {
  const args = process.argv.join(' ');

  // 1. --project 引数から判定 (--project=DLP, --project DLP)
  const projectMatch = args.match(/--project[=\s]([^\s]+)/);
  if (projectMatch) {
    const p = projectMatch[1].toUpperCase();
    if (p.includes('DLP')) return 'DLP';
    if (p.includes('SG')) return 'SG';
  }

  // 2. 実行対象のテストファイルパスから判定（VS Codeでの個別実行時など）
  if (args.includes('tests/DLP') || args.includes('tests\\DLP')) return 'DLP';
  if (args.includes('tests/SG') || args.includes('tests\\SG')) return 'SG';

  // 3. 環境変数からの判定
  if (process.env.TEST_PROJECT) {
    const envP = process.env.TEST_PROJECT.toUpperCase();
    if (envP.includes('DLP')) return 'DLP';
    if (envP.includes('SG')) return 'SG';
  }

  return null;
}

const activeProject = resolveActiveProject();

// タイムスタンプ生成
const now = new Date();
const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;

// ★ ここで保存先を決定：
// DLP実行時 → test-reports/DLP/latest/html-report
// SG実行時  → test-reports/SG/latest/html-report
// 判別不能時 → test-reports/latest/html-report
const htmlReportDir = activeProject
  ? path.join(process.cwd(), 'test-reports', activeProject, 'latest', 'html-report')
  : path.join(process.cwd(), 'test-reports', 'latest', 'html-report');

// 環境変数をセット（my-md-reporter.ts と同期）
process.env.TEST_TIMESTAMP = timestamp;
process.env.ACTIVE_PROJECT = activeProject || '';

export default defineConfig({
  fullyParallel: true,
  timeout: 200 * 1000,

  use: {
    viewport: { width: 1280, height: 800 },
    offline: false,
    screenshot: 'on',
    trace: 'on-first-retry',
  },

  reporter: [
    ['list'],
    ['html', { 
      // ★ DLP/SG ごとの latest/html-report に保存
      outputFolder: htmlReportDir,
      open: 'never' 
    }],
    ['./my-md-reporter.ts']
  ],

  /* test-results の保存先もプロジェクト別に分割 */
  projects: [
    {
      name: 'DLP',
      testDir: './tests/DLP',
      outputDir: path.join('test-results', 'DLP'),
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'SG',
      testDir: './tests/SG',
      outputDir: path.join('test-results', 'SG'),
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});



