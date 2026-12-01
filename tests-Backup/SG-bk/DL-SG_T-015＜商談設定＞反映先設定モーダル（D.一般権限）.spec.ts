//custom-test.tsを使用
import { test, expect } from './custom-test';
//import { test, expect } from '@playwright/test';
//SG値プレイス版　回帰テスト＞商談設定

test('SGリプレイス版＞商談設定＞反映先設定モーダル（D.一般権限）', async ({ page }) => {
// ▼ この行を追加（テストの制限時間を120秒に変更）
  test.setTimeout(120000);

  await page.goto('https://dev-dataline-proto.com/D101/login');
  //await page.checkConsole();
   //5秒まつ
  await page.waitForTimeout(3000);

  //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110005');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店舗B3＞店長権限アカウントでログインしました！');
 /*
 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
const now = new Date();
const currentYear = String(now.getFullYear()); // 例: "2026"
const currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-015');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();
*/

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//C1.＞商談設定画面＞ 反映先に会社名「テストチーム会社（自動テスト）」が非表示である確認
await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定モーダルが表示されないこと'
await expect(page.getByText('商談設定 反映先設定')).not.toBeVisible({ timeout: 30000 });

 await page.waitForTimeout(3000);
 await expect(page.locator('span').filter({ hasText: 'テストチーム自動テスト店舗B2' })).toBeVisible();
 console.log('・D3.＞商談設定画面＞ 反映先に店舗名「店舗B2」表示を確認');

});