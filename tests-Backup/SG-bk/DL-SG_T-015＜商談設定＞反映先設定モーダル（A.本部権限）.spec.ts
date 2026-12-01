//custom-test.tsを使用
import { test, expect } from './custom-test';
//import { test, expect } from '@playwright/test';
//SGプレイス版　回帰テスト＞商談設定

test('SGリプレイス版＞商談設定＞反映先設定モーダル（A.本部権限）', async ({ page }) => {
// ▼ この行を追加（テストの制限時間を120秒に変更）
  test.setTimeout(120000);

  /*
//import { test, expect } from  '../custom-test';
// 修正後:
import { test, expect } from './custom-test';
test('ログイン@console', async ({ page }, testInfo) => {
*/

  await page.goto('https://dev-dataline-proto.com/D101/login');
  //await page.checkConsole();
   //5秒まつ
  await page.waitForTimeout(3000);

  //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限ありアカウントでログインしました！');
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
//A1.＞商談設定画面＞ 反映先に会社名「テストチーム用販売会社1」指定する
await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('テストチーム用販売会社1')).toBeVisible({ timeout: 30000 });
 console.log('・A1.＞商談設定 反映先設定モーダルに会社名「テストチーム用販売会社1」表示を確認');
 
//反映先指定＞「会社」を指定、「設定する」を押下する
 await page.locator('#corporation').getByText('テストチーム用販売会社1').click();
 console.log('・A1.＞商談設定 反映先設定モーダルに会社名「テストチーム用販売会社1」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);
 await expect(page.locator('span').filter({ hasText: 'テストチーム用販売会社1' })).toBeVisible();
 console.log('・A1.＞商談設定画面＞ 反映先に会社名「テストチーム用販売会社1」表示を確認');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//A2.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する
//TOP画面を表示する
await page.getByRole('link').filter({ hasText: /^$/ }).click();
await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・A2.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');
 await page.locator('.c-pop__box__area > span').click();
 await expect(page.getByText('テストチーム自動テスト店舗B1')).toBeVisible({ timeout: 30000 });
 await expect(page.getByText('テストチーム自動テスト店舗B2')).toBeVisible({ timeout: 30000 });
 console.log('・A2.＞グループ名「グループB」配下の店舗名「店舗B1」「店舗B2」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」表示する
await page.getByText('グループB').click();
 console.log('・A2.＞商談設定 反映先設定モーダルでグループ名「グループB）」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'グループB' })).toBeVisible();
 console.log('・A2.＞商談設定画面＞ 反映先にグループ名「グループB」表示を確認');


//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//A3.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する
//TOP画面を表示する
await page.getByRole('link').filter({ hasText: /^$/ }).click();

await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・A3.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');
 await page.locator('.c-pop__box__area > span').click();
 await expect(page.getByText('テストチーム自動テスト店舗B1')).toBeVisible({ timeout: 30000 });
 await expect(page.getByText('テストチーム自動テスト店舗B2')).toBeVisible({ timeout: 30000 });
 console.log('・A3.＞グループ名「グループB」配下の店舗名「店舗B1」「店舗B2」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」に属する「店舗B1」「店舗B2」表示する

await page.getByText('テストチーム自動テスト店舗B1').click();
 console.log('・A3.＞商談設定 反映先設定モーダルでグループ名「グループB）」配下「店舗B1」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'テストチーム自動テスト店舗B1' })).toBeVisible();
 console.log('・A3.＞商談設定画面＞ 反映先に店舗名「店舗B1」表示を確認');


//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//商談設定画面＞ 反映先に会社名「テストチーム用販売会社1」指定する
//TOP画面を表示する
await page.getByRole('link').filter({ hasText: /^$/ }).click();

await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('テストチーム自動テスト店舗B3')).toBeVisible({ timeout: 30000 });
 console.log('・A4.＞商談設定 反映先設定モーダルに店舗名「店舗B3」表示を確認');
 
//反映先指定＞「店舗B3」を指定、「設定する」を押下する
 await page.locator('#corporation').getByText('テストチーム自動テスト店舗B3').click();
 console.log('・A4.＞商談設定 反映先設定モーダルに店舗名「店舗B3」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);
 await expect(page.locator('span').filter({ hasText: 'テストチーム自動テスト店舗B3' })).toBeVisible();
 console.log('・A4.＞商談設定画面＞ 反映先に店舗名「店舗B3」表示を確認');


});