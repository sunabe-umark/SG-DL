//custom-test.tsを使用
import { test, expect } from './custom-test';
//import { test, expect } from '@playwright/test';
//SGプレイス版　回帰テスト＞商談設定

test('SGリプレイス版＞商談設定＞反映先設定モーダル（A.本部権限）', async ({ page }) => {
// ▼ この行を追加（テストの制限時間を120秒に変更）
  test.setTimeout(100000);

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


/*

  //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限ありアカウントでログインしました！');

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

//下取価格基本設定値をクリアする-------------------->
await page.getByRole('link', { name: '基本設定' }).click();
await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').clear();
//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').clear();
//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').clear();
//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').clear();
 console.log('・下取価格基本設定値をクリア(NULL)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・本部権限ありアカウントでログアウトしました！');
*/



  //SG、一般権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・店長兼一般権限ありアカウントでログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（null）設定');
 console.log('・乗用車＞走行距離＞初期値＋1000km');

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

//初期値総距離に1000kmを足す
// 1. 対象のテキストボックスを取得
const soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
const soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 + 1000
const currentKm = await soukoukyoriLocator.inputValue();
const newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) + 1000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】＋1000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForTimeout(2000);

const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
const page2 = await page1Promise;
//5年＞下取参考価格を保存
const locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
const norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
const shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】取得値（文字列）:', norikaesimulation5_shitadorikakaku);
console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

//3年＞下取参考価格を保存
const locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

const norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
const shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】取得値（文字列）:', norikaesimulation3_shitadorikakaku);
console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

//7年＞下取参考価格を保存
const locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

const norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
const shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】取得値（文字列）:', norikaesimulation7_shitadorikakaku);
console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

/*
//下取価格基本設定値に「100」を入力する-------------------->
await page.getByRole('link', { name: '基本設定' }).click();


//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').click();
await page.locator('#excessiveRunAdjustment').fill('100');
await page.locator('#excessiveRunAdjustment').press('Enter');
//await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').click();
await page.locator('#shortRunAdjustment').fill('100');
await page.locator('#shortRunAdjustment').press('Enter');

//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').click();
await page.locator('#commercialExcessiveRunAdjustment').fill('100');
await page.locator('#commercialExcessiveRunAdjustment').press('Enter');

//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').click();
await page.locator('#commercialShortRunAdjustment').fill('100');
await page.locator('#commercialShortRunAdjustment').press('Enter');
 console.log('・下取価格基本設定値を(100)で登録');

// ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();
*/

});