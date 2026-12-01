//custom-test.tsを使用
import { test, expect } from './custom-test';
//import { test, expect } from '@playwright/test';
//SGプレイス版　回帰テスト＞商談設定

test('SGリプレイス版＞商談設定＞下取価格基本設定＞走行加減算設定（乗用車・商用車）', async ({ page }, testInfo) => {
// ▼ この行を追加（テストの制限時間を120秒に変更）
  test.setTimeout(500000);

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

 //■シナリオ０　基準設定値（乗用車）を取得する
  console.log('■シナリオT-16-0＞年数に対する走行距離の基準値＞（乗用車）下取参考価格を取得します');
 //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110001');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限アカウント（106110001）でログインしました！');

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

//下取価格基本設定値をクリア（null）する-------------------->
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
 console.log('・本部権限アカウント（106110001）をログアウトしました！');

  //SG、一般権限（店舗B2）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（null）設定');
 console.log('・走行距離＞基準値：9000km/年 2022年式＞（乗用車）');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
let now = new Date();
let currentYear = String(now.getFullYear()); // 例: "2026"
let currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離
// 1. 対象のテキストボックスを取得
let soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
let soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【基準走行距離】:', soukoukyoriInitialValue);

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-0乗用');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認

await page.waitForLoadState('networkidle');
let page1Promise = page.waitForEvent('popup');

await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
// 1. ポップアップ画面を取得
let page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
let popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
let locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
let norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
let shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 norikaesimulation5_shitadorikakaku_kijun に数値変換して代入
let norikaesimulation5_shitadorikakaku_kijun = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【5年】下取参考価格（基準値）】:', norikaesimulation5_shitadorikakaku_kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

 // 1. ポップアップ画面を取得
//  let page2 = await page1Promise;

  // ========================================================
  // ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
  // ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
let locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

let norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
let shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 直接 norikaesimulation3_shitadorikakaku_kijun に数値変換して代入
let norikaesimulation3_shitadorikakaku_kijun = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【3年】下取参考価格（基準値）】:', norikaesimulation3_shitadorikakaku_kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

 // 1. ポップアップ画面を取得
//  let page2 = await page1Promise;

  // ========================================================
  // ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
  // ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
let locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

let norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
let shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 直接 norikaesimulation7_shitadorikakaku_kijun に数値変換して代入
let norikaesimulation7_shitadorikakaku_kijun = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【7年】下取参考価格（基準値）】:', norikaesimulation7_shitadorikakaku_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');


//■シナリオ１　走行加減算値「null」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-016-1＞走行加減算値「null」＞（乗用車）基準値+5000km');

  //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110001');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限アカウント（106110001）でログインしました！');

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

//下取価格基本設定値をクリア（null）する-------------------->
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
 console.log('・本部権限アカウント（106110001）をログアウトしました！');

  //SG、一般権限（店舗B1）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B1）アカウント（106110002）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（null）設定');
 console.log('・（乗用車）＞走行距離＞初期値+5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを足して増やす
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 + 5000
let currentKm = await soukoukyoriLocator.inputValue();
let newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) + 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】+5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-1');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
// 1. ポップアップ画面を取得
page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
let kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

let current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
let diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);


//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);


//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

  //7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront(); // 必要に応じて元のタブを最前面にフォーカス

await page.getByRole('link', { name: 'ログアウト' }).click();
console.log('・一般権限（店舗B1）アカウント（106110002）をログアウトしました！');


//■シナリオ２　走行加減算値「100%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-016-2＞走行加減算値「100%」＞（乗用車）基準値+5000km');
  //SG、店長権限（グループ）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（グループ）アカウント（106110002）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//B2.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する
// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・B2.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」表示する
await page.getByText('グループB').click();
 console.log('・B2.＞商談設定 反映先設定モーダルでグループ名「グループB）」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'グループB' })).toBeVisible();
 console.log('・B2.＞商談設定画面＞ 反映先にグループ名「グループB」表示を確認');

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
 console.log('・下取価格基本設定値を(100%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）アカウント（106110002）をログアウトしました！');

  //SG、一般権限（店舗B2）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（100%）設定');
 console.log('・（乗用車）＞走行距離＞初期値+5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを足す
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 + 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) + 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】+5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-2');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');


//■シナリオ３　走行加減算値「200%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-016-3＞走行加減算値「200%」＞（乗用車）基準値+5000km');
  //SG、店長権限（グループ）権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（グループ）アカウント（106110002）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//B3.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する

await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・B3.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');
 await page.locator('.c-pop__box__area > span').click();
 await expect(page.getByText('テストチーム自動テスト店舗B1')).toBeVisible({ timeout: 30000 });
 await expect(page.getByText('テストチーム自動テスト店舗B2')).toBeVisible({ timeout: 30000 });
 console.log('・B3.＞グループ名「グループB」配下の店舗名「店舗B1」「店舗B2」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」に属する「店舗B1」「店舗B2」表示する
await page.getByText('テストチーム自動テスト店舗B1').click();
 console.log('・B3.＞商談設定 反映先設定モーダルでグループ名「グループB）」配下「店舗B1」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'テストチーム自動テスト店舗B1' })).toBeVisible();
 console.log('・B3.＞商談設定画面＞ 反映先に店舗名「店舗B1」表示を確認');


//下取価格基本設定値に「200」を入力する-------------------->
await page.getByRole('link', { name: '基本設定' }).click();

//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').click();
await page.locator('#excessiveRunAdjustment').fill('200');
await page.locator('#excessiveRunAdjustment').press('Enter');
//await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').click();
await page.locator('#shortRunAdjustment').fill('200');
await page.locator('#shortRunAdjustment').press('Enter');

//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').click();
await page.locator('#commercialExcessiveRunAdjustment').fill('200');
await page.locator('#commercialExcessiveRunAdjustment').press('Enter');

//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').click();
await page.locator('#commercialShortRunAdjustment').fill('200');
await page.locator('#commercialShortRunAdjustment').press('Enter');
 console.log('・下取価格基本設定値を(200%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）権限アカウント（106110002）をログアウトしました！');

  //SG、一般（店舗B1）権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般（店舗B1）アカウント（106110002）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（200%）設定');
 console.log('・（乗用車）＞走行距離＞初期値+5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを足す
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 + 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) + 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】+5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-3');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current < kijun) {
  console.log('【判定結果】: ⭕ OK（基準値より少なくなっています）');
} else {
  console.log('【判定結果】: ❌ NG（基準値より多くなっています）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般（店舗B1）アカウント（106110002）をログアウトしました！');

//■シナリオ４　走行加減算値「0%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-016-4＞走行加減算値「0%」＞（乗用車）基準値+5000km');
  //SG、店長権限（店舗B3）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110003');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（店舗B3）アカウント（106110003）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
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


//下取価格基本設定値に「0」を入力する-------------------->
await page.getByRole('link', { name: '基本設定' }).click();

//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').click();
await page.locator('#excessiveRunAdjustment').fill('0');
await page.locator('#excessiveRunAdjustment').press('Enter');
//await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').click();
await page.locator('#shortRunAdjustment').fill('0');
await page.locator('#shortRunAdjustment').press('Enter');

//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').click();
await page.locator('#commercialExcessiveRunAdjustment').fill('0');
await page.locator('#commercialExcessiveRunAdjustment').press('Enter');

//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').click();
await page.locator('#commercialShortRunAdjustment').fill('0');
await page.locator('#commercialShortRunAdjustment').press('Enter');
 console.log('・下取価格基本設定値を(0%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（店舗B3）アカウント（106110003）をログアウトしました！');

  //SG、一般権限（店舗B3）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110003');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B3）アカウント（106110003）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（0%）設定');
 console.log('・（乗用車）＞走行距離＞初期値+5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アクア' }).click();
await page.getByRole('link', { name: '(R4)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: 'Ｚ' }).click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを足す
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 + 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) + 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】+5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-4');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current = kijun) {
  console.log('【判定結果】: ⭕ OK（基準値と同じである）');
} else {
  console.log('【判定結果】: ❌ NG（基準値と異なる）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current = kijun) {
  console.log('【判定結果】: ⭕ OK（基準値と同じである）');
} else {
  console.log('【判定結果】: ❌ NG（基準値と異なる）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（少なくなっている または 同じ ＝ OK / 多くなっている ＝ NG）
if (current = kijun) {
  console.log('【判定結果】: ⭕ OK（基準値と同じである）');
} else {
  console.log('【判定結果】: ❌ NG（基準値と異なる）');
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
expect(current).toBeLessThanOrEqual(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（店舗B3）アカウント（106110003）をログアウトしました！');

///ここまで乗用車


 //シナリオ０　基準設定値（商用車）を取得する
  console.log('■シナリオT-016-0＞年数に対する走行距離の基準値＞（商用車）下取参考価格を取得します');
 //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110001');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限アカウント（106110001）でログインしました！');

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

//下取価格基本設定値をクリア（null）する-------------------->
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
 console.log('・本部権限アカウント（106110001）をログアウトしました！');

  //SG、一般権限（店舗B2）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（null）設定');
 console.log('・走行距離＞基準値：15,000km/年 2023年式＞（商用車）');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('link', { name: '商用車で検索' }).click();
await page.getByRole('link', { name: '日産' }).click();
await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
await page.getByRole('link', { name: '(R5)' }).click();
await page.getByRole('cell', { name: 'ＧＸ' }).first().click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【基準走行距離】:', soukoukyoriInitialValue);

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-0商用');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認

await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
// 1. ポップアップ画面を取得
page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 norikaesimulation5_shitadorikakaku_kijun に数値変換して代入
norikaesimulation5_shitadorikakaku_kijun = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【5年】下取参考価格（基準値）】:', norikaesimulation5_shitadorikakaku_kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

 // 1. ポップアップ画面を取得
//  page2 = await page1Promise;

  // ========================================================
  // ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
  // ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 直接 norikaesimulation3_shitadorikakaku_kijun に数値変換して代入
norikaesimulation3_shitadorikakaku_kijun = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【3年】下取参考価格（基準値）】:', norikaesimulation3_shitadorikakaku_kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

 // 1. ポップアップ画面を取得
//  page2 = await page1Promise;

  // ========================================================
  // ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
  // ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 直接 norikaesimulation7_shitadorikakaku_kijun に数値変換して代入
norikaesimulation7_shitadorikakaku_kijun = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);
//console.log('【7年】下取参考価格（基準値）】:', norikaesimulation7_shitadorikakaku_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');


//シナリオ５　走行加減算値「null」＞（商用車）基準値-5000km
  console.log('■シナリオT-016-5＞走行加減算値「null」＞（商用車）基準値-5000km');

  //SG、本部権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110001');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・本部権限アカウント（106110001）でログインしました！');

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

//下取価格基本設定値をクリア（null）する-------------------->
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
 console.log('・本部権限アカウント（106110001）をログアウトしました！');

  //SG、一般権限（店舗B1）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B1）アカウント（106110002）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（null）設定');
 console.log('・（商用車）＞走行距離＞基準値-5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('link', { name: '商用車で検索' }).click();
await page.getByRole('link', { name: '日産' }).click();
await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
await page.getByRole('link', { name: '(R5)' }).click();
await page.getByRole('cell', { name: 'ＧＸ' }).first().click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを引いて減らす
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 - 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) - 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】-5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-5');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
// 1. ポップアップ画面を取得
page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

  //7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);


// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront(); // 必要に応じて元のタブを最前面にフォーカス

await page.getByRole('link', { name: 'ログアウト' }).click();
console.log('・一般権限（店舗B1）アカウント（106110002）をログアウトしました！');


//シナリオ６　走行加減算値「100%」＞（商用車）基準値-5000km
  console.log('■シナリオT-016-6＞走行加減算値「100%」＞（商用車）基準値-5000km');
  //SG、店長権限（グループ）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（グループ）アカウント（106110002）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//B2.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する
// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・B2.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」表示する
await page.getByText('グループB').click();
 console.log('・B2.＞商談設定 反映先設定モーダルでグループ名「グループB）」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'グループB' })).toBeVisible();
 console.log('・B2.＞商談設定画面＞ 反映先にグループ名「グループB」表示を確認');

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
 console.log('・下取価格基本設定値を(100%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）アカウント（106110002）をログアウトしました！');

  //SG、一般権限（店舗B1）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（100%）設定');
 console.log('・（商用車）＞走行距離＞基準値-5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('link', { name: '商用車で検索' }).click();
await page.getByRole('link', { name: '日産' }).click();
await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
await page.getByRole('link', { name: '(R5)' }).click();
await page.getByRole('cell', { name: 'ＧＸ' }).first().click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを引いて減らす
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 - 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) - 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】-5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-6');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');


//シナリオ７　走行加減算値「200%」＞（商用車）基準値-5000km
  console.log('■シナリオT-016-7＞走行加減算値「200%」＞（商用車）基準値-5000km');
  //SG、店長権限（グループ）権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（グループ）アカウント（106110002）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
//B3.＞商談設定画面＞ 反映先にグループ設定「グループB」指定する

await page.getByRole('link', { name: '商談設定' }).click();
await page.waitForTimeout(3000);

// '商談設定 反映先設定' という文字が見えるようになるまで待つ（デフォルト30秒）
await expect(page.getByText('商談設定 反映先設定')).toBeVisible({ timeout: 30000 });
await expect(page.getByText('グループB')).toBeVisible({ timeout: 30000 });
 console.log('・B3.＞商談設定 反映先設定モーダルにグループ名「グループB」表示を確認');
 await page.locator('.c-pop__box__area > span').click();
 await expect(page.getByText('テストチーム自動テスト店舗B1')).toBeVisible({ timeout: 30000 });
 await expect(page.getByText('テストチーム自動テスト店舗B2')).toBeVisible({ timeout: 30000 });
 console.log('・B3.＞グループ名「グループB」配下の店舗名「店舗B1」「店舗B2」表示を確認');

//反映先指定＞「グループB」を指定、「設定する」を押下＞商談設定反映先に「グループB」に属する「店舗B1」「店舗B2」表示する
await page.getByText('テストチーム自動テスト店舗B1').click();
 console.log('・B3.＞商談設定 反映先設定モーダルでグループ名「グループB）」配下「店舗B1」を設定する');
 await page.getByRole('button', { name: '設定する' }).click();
 await page.waitForTimeout(3000);

 await expect(page.locator('span').filter({ hasText: 'テストチーム自動テスト店舗B1' })).toBeVisible();
 console.log('・B3.＞商談設定画面＞ 反映先に店舗名「店舗B1」表示を確認');


//下取価格基本設定値に「200」を入力する-------------------->
await page.getByRole('link', { name: '基本設定' }).click();

//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').click();
await page.locator('#excessiveRunAdjustment').fill('200');
await page.locator('#excessiveRunAdjustment').press('Enter');
//await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').click();
await page.locator('#shortRunAdjustment').fill('200');
await page.locator('#shortRunAdjustment').press('Enter');

//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').click();
await page.locator('#commercialExcessiveRunAdjustment').fill('200');
await page.locator('#commercialExcessiveRunAdjustment').press('Enter');

//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').click();
await page.locator('#commercialShortRunAdjustment').fill('200');
await page.locator('#commercialShortRunAdjustment').press('Enter');
 console.log('・下取価格基本設定値を(200%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）権限アカウント（106110002）をログアウトしました！');

  //SG、一般（店舗B2）権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般（店舗B1）アカウント（106110002）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（200%）設定');
 console.log('・（商用車）＞走行距離＞基準値-5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('link', { name: '商用車で検索' }).click();
await page.getByRole('link', { name: '日産' }).click();
await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
await page.getByRole('link', { name: '(R5)' }).click();
await page.getByRole('cell', { name: 'ＧＸ' }).first().click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを引いて減らす
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 - 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) - 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】-5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-7');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（多くなっている ＝ OK / 少なくなっているまたは 同じ  ＝ NG）
if (current > kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値より多くなっています / 差額: +${diff.toLocaleString()} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値以下になっています）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
//expect(current).toBeLessThanOrEqual(kijun);
// 今回値が基準値より大きい（超過）ことを検証
expect(current).toBeGreaterThan(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般（店舗B1）アカウント（106110002）をログアウトしました！');

//シナリオ８　走行加減算値「0%」＞（商用車）基準値-5000km
  console.log('■シナリオT-016-8＞走行加減算値「0%」＞（商用車）基準値-5000km');
  //SG、店長権限（店舗B3）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110003');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（店舗B3）アカウント（106110003）でログインしました！');

//TOP＞商談設定アイコンを押下＞商談設定 反映先設定モーダルを表示★★★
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


//下取価格基本設定値に「0」を入力する-------------------->
await page.getByRole('link', { name: '基本設定' }).click();

//乗用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#excessiveRunAdjustment').click();
await page.locator('#excessiveRunAdjustment').fill('0');
await page.locator('#excessiveRunAdjustment').press('Enter');
//await expect(page.getByRole('heading', { name: '下取価格基本設定' })).toBeVisible();

//乗用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#shortRunAdjustment').click();
await page.locator('#shortRunAdjustment').fill('0');
await page.locator('#shortRunAdjustment').press('Enter');

//商用車 下取設定＞過走行時減算値＞プロト基準補正値
await page.locator('#commercialExcessiveRunAdjustment').click();
await page.locator('#commercialExcessiveRunAdjustment').fill('0');
await page.locator('#commercialExcessiveRunAdjustment').press('Enter');

//商用車 下取設定＞少走行時加算値＞プロト基準補正値
await page.locator('#commercialShortRunAdjustment').click();
await page.locator('#commercialShortRunAdjustment').fill('0');
await page.locator('#commercialShortRunAdjustment').press('Enter');
 console.log('・下取価格基本設定値を(0%)で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（店舗B3）アカウント（106110003）をログアウトしました！');

  //SG、一般権限（店舗B3）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110003');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B3）アカウント（106110003）でログインしました！');
 console.log('・基本設定＞走行加減算設定＞プロト基準補正値 ×（0%）設定');
 console.log('・（商用車）＞走行距離＞基準値-5000km');

 //商談をはじめる
await page.getByRole('link', { name: '商談をはじめる' }).click();
await page.getByRole('link', { name: '商用車で検索' }).click();
await page.getByRole('link', { name: '日産' }).click();
await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
await page.getByRole('link', { name: '(R5)' }).click();
await page.getByRole('cell', { name: 'ＧＸ' }).first().click();

// 現在の日時を取得
now = new Date();
currentYear = String(now.getFullYear()); // 例: "2026"
currentMonth = String(now.getMonth() + 1).padStart(2, '0'); // 例: "04", "11"（2桁ゼロ埋め）

// 当年・当月を選択
await page.locator('#year').selectOption(currentYear);
await page.locator('#month').selectOption(currentMonth);

//初期値総距離に5000kmを引いて減らす
// 1. 対象のテキストボックスを取得
soukoukyoriLocator = page.getByRole('textbox', { name: '必須 走行距離' });
// inputValue() で入力欄の現在値を取得
soukoukyoriInitialValue = await soukoukyoriLocator.inputValue();
console.log('【走行距離】初期値:', soukoukyoriInitialValue);

// 2. 現在の値を取得し、カンマ等を除去して数値化 - 5000
currentKm = await soukoukyoriLocator.inputValue();
newKm = Number(currentKm.replace(/[^0-9.-]/g, '')) - 5000;

// 3. 計算結果で上書き入力
await soukoukyoriLocator.fill(String(newKm));
console.log('【走行距離】-5000km:', newKm); // ← 末尾に ) を追加

await page.getByRole('textbox', { name: '必須 氏名' }).click();
await page.getByRole('textbox', { name: '必須 氏名' }).fill('SG自動テスト');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('シナリオT-016-8');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗り換えシミュレーション＞5年＞下取参考価格表示確認
await page.waitForLoadState('networkidle');

page1Promise = page.waitForEvent('popup');
await page.getByRole('link', { name: '乗り換え シミュレーション' }).click();
await page.waitForTimeout(3000);
page2 = await page1Promise;

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//5年＞下取参考価格を保存
locator5 = page2.locator('#keepTradeinPrice5');
await expect(locator5).toBeVisible();
norikaesimulation5_shitadorikakaku = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice5 = Number(
  norikaesimulation5_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【5年】下取参考価格:', norikaesimulation5_shitadorikakaku);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation5_shitadorikakaku_kijun === 'number'
  ? norikaesimulation5_shitadorikakaku_kijun
  : Number(String(norikaesimulation5_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation5_shitadorikakaku === 'number'
  ? norikaesimulation5_shitadorikakaku
  : Number(String(norikaesimulation5_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【5年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【5年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（基準と同じになっている ＝ OK / 基準と違う  ＝ NG）
diff = current - kijun;
if (current === kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値と同じである / 差額: ${diff} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値と異なります / 今回値: ${current.toLocaleString()} 円, 基準値: ${kijun.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
// 今回値が基準値と同じであることを検証
expect(current).toBe(kijun);

//乗り換えシミュレーション＞3年＞下取参考価格表示確認
await page2.getByText('３年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//3年＞下取参考価格を保存
locator3 = page2.locator('#keepTradeinPrice3');
await expect(locator3).toBeVisible();

norikaesimulation3_shitadorikakaku = await locator3.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice3 = Number(
  norikaesimulation3_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【3年】下取参考価格:', norikaesimulation3_shitadorikakaku);
//console.log('【3年】数値変換後:', shitadoriPrice3, '型:', typeof shitadoriPrice3);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation3_shitadorikakaku_kijun === 'number'
  ? norikaesimulation3_shitadorikakaku_kijun
  : Number(String(norikaesimulation3_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation3_shitadorikakaku === 'number'
  ? norikaesimulation3_shitadorikakaku
  : Number(String(norikaesimulation3_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【3年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【3年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（基準と同じになっている ＝ OK / 基準と違う  ＝ NG）
if (current === kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値と同じである / 差額: ${diff} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値と異なります / 今回値: ${current.toLocaleString()} 円, 基準値: ${kijun.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
// 今回値が基準値と同じであることを検証
expect(current).toBe(kijun);


//乗り換えシミュレーション＞7年＞下取参考価格表示確認
await page2.getByText('７年で比較').click();

// 1. ポップアップ画面を取得
//page2 = await page1Promise;
// ========================================================
// ★ ポップアップ全体のスクリーンショットを撮影してHTMLレポートに添付
// ========================================================
  popupScreenshot = await page2.screenshot({
    fullPage: true, // 縦スクロールを含むページ最上部〜最下部まで丸ごと撮影
  });

  await testInfo.attach('ポップアップ全体_他の機能で提案する', {
    body: popupScreenshot,
    contentType: 'image/png',
  });

//7年＞下取参考価格を保存
locator7 = page2.locator('#keepTradeinPrice7');
await expect(locator7).toBeVisible();

norikaesimulation7_shitadorikakaku = await locator7.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
shitadoriPrice7 = Number(
  norikaesimulation7_shitadorikakaku.replace(/[^0-9.-]/g, '')
);

// 2. ログに出力して中身と型を確認
console.log('【7年】下取参考価格:', norikaesimulation7_shitadorikakaku);
//console.log('【7年】数値変換後:', shitadoriPrice7, '型:', typeof shitadoriPrice7);

// 1. 数値化（既に数値型になっている場合はそのまま使用してください）
kijun = typeof norikaesimulation7_shitadorikakaku_kijun === 'number'
  ? norikaesimulation7_shitadorikakaku_kijun
  : Number(String(norikaesimulation7_shitadorikakaku_kijun).replace(/[^0-9.-]/g, ''));

current = typeof norikaesimulation7_shitadorikakaku === 'number'
  ? norikaesimulation7_shitadorikakaku
  : Number(String(norikaesimulation7_shitadorikakaku).replace(/[^0-9.-]/g, ''));

// 2. 差額を計算（今回値 - 基準値）
diff = current - kijun;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【7年下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【7年下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値との差額】          : ${diff > 0 ? '+' : ''}${diff.toLocaleString()} 円`);

// 4. 判定（基準と同じになっている ＝ OK / 基準と違う  ＝ NG）
if (current === kijun) {
  console.log(`【判定結果】: ⭕ OK（基準値と同じである / 差額: ${diff} 円）`);
} else {
  console.log(`【判定結果】: ❌ NG（基準値と異なります / 今回値: ${current.toLocaleString()} 円, 基準値: ${kijun.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（NG の場合にテストを失敗させたい場合）
// 今回値が基準値と同じであることを検証
expect(current).toBe(kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般（店舗B3）アカウント（106110003）をログアウトしました！');
});