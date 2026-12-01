import { Reporter, FullConfig, Suite, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

// プロジェクトごとの状態管理用インターフェース
interface ProjectReportContext {
  markdownLines: string[];
  reportDir: string;
  stats: { total: 0; passed: 0; failed: 0; skipped: 0 };
}

class MyMarkdownReporter implements Reporter {
  // プロジェクト名 ('DLP', 'SG' など) ごとに状態を保持するマップ
  private projectContexts: Map<string, ProjectReportContext> = new Map();

  // プロジェクトごとのコンテキストを取得（なければ初期化）
  private getContext(projectName: string): ProjectReportContext {
    if (!this.projectContexts.has(projectName)) {
      // test-reports/<projectName>/latest フォルダを作業場所とする
      const reportDir = path.join(process.cwd(), 'test-reports', projectName, 'latest');
      if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true });
      }

      const initialLines = [
        `# 🎭 Playwright テスト手順レポート (${projectName})`,
        `実行日時: ${new Date().toLocaleString('ja-JP')}\n`,
        `---`
      ];

      this.projectContexts.set(projectName, {
        markdownLines: initialLines,
        reportDir,
        stats: { total: 0, passed: 0, failed: 0, skipped: 0 }
      });
    }
    return this.projectContexts.get(projectName)!;
  }

  onBegin(config: FullConfig, suite: Suite) {
    // 開始時は各プロジェクト実行時に動的に初期化するため準備のみ
  }

  async onTestEnd(test: TestCase, result: TestResult) {
    // 実行されたテストのプロジェクト名（'DLP' または 'SG'）を取得
    const projectName = test.parent.project()?.name || 'COMMON';
    const ctx = this.getContext(projectName);

    ctx.stats.total++;
    let icon = '❓';
    if (result.status === 'passed') { icon = '✅'; ctx.stats.passed++; }
    else if (result.status === 'failed' || result.status === 'timedOut') { icon = '❌'; ctx.stats.failed++; }
    else if (result.status === 'skipped') { icon = '⏭️'; ctx.stats.skipped++; }

    ctx.markdownLines.push(`### ${icon} ${test.title} (${result.duration}ms)`);

    if (result.errors.length > 0) {
      ctx.markdownLines.push(`\n**⚠️ エラー内容:**`);
      result.errors.forEach(err => {
        const cleanMessage = (err.message || '').replace(/\u001b\[.*?m/g, '');
        ctx.markdownLines.push(`> ${cleanMessage.split('\n')[0]}`);
      });
    }

    if (result.attachments) {
      const images = result.attachments.filter(a => a.contentType.startsWith('image'));
      images.sort((a, b) => {
        const numA = parseInt(a.name.split('-')[0] || '0');
        const numB = parseInt(b.name.split('-')[0] || '0');
        return numA - numB;
      });

      for (const img of images) {
        let buffer: Buffer | null = null;
        if (img.body) buffer = img.body;
        else if (img.path && fs.existsSync(img.path)) buffer = fs.readFileSync(img.path);

        if (buffer) {
          const base64 = buffer.toString('base64');
          const src = `data:${img.contentType};base64,${base64}`;
          
          let displayName = img.name;
          if (img.name.includes('__')) {
            const parts = img.name.split('__');
            displayName = `${parseInt(parts[0].split('-')[0])}. (${parts[1]})`; 
          }

          ctx.markdownLines.push(`\n**${displayName}**`); 
          ctx.markdownLines.push(`<div align="center">`);
          ctx.markdownLines.push(`<img src="${src}" width="600" alt="${displayName}" style="border:1px solid #ddd; margin-bottom: 20px;">`);
          ctx.markdownLines.push(`</div>`);
        }
      }
      if (images.length === 0) ctx.markdownLines.push(`\n(スクリーンショットはありません)`);
    }

    ctx.markdownLines.push(`\n---`);

    // 途中で停止しても latest には残るようにプロジェクトごとの latest に都度保存
    fs.writeFileSync(path.join(ctx.reportDir, 'report.md'), ctx.markdownLines.join('\n'));
  }

  onEnd(result: FullResult) {
    const now = new Date();
    const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;

    // 実行されたプロジェクト（DLP / SG 等）ごとに個別に最終処理を実行
    for (const [projectName, ctx] of this.projectContexts.entries()) {
      try {
        // 1. 各プロジェクトの latest フォルダにサマリー付き最終レポートを保存
        ctx.markdownLines.unshift(`## 📊 サマリー (計${ctx.stats.total}件: ✅${ctx.stats.passed} ❌${ctx.stats.failed})`);
        const reportPath = path.join(ctx.reportDir, 'report.md');
        fs.writeFileSync(reportPath, ctx.markdownLines.join('\n'));

        // 2. プロジェクト別の履歴フォルダを作成して latest を丸ごとコピー
        const projectBaseDir = path.dirname(ctx.reportDir); // 'test-reports/<projectName>' フォルダ
        const archiveDir = path.join(projectBaseDir, `run-${timestamp}`);

        fs.cpSync(ctx.reportDir, archiveDir, { recursive: true });

        // 3. 自動削除ロジック（プロジェクトフォルダ単位で古い run- を20件まで保持）
        const maxHistory = 20;
        const folders = fs.readdirSync(projectBaseDir)
          .filter(name => name.startsWith('run-'))
          .map(name => ({
            name,
            path: path.join(projectBaseDir, name),
            ctime: fs.statSync(path.join(projectBaseDir, name)).ctime.getTime()
          }))
          .sort((a, b) => b.ctime - a.ctime);

        if (folders.length > maxHistory) {
          const toDelete = folders.slice(maxHistory);
          toDelete.forEach(folder => {
            fs.rmSync(folder.path, { recursive: true, force: true });
            console.log(`🗑️ [${projectName}] 古いレポートを削除しました: ${folder.name}`);
          });
        }

        console.log(`\n✅ [${projectName}] レポート作成完了:`);
        console.log(`  📂 最新版: ${ctx.reportDir}`);
        console.log(`  📂 履歴保存: ${archiveDir}`);

      } catch (e) {
        console.error(`⚠️ [${projectName}] 履歴フォルダへのコピーまたは整理に失敗しました:`, e);
      }
    }
  }
}

export default MyMarkdownReporter;
