//custom-test.tsを使用
import { test, expect } from './custom-test';
//import { test, expect } from '@playwright/test';
//SGプレイス版　回帰テスト＞商談設定

test('SGリプレイス版＞商談設定＞下取価格基本設定＞買取下取粗利設定', async ({ page }, testInfo) => {
// ▼ この行を追加（テストの制限時間を120秒に変更）
  test.setTimeout(6000000);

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
  console.log('■シナリオT-17-0＞買取下取粗利設定値を0％、減額幅【1～9999999999】設定（粗利設定0円）を取得します');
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

//下取価格設定買取下取粗利設定値を0％設定（粗利設定0円）-------------------->
await page.getByRole('link', { name: '買取下取粗利設定' }).click();
await expect(page.getByRole('heading', { name: '買取下取粗利設定' })).toBeVisible();

await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('0');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('1');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('9999999999');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('0');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('1');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('9999999999');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('0');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('1');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('9999999999');

console.log('・買取下取粗利設定値＞国産乗用車を0％、減額幅【1～9999999999】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車を0％、減額幅【1～9999999999】設定で登録');
console.log('・買取下取粗利設定値＞輸入車を0％、減額幅【1～9999999999】設定で登録');


//メーカー別買取下取粗利設定を登録

await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').fill('');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMaximumMargin').fill('');

await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').fill('');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMaximumMargin').fill('');

await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .-w60').click();
await page.locator('#ic8 > dd > .-w60').fill('');
await page.locator('#ic8 > dd > .-w60').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').fill('');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMaximumMargin').fill('');

console.log('・買取下取粗利設定値＞国産乗用車＞メーカー（トヨタ）をNULL％、減額幅【null～null】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車＞メーカー（日野）をNULL％、減額幅【null～9999999999】設定で登録');
console.log('・買取下取粗利設定値＞輸入車＞メーカー（アウディ）をNULL％、減額幅【null～9999999999】設定で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();


//メーカー＞車種別＞買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();
await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // すでに処理済みの場合はスキップ
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産乗用車＞メーカー＞車種別（アクア）をNULL％、減額幅【null～null】設定で登録');

await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();
await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // すでに処理済みの場合はスキップ
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産商用車＞メーカー＞車種別（ＮＶ２００）をNULL％、減額幅【null～null】設定で登録');

await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .c-dl-button > .c-dl-button__text').click(); //車種：アウディ

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // すでに処理済みの場合はスキップ
});

await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞輸入車＞メーカー＞車種別（アウディ）をNULL％、減額幅【null～null】設定で登録');

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・本部権限アカウント（106110001）をログアウトしました！');


//初回登録用
  //SG、一般権限（店舗B2）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');
 console.log('■シナリオT-017-1-国産乗用車＞商談をはじめる！');
 console.log('国産乗用車＞基準となる下取参考価格と10％の値と比較する');

 //商談をはじめる＞国産乗用車＞
await page.getByRole('link', { name: '商談をはじめる' }).click();

await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'ホンダ' }).click();
await page.getByRole('button', { name: '必須 車種' }).click();
await page.getByRole('link', { name: 'アコード', exact: true }).click();
await page.getByRole('link', { name: '(R3)' }).click();
await page.getByRole('cell', { name: '(R3)/8 ～2023(R5)/1' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);
let page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'ホンダ アコード ＥＸ' })).toBeVisible();
console.log('・登録車種：ホンダ アコード ＥＸ');
await expect(page.getByText('2021年')).toBeVisible();
console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車＞下取参考価格を取得します');

let locator5 = page2.locator('#changeTradeInReferencePrice5');
await expect(locator5).toBeVisible();
let KaitoriShitadoriArari_Joyo = await locator5.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//let shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Joyo.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 norikaesimulation5_shitadorikakaku_kijun に数値変換して代入
let KaitoriShitadoriArari_Joyo_kijun = Number(
  KaitoriShitadoriArari_Joyo.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;



await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産商用車＞商談をはじめる！');
 console.log('国産商用車＞基準となる下取参考価格を登録する');

 //商談をはじめる＞国産商用車
 await page.getByRole('link', { name: '商用車で検索' }).click();
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'タウンエースバン｜商用' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
 await page.locator('[id="2"]').getByRole('cell', { name: 'ＤＸ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);

page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'トヨタ タウンエースバン ＤＸ' })).toBeVisible();
 console.log('・登録車種：トヨタ タウンエースバン ＤＸ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞下取参考価格を取得します');

let locator_Sho = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho).toBeVisible();
let KaitoriShitadoriArari_Sho = await locator_Sho.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Sho_kijun = Number(
  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Sho_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


 //商談をはじめる＞輸入車
await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-輸入車＞商談をはじめる！');
 console.log('輸入車＞基準となる下取参考価格を登録する');

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'メルセデス・ベンツ' }).click();
 await page.getByRole('link', { name: 'Ａクラス', exact: true }).click();
 await page.getByRole('link', { name: '(R2)' }).click();
 await page.locator('[id="4"]').getByRole('cell', { name: 'Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);

page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'メルセデス・ベンツ Ａクラス Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ' })).toBeVisible();
 console.log('・登録車種：メルセデス・ベンツ Ａクラス Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ');
await expect(page.getByText('2020年')).toBeVisible();
 console.log('・年式：2020年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞下取参考価格を取得します');

let locator_Yu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu).toBeVisible();
let KaitoriShitadoriArari_Yu = await locator_Yu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Yu.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Yu_kijun = Number(
  KaitoriShitadoriArari_Yu.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Yu_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産乗用車＞メーカー＞商談をはじめる！');
 console.log('国産乗用車＞メーカー＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産乗用車＞メーカー
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アルファード', exact: true }).click();
await page.getByRole('link', { name: '(R3)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: '２．５Ｓ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);

page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アルファード ２．５Ｓ' })).toBeVisible();
 console.log('・登録車種：トヨタ アルファード ２．５Ｓ');
await expect(page.getByText('2021年')).toBeVisible();
 console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車、メーカー＞下取参考価格を取得します');

let locator_Joyo_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Maker).toBeVisible();
let KaitoriShitadoriArari_Joyo_Maker = await locator_Joyo_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Joyo_Maker_kijun = Number(
  KaitoriShitadoriArari_Joyo_Maker.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産商用車＞メーカー商談をはじめる！');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'キャラバン｜商用' }).click();
 await page.getByRole('link', { name: '(R3)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＤＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 キャラバン ＤＸ' })).toBeVisible();
 console.log('・登録車種：日産 キャラバン ＤＸ');
await expect(page.getByText('2021年')).toBeVisible();
 console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー＞下取参考価格を取得します');

let locator_Sho_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Maker).toBeVisible();
let KaitoriShitadoriArari_Sho_Maker = await locator_Sho_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Maker_kijun に数値変換して代入
let KaitoriShitadoriArari_Sho_Maker_kijun = Number(
  KaitoriShitadoriArari_Sho_Maker.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Sho_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-輸入車＞メーカー＞商談をはじめる！');
 console.log('国産商用車＞メーカー＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞輸入車
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'アウディ' }).click();
await page.getByRole('link', { name: 'オールロードクワトロ', exact: true }).click();
await page.getByRole('link', { name: '(H18)' }).click();
await page.locator('[id="1"]').getByRole('cell', { name: 'オールロードクワトロ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ オールロードクワトロ' })).toBeVisible();
 console.log('・登録車種：アウディ オールロードクワトロ');
await expect(page.getByText('2006年')).toBeVisible();
 console.log('・年式：2006年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー＞下取参考価格を取得します');

let locator_Yu_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Maker).toBeVisible();
let KaitoriShitadoriArari_Yu_Maker = await locator_Yu_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Yu_Maker_kijun = Number(
  KaitoriShitadoriArari_Yu_Maker.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Yu_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産乗用車＞メーカー、車種＞商談をはじめる！');
 console.log('国産乗用車＞メーカー、車種＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産乗用車＞メーカー、車種
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'アクア' }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
 await page.locator('[id="5"]').getByRole('cell', { name: 'Ｘ', exact: true }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アクア Ｘ' })).toBeVisible();
 console.log('・登録車種：トヨタ アクア Ｘ');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車＞メーカー＞車種＞下取参考価格を取得します');

let locator_Joyo_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Shashu).toBeVisible();
let KaitoriShitadoriArari_Joyo_Shashu = await locator_Joyo_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Joyo_Shashu_kijun = Number(
  KaitoriShitadoriArari_Joyo_Shashu.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_Shashu_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産商用車＞メーカー、車種＞商談をはじめる！');
 console.log('国産商用車＞メーカー、車種＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＧＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 ＮＶ２００バネットバン ＧＸ' })).toBeVisible();
 console.log('・登録車種：日産 ＮＶ２００バネットバン ＧＸ');
await expect(page.getByText('2024年')).toBeVisible();
 console.log('・年式：2024年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー、車種＞下取参考価格を取得します');

let locator_Sho_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Shashu).toBeVisible();
let KaitoriShitadoriArari_Sho_Shashu = await locator_Sho_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Shashu_kijun に数値変換して代入
let KaitoriShitadoriArari_Sho_Shashu_kijun = Number(
  KaitoriShitadoriArari_Sho_Shashu.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Sho_Shashu_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-輸入車＞メーカー、車種＞商談をはじめる！');
 console.log('輸入車＞メーカー、車種＞基準となる下取参考価格を登録する');
 //★商談をはじめる＞輸入車

 await page.getByRole('button', { name: '必須 メーカー' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'アウディ' }).click();
 await page.getByRole('link', { name: 'Ａ３', exact: true }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
 await page.locator('[id="1"]').getByRole('cell', { name: 'スポーツバック３０ＴＦＳＩアドバンスド' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド' })).toBeVisible();
 console.log('・登録車種：アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド');
await expect(page.getByText('2024年')).toBeVisible();
 console.log('・年式：2024年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー、車種＞下取参考価格を取得します');

let locator_Yu_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Shashu).toBeVisible();
let KaitoriShitadoriArari_Yu_Shashu = await locator_Yu_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Yu_Shashu_kijun = Number(
  KaitoriShitadoriArari_Yu_Shashu.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Yu_Shashu_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産乗用車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('国産乗用車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');
 //★商談をはじめる＞国産乗用車＞メーカー、車種、年式
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'アクア' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
 await page.locator('[id="4"]').getByRole('cell', { name: 'Ｘ', exact: true }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アクア Ｘ' })).toBeVisible();
 console.log('・登録車種：トヨタ アクア Ｘ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車＞メーカー、車種、年式＞下取参考価格を取得します');

let locator_Joyo_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Nen).toBeVisible();
let KaitoriShitadoriArari_Joyo_Nen = await locator_Joyo_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Joyo_Nen_kijun = Number(
  KaitoriShitadoriArari_Joyo_Nen.replace(/[^0-9.-]/g, '')
);
console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_Nen_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-国産商用車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('国産商用車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＧＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 ＮＶ２００バネットバン ＧＸ' })).toBeVisible();
 console.log('・登録車種：日産 ＮＶ２００バネットバン ＧＸ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー、車種、年式＞下取参考価格を取得します');

let locator_Sho_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Nen).toBeVisible();
let KaitoriShitadoriArari_Sho_Nen = await locator_Sho_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Nen_kijun に数値変換して代入
let KaitoriShitadoriArari_Sho_Nen_kijun = Number(
  KaitoriShitadoriArari_Sho_Nen.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Sho_Nen_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-0-輸入車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('輸入車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞輸入車

 await page.getByRole('button', { name: '必須 メーカー' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'アウディ' }).click();
 await page.getByRole('link', { name: 'Ａ３', exact: true }).click();
 await page.getByRole('link', { name: '(R5)' }).first().click();
 await page.locator('[id="3"]').getByRole('cell', { name: 'スポーツバック３０ＴＦＳＩアドバンスド' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-0');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド' })).toBeVisible();
 console.log('・登録車種：アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー、車種、年式＞下取参考価格を取得します');

let locator_Yu_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Nen).toBeVisible();
let KaitoriShitadoriArari_Yu_Nen = await locator_Yu_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
let KaitoriShitadoriArari_Yu_Nen_kijun = Number(
  KaitoriShitadoriArari_Yu_Nen.replace(/[^0-9.-]/g, '')
);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Yu_Nen_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');

//■シナリオ１　買取下取粗利設定＞【国産乗用車】
  console.log('・■シナリオT-017-1＞買取下取粗利設定＞【国産乗用車】指定で登録');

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

//下取価格設定買取下取粗利設定値を10％、減額幅：50000～300000円設定（粗利設定0円）-------------------->
await page.getByRole('link', { name: '買取下取粗利設定' }).click();
await expect(page.getByRole('heading', { name: '買取下取粗利設定' })).toBeVisible();

await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車を10％、減額幅【50000～300000】設定で登録');

 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）アカウント（106110002）をログアウトしました！');



//■シナリオ２　走行加減算値「100%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-017-2＞買取下取粗利設定値を25％、減額幅：50000～300000円設定で登録');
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

//下取価格設定買取下取粗利設定値を25％、減額幅：50000～300000円設定（粗利設定0円）-------------------->
await page.getByRole('link', { name: '買取下取粗利設定' }).click();
await expect(page.getByRole('heading', { name: '買取下取粗利設定' })).toBeVisible();

await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車を10％、減額幅【50000～300000】設定で登録');

//メーカー別買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').fill('50000');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMaximumMargin').fill('300000');
await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').fill('50000');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMaximumMargin').fill('300000');
await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .-w60').click();
await page.locator('#ic8 > dd > .-w60').fill('25');
await page.locator('#ic8 > dd > .-w60').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').fill('50000');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMaximumMargin').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車＞メーカー（トヨタ）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車＞メーカー（日野）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車＞メーカー（アウディ）を25％、減額幅【50000～300000】設定で登録');


 // ダイアログが出現した際に「OK」を押下するリスナーを登録
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept(); // ★ OK（承認）を押下
});
// 「この内容で登録する」ボタンをクリック
await page.getByRole('button', { name: 'この内容で登録する' }).click();

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）アカウント（106110002）をログアウトしました！');


//■シナリオ３　走行加減算値「200%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-017-3＞買取下取粗利設定値を50％、減額幅：50000～300000円設定で登録');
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

//下取価格設定買取下取粗利設定値を50％、減額幅：50000～300000円設定（粗利設定0円）-------------------->
await page.getByRole('link', { name: '買取下取粗利設定' }).click();
await expect(page.getByRole('heading', { name: '買取下取粗利設定' })).toBeVisible();

await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車を10％、減額幅【50000～300000】設定で登録');

//メーカー別買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').fill('50000');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMaximumMargin').fill('300000');
await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').fill('50000');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMaximumMargin').fill('300000');
await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .-w60').click();
await page.locator('#ic8 > dd > .-w60').fill('25');
await page.locator('#ic8 > dd > .-w60').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').fill('50000');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMaximumMargin').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車＞メーカー（トヨタ）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車＞メーカー（日野）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車＞メーカー（アウディ）を25％、減額幅【50000～300000】設定で登録');

//メーカー＞車種別＞買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('10101073');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産乗用車＞メーカー＞車種別（アクア）を50％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('10157123');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産商用車＞メーカー＞車種別（ＮＶ２００）を50％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .c-dl-button > .c-dl-button__text').click(); //車種：アウディ

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('20101501');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');

// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して重複ハンドリングエラーを防止
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞輸入車＞メーカー＞車種別（アウディ）を50％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（グループ）アカウント（106110002）をログアウトしました！');


//■シナリオ４　走行加減算値「0%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-017-4＞買取下取粗利設定値を75％、減額幅：50000～300000円設定で登録');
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

//下取価格設定買取下取粗利設定値を75％、減額幅：50000～300000円設定（粗利設定0円）-------------------->
await page.getByRole('link', { name: '買取下取粗利設定' }).click();
await expect(page.getByRole('heading', { name: '買取下取粗利設定' })).toBeVisible();

await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産乗用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');
await page.locator('dl').filter({ hasText: '国産商用車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').fill('10');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).getByPlaceholder('100').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').fill('50000');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].minimumMargin"]').press('Tab');
await page.locator('dl').filter({ hasText: '輸入車 マージン率 % 減額値幅 〜 円' }).locator('input[name="carTypeSettingList[0].maximumMargin"]').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車を10％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車を10％、減額幅【50000～300000】設定で登録');

//メーカー別買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').fill('50000');
await page.locator('#dpc1 > dd > .-w80.dpcMinimumMargin').press('Tab');
await page.locator('#dpc1 > dd > .-w80.dpcMaximumMargin').fill('300000');
await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('textbox', { name: '100' }).nth(4).click();
await page.getByRole('textbox', { name: '100' }).nth(4).fill('25');
await page.getByRole('textbox', { name: '100' }).nth(4).press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').fill('50000');
await page.locator('#dcc1 > dd > .-w80.dccMinimumMargin').press('Tab');
await page.locator('#dcc1 > dd > .-w80.dccMaximumMargin').fill('300000');
await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .-w60').click();
await page.locator('#ic8 > dd > .-w60').fill('25');
await page.locator('#ic8 > dd > .-w60').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').fill('50000');
await page.locator('#ic8 > dd > .-w80.icMinimumMargin').press('Tab');
await page.locator('#ic8 > dd > .-w80.icMaximumMargin').fill('300000');

console.log('・買取下取粗利設定値＞国産乗用車＞メーカー（トヨタ）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞国産商用車＞メーカー（日野）を25％、減額幅【50000～300000】設定で登録');
console.log('・買取下取粗利設定値＞輸入車＞メーカー（アウディ）を25％、減額幅【50000～300000】設定で登録');

//メーカー＞車種別＞買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('10101073');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産乗用車＞メーカー＞車種別（アクア）を50％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('10157123');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産商用車＞メーカー＞車種別（ＮＶ２００）を50％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .c-dl-button > .c-dl-button__text').click(); //車種：アウディ

await page.getByRole('listitem').filter({ hasText: 'メーカー名 車種名 年式 マージン率 減額値幅' }).locator('label').click();

//既に登録済み車種別設定値を削除（クリア）する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
  });
  await page.getByRole('button', { name: '削除' }).click();

await page.locator('#carList').selectOption('20101501');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('50');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');

// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して重複ハンドリングエラーを防止
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞輸入車＞メーカー＞車種別（アウディ）を50％、減額幅【50000～300000】設定で登録');

//メーカー＞車種別＞年式2023＞買取下取粗利設定を登録
await page.getByRole('link', { name: '国産乗用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();
await page.locator('#carList').selectOption('10101073');
await page.locator('#yearList').selectOption('2023');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('75');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して重複ハンドリングエラーを防止
});

await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産乗用車＞メーカー＞車種＞年式別（アクア、2023年式）を75％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '国産商用メーカー' }).click();
await page.getByRole('button', { name: '車種別設定' }).nth(1).click();
await page.locator('#carList').selectOption('10157123');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('75');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して重複ハンドリングエラーを防止
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞国産商用車＞メーカー＞車種＞年式別（ＮＶ２００、2023年式）を75％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: '輸入車メーカー' }).click();
await page.locator('#ic8 > dd > .c-dl-button > .c-dl-button__text').click();
await page.locator('#carList').selectOption('20101501');
await page.locator('#yearList').selectOption('2023');
await page.locator('#modalMargin').click();
await page.locator('#modalMargin').fill('75');
await page.locator('#modalMargin').press('Tab');
await page.locator('#modalminimumMargin').fill('50000');
await page.locator('#modalminimumMargin').press('Tab');
await page.locator('#modalmaximumMargin').fill('300000');
// モーダル内の登録ボタンを押下後、ダイアログの「OK」を押下する
page.once('dialog', async dialog => {
  console.log(`Dialog message: ${dialog.message()}`);
  await dialog.accept().catch(() => {}); // ← .catch() を追加して二重処理エラーを無視
});
await page.getByRole('button', { name: '登録', exact: true }).click();
await page.locator('.close').click();
console.log('・買取下取粗利設定値＞輸入車＞メーカー＞車種＞年式別（アウディ、2023年式）を75％、減額幅【50000～300000】設定で登録');

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（店舗B3）アカウント（106110003）をログアウトしました！');


 //■シナリオ１

  //SG、一般権限（店舗B1）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B1）アカウント（106110002）でログインしました！');
 console.log('・T-017-1【国産乗用車】指定で車両を登録');

 //商談をはじめる＞国産乗用車＞
await page.getByRole('link', { name: '商談をはじめる' }).click();

await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'ホンダ' }).click();
await page.getByRole('button', { name: '必須 車種' }).click();
await page.getByRole('link', { name: 'アコード', exact: true }).click();
await page.getByRole('link', { name: '(R3)' }).click();
await page.getByRole('cell', { name: '(R3)/8 ～2023(R5)/1' }).click();

// 現在の日時を取得
new Date();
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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-1');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'ホンダ アコード ＥＸ' })).toBeVisible();
console.log('・登録車種：ホンダ アコード ＥＸ');
await expect(page.getByText('2021年')).toBeVisible();
console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞下取参考価格を保存
console.log('・乗換動画編集画面を表示＞国産乗用車＞下取参考価格を取得します');

locator5 = page2.locator('#changeTradeInReferencePrice5');
await expect(locator5).toBeVisible();
KaitoriShitadoriArari_Joyo = await locator5.inputValue();

// ログに出力
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
await page.bringToFront();

// 1. 数値化
let kijun = typeof KaitoriShitadoriArari_Joyo_kijun === 'number'
  ? KaitoriShitadoriArari_Joyo_kijun
  : Number(String(KaitoriShitadoriArari_Joyo_kijun).replace(/[^0-9.-]/g, ''));

let current = typeof KaitoriShitadoriArari_Joyo === 'number'
  ? KaitoriShitadoriArari_Joyo
  : Number(String(KaitoriShitadoriArari_Joyo).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
let rawRateDiff = Math.round((kijun * 0.1) / 1000) * 1000;
let expectedDiff = rawRateDiff;
let limitType = '範囲内（10%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
let expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
let actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の10%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■T-017-1【国産商用車】商談をはじめる！');

 //商談をはじめる＞国産商用車
 await page.getByRole('link', { name: '商用車で検索' }).click();
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'タウンエースバン｜商用' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
 await page.locator('[id="2"]').getByRole('cell', { name: 'ＤＸ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-1');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'トヨタ タウンエースバン ＤＸ' })).toBeVisible();
 console.log('・登録車種：トヨタ タウンエースバン ＤＸ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
console.log('・乗換動画編集画面を表示＞国産商用車＞下取参考価格を取得します');

locator5 = page2.locator('#changeTradeInReferencePrice5');
await expect(locator5).toBeVisible();
KaitoriShitadoriArari_Sho = await locator5.inputValue();

// ログに出力
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho);

// 現在のポップアップタブを閉じる
await page2.close();
await page.bringToFront();

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Sho_kijun === 'number'
  ? KaitoriShitadoriArari_Sho_kijun
  : Number(String(KaitoriShitadoriArari_Sho_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Sho === 'number'
  ? KaitoriShitadoriArari_Sho
  : Number(String(KaitoriShitadoriArari_Sho).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.1) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（10%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の10%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


 //商談をはじめる＞輸入車
await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('T-017-1【輸入車】商談をはじめる！');

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'メルセデス・ベンツ' }).click();
 await page.getByRole('link', { name: 'Ａクラス', exact: true }).click();
 await page.getByRole('link', { name: '(R2)' }).click();
 await page.locator('[id="4"]').getByRole('cell', { name: 'Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-1');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'メルセデス・ベンツ Ａクラス Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ' })).toBeVisible();
 console.log('・登録車種：メルセデス・ベンツ Ａクラス Ａ１８０ スタイル ＡＭＧレザーエクスクルーシブパッケージ');
await expect(page.getByText('2020年')).toBeVisible();
 console.log('・年式：2020年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞下取参考価格を保存
console.log('・乗換動画編集画面を表示＞輸入車＞下取参考価格を取得します');

locator5 = page2.locator('#changeTradeInReferencePrice5');
await expect(locator5).toBeVisible();
KaitoriShitadoriArari_Yu = await locator5.inputValue();

// ログに出力
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu);

// 現在のポップアップタブを閉じる
await page2.close();
await page.bringToFront();

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Yu_kijun === 'number'
  ? KaitoriShitadoriArari_Yu_kijun
  : Number(String(KaitoriShitadoriArari_Yu_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Yu === 'number'
  ? KaitoriShitadoriArari_Yu
  : Number(String(KaitoriShitadoriArari_Yu).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.1) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（10%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の10%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B1）アカウント（106110002）をログアウトしました！');


//シナリオ２
 //SG、一般権限（店舗B2）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110004');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）でログインしました！');

await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-2-国産乗用車＞メーカー＞商談をはじめる！');
 console.log('国産乗用車＞メーカー＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産乗用車＞メーカー
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'トヨタ' }).click();
await page.getByRole('link', { name: 'アルファード', exact: true }).click();
await page.getByRole('link', { name: '(R3)' }).click();
await page.locator('[id="2"]').getByRole('cell', { name: '２．５Ｓ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-2');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アルファード ２．５Ｓ' })).toBeVisible();
 console.log('・登録車種：トヨタ アルファード ２．５Ｓ');
await expect(page.getByText('2021年')).toBeVisible();
 console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車、メーカー＞下取参考価格を取得します');

locator_Joyo_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Maker).toBeVisible();
KaitoriShitadoriArari_Joyo_Maker = await locator_Joyo_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Joyo_Maker_kijun = Number(
//  KaitoriShitadoriArari_Joyo_Maker.replace(/[^0-9.-]/g, '')
//);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Joyo_Maker_kijun === 'number'
  ? KaitoriShitadoriArari_Joyo_Maker_kijun
  : Number(String(KaitoriShitadoriArari_Joyo_Maker_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Joyo_Maker === 'number'
  ? KaitoriShitadoriArari_Joyo_Maker
  : Number(String(KaitoriShitadoriArari_Joyo_Maker).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.25) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（25%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の25%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);

await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-1-国産商用車＞メーカー商談をはじめる！');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'キャラバン｜商用' }).click();
 await page.getByRole('link', { name: '(R3)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＤＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-2');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 キャラバン ＤＸ' })).toBeVisible();
 console.log('・登録車種：日産 キャラバン ＤＸ');
await expect(page.getByText('2021年')).toBeVisible();
 console.log('・年式：2021年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー＞下取参考価格を取得します');

locator_Sho_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Maker).toBeVisible();
KaitoriShitadoriArari_Sho_Maker = await locator_Sho_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Maker_kijun に数値変換して代入
//KaitoriShitadoriArari_Sho_Maker_kijun = Number(
//  KaitoriShitadoriArari_Sho_Maker.replace(/[^0-9.-]/g, '')
//);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Sho_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Sho_Maker_kijun === 'number'
  ? KaitoriShitadoriArari_Sho_Maker_kijun
  : Number(String(KaitoriShitadoriArari_Sho_Maker_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Sho_Maker === 'number'
  ? KaitoriShitadoriArari_Sho_Maker
  : Number(String(KaitoriShitadoriArari_Sho_Maker).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.25) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（25%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の25%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);

await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-2-輸入車＞メーカー＞商談をはじめる！');
 console.log('国産商用車＞メーカー＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞輸入車
await page.getByRole('button', { name: '必須 メーカー' }).click();
await page.getByRole('link', { name: 'アウディ' }).click();
await page.getByRole('link', { name: 'オールロードクワトロ', exact: true }).click();
await page.getByRole('link', { name: '(H18)' }).click();
await page.locator('[id="1"]').getByRole('cell', { name: 'オールロードクワトロ' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-2');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ オールロードクワトロ' })).toBeVisible();
 console.log('・登録車種：アウディ オールロードクワトロ');
await expect(page.getByText('2006年')).toBeVisible();
 console.log('・年式：2006年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー＞下取参考価格を取得します');

locator_Yu_Maker = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Maker).toBeVisible();
KaitoriShitadoriArari_Yu_Maker = await locator_Yu_Maker.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Maker);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Yu_Maker_kijun = Number(
//  KaitoriShitadoriArari_Yu_Maker.replace(/[^0-9.-]/g, '')
//);
console.log('【現在お乗りのクルマ】下取参考価格（基準値）】:', KaitoriShitadoriArari_Yu_Maker_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Yu_Maker_kijun === 'number'
  ? KaitoriShitadoriArari_Yu_Maker_kijun
  : Number(String(KaitoriShitadoriArari_Yu_Maker_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Yu_Maker === 'number'
  ? KaitoriShitadoriArari_Yu_Maker
  : Number(String(KaitoriShitadoriArari_Yu_Maker).replace(/[^0-9.-]/g, ''));

// 2. 基準値の25%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 25%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.25) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（25%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入し、マイナスの場合は0円にする
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;
let isZeroFloored = false;
if (expectedPrice < 0) {
  expectedPrice = 0;
  isZeroFloored = true;
}

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の25%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円${isZeroFloored ? ' （マイナス値のため0円補正）' : ''}`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  const okReason = isZeroFloored
    ? 'マイナス値のため下限 0 円に補正されています'
    : `${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています`;
  console.log(`【判定結果】: ⭕ OK（${okReason}）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般権限（店舗B2）アカウント（106110004）をログアウトしました！');


//■シナリオ３　走行加減算値「200%」＞（乗用車）基準値+5000km
  console.log('・■シナリオT-017-3＞買取下取粗利設定値を50％、減額幅：50000～300000円設定で登録');
  //SG、店長権限（グループ）権限でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110002');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（グループ）アカウント（106110002）でログインしました！');


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-3-国産乗用車＞メーカー、車種＞商談をはじめる！');
 console.log('国産乗用車＞メーカー、車種＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産乗用車＞メーカー、車種
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'アクア' }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
 await page.locator('[id="5"]').getByRole('cell', { name: 'Ｘ', exact: true }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-3');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アクア Ｘ' })).toBeVisible();
 console.log('・登録車種：トヨタ アクア Ｘ');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車＞メーカー＞車種＞下取参考価格を取得します');

locator_Joyo_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Shashu).toBeVisible();
KaitoriShitadoriArari_Joyo_Shashu = await locator_Joyo_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Joyo_Shashu_kijun = Number(
//  KaitoriShitadoriArari_Joyo_Shashu.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Joyo_Shashu_kijun === 'number'
  ? KaitoriShitadoriArari_Joyo_Shashu_kijun
  : Number(String(KaitoriShitadoriArari_Joyo_Shashu_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Joyo_Shashu === 'number'
  ? KaitoriShitadoriArari_Joyo_Shashu
  : Number(String(KaitoriShitadoriArari_Joyo_Shashu).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.50) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（50%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の50%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-3-国産商用車＞メーカー、車種＞商談をはじめる！');
 console.log('国産商用車＞メーカー、車種＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＧＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-3');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 ＮＶ２００バネットバン ＧＸ' })).toBeVisible();
 console.log('・登録車種：日産 ＮＶ２００バネットバン ＧＸ');
await expect(page.getByText('2024年')).toBeVisible();
 console.log('・年式：2024年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー、車種＞下取参考価格を取得します');

locator_Sho_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Shashu).toBeVisible();
KaitoriShitadoriArari_Sho_Shashu = await locator_Sho_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Shashu_kijun に数値変換して代入
//KaitoriShitadoriArari_Sho_Shashu_kijun = Number(
//  KaitoriShitadoriArari_Sho_Shashu.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Sho_Shashu_kijun === 'number'
  ? KaitoriShitadoriArari_Sho_Shashu_kijun
  : Number(String(KaitoriShitadoriArari_Sho_Shashu_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Sho_Shashu === 'number'
  ? KaitoriShitadoriArari_Sho_Shashu
  : Number(String(KaitoriShitadoriArari_Sho_Shashu).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.50) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（50%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の50%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-3-輸入車＞メーカー、車種＞商談をはじめる！');
 console.log('輸入車＞メーカー、車種＞基準となる下取参考価格を登録する');
 //★商談をはじめる＞輸入車

 await page.getByRole('button', { name: '必須 メーカー' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'アウディ' }).click();
 await page.getByRole('link', { name: 'Ａ３', exact: true }).click();
 await page.getByRole('link', { name: '(R6)' }).click();
 await page.locator('[id="1"]').getByRole('cell', { name: 'スポーツバック３０ＴＦＳＩアドバンスド' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-3');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー、車種');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド' })).toBeVisible();
 console.log('・登録車種：アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド');
await expect(page.getByText('2024年')).toBeVisible();
 console.log('・年式：2024年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー、車種＞下取参考価格を取得します');

locator_Yu_Shashu = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Shashu).toBeVisible();
KaitoriShitadoriArari_Yu_Shashu = await locator_Yu_Shashu.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Shashu);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Yu_Shashu_kijun = Number(
//  KaitoriShitadoriArari_Yu_Shashu.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Yu_Shashu_kijun === 'number'
  ? KaitoriShitadoriArari_Yu_Shashu_kijun
  : Number(String(KaitoriShitadoriArari_Yu_Shashu_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Yu_Shashu === 'number'
  ? KaitoriShitadoriArari_Yu_Shashu
  : Number(String(KaitoriShitadoriArari_Yu_Shashu).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 25%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.50) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（50%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の50%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);

await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・一般（店舗B1）アカウント（106110002）をログアウトしました！');


//■シナリオ４
  console.log('・■シナリオT-017-4＞買取下取粗利設定値を75％、減額幅：50000～300000円設定で登録');
  //SG、店長権限（店舗B3）でログインする
 await page.getByRole('textbox', { name: 'スタッフID' }).click();
 await page.getByRole('textbox', { name: 'スタッフID' }).fill('106110003');
 await page.getByRole('textbox', { name: 'パスワード' }).click();
 await page.getByRole('textbox', { name: 'パスワード' }).fill('ABcd1234');
 await page.getByRole('button', { name: 'ログイン' }).click();

 console.log('・店長権限（店舗B3）アカウント（106110003）でログインしました！');

await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-4-国産乗用車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('国産乗用車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');
 //★商談をはじめる＞国産乗用車＞メーカー、車種、年式
 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'トヨタ' }).click();
 await page.getByRole('link', { name: 'アクア' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
 await page.locator('[id="4"]').getByRole('cell', { name: 'Ｘ', exact: true }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-4');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産乗用車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();

//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');


await expect(page.getByRole('heading', { name: 'トヨタ アクア Ｘ' })).toBeVisible();
 console.log('・登録車種：トヨタ アクア Ｘ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産乗用車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産乗用車＞メーカー、車種、年式＞下取参考価格を取得します');

locator_Joyo_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Joyo_Nen).toBeVisible();
KaitoriShitadoriArari_Joyo_Nen = await locator_Joyo_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Joyo_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Joyo_Nen_kijun = Number(
//  KaitoriShitadoriArari_Joyo_Nen.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Joyo_Nen_kijun === 'number'
  ? KaitoriShitadoriArari_Joyo_Nen_kijun
  : Number(String(KaitoriShitadoriArari_Joyo_Nen_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Joyo_Nen === 'number'
  ? KaitoriShitadoriArari_Joyo_Nen
  : Number(String(KaitoriShitadoriArari_Joyo_Nen).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.75) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（75%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の75%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);



await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-4-国産商用車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('国産商用車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞国産商用車＞メーカー
 await page.getByRole('link', { name: '商用車で検索' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: '日産' }).click();
 await page.getByRole('link', { name: 'ＮＶ２００バネットバン｜商用' }).click();
 await page.getByRole('link', { name: '(R5)' }).click();
// 3分（180,000ミリ秒）待機してクリック
await page.getByRole('cell', { name: 'ＧＸ' }).first().click({ timeout: 180000 });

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-4');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('国産商用車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: '日産 ＮＶ２００バネットバン ＧＸ' })).toBeVisible();
 console.log('・登録車種：日産 ＮＶ２００バネットバン ＧＸ');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//国産商用車＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞国産商用車＞メーカー、車種、年式＞下取参考価格を取得します');

locator_Sho_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Sho_Nen).toBeVisible();
KaitoriShitadoriArari_Sho_Nen = await locator_Sho_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Sho_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_Nen_kijun に数値変換して代入
//KaitoriShitadoriArari_Sho_Nen_kijun = Number(
//  KaitoriShitadoriArari_Sho_Nen.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_Nen_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Sho_Nen_kijun === 'number'
  ? KaitoriShitadoriArari_Sho_Nen_kijun
  : Number(String(KaitoriShitadoriArari_Sho_Nen_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Sho_Nen === 'number'
  ? KaitoriShitadoriArari_Sho_Nen
  : Number(String(KaitoriShitadoriArari_Sho_Nen).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 10%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.75) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（75%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の75%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: '商談をはじめる' }).click();
 console.log('■シナリオT-017-4-輸入車＞メーカー、車種、年式＞商談をはじめる！');
 console.log('輸入車＞メーカー、車種、年式＞基準となる下取参考価格を登録する');

 //★商談をはじめる＞輸入車

 await page.getByRole('button', { name: '必須 メーカー' }).click();

 await page.getByRole('button', { name: '必須 メーカー' }).click();
 await page.getByRole('link', { name: 'アウディ' }).click();
 await page.getByRole('link', { name: 'Ａ３', exact: true }).click();
 await page.getByRole('link', { name: '(R5)' }).first().click();
 await page.locator('[id="3"]').getByRole('cell', { name: 'スポーツバック３０ＴＦＳＩアドバンスド' }).click();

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
await page.getByRole('textbox', { name: '必須 氏名' }).fill('シナリオT-017-4');
await page.getByRole('textbox', { name: '必須 氏名' }).press('Tab');
await page.getByRole('textbox', { name: '名', exact: true }).fill('輸入車＞メーカー、車種、年式');
await page.getByRole('textbox', { name: '名', exact: true }).press('Enter');
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'この内容で登録する' }).click();


//乗換動画＞現在お乗りのクルマ＞下取参考価格表示確認
await page.waitForLoadState('networkidle');
page1Promise = page.waitForEvent('popup');

await expect(page.getByRole('heading', { name: 'アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド' })).toBeVisible();
 console.log('・登録車種：アウディ Ａ３ スポーツバック３０ＴＦＳＩアドバンスド');
await expect(page.getByText('2023年')).toBeVisible();
 console.log('・年式：2023年');

await page.getByRole('link', { name: '乗換動画' }).click();
await page.waitForLoadState('networkidle');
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

//輸入車＞メーカー＞下取参考価格を保存
 console.log('・乗換動画編集画面を表示＞輸入車＞メーカー、車種、年式＞下取参考価格を取得します');

locator_Yu_Nen = page2.locator('#changeTradeInReferencePrice5');
await expect(locator_Yu_Nen).toBeVisible();
KaitoriShitadoriArari_Yu_Nen = await locator_Yu_Nen.inputValue();

// 1. カンマや「¥」「円」、空白を除去して数値に変換
//shitadoriPrice5 = Number(
//  KaitoriShitadoriArari_Sho.replace(/[^0-9.-]/g, '')
//);

// 2. ログに出力して中身と型を確認
console.log('【現在お乗りのクルマ】下取参考価格:', KaitoriShitadoriArari_Yu_Nen);
//console.log('【5年】数値変換後:', shitadoriPrice5, '型:', typeof shitadoriPrice5);

// 直接 KaitoriShitadoriArari_Sho_kijun に数値変換して代入
//KaitoriShitadoriArari_Yu_Nen_kijun = Number(
//  KaitoriShitadoriArari_Yu_Nen.replace(/[^0-9.-]/g, '')
//);
//console.log('【5年】下取参考価格（基準値）】:', KaitoriShitadoriArari_Joyo_kijun);

// 現在のポップアップタブを閉じる
await page2.close();
// 閉じた後は、元の画面（page）に対して操作を続行できます
await page.bringToFront() // 必要に応じて元のタブを最前面にフォーカス;

// 1. 数値化
kijun = typeof KaitoriShitadoriArari_Yu_Nen_kijun === 'number'
  ? KaitoriShitadoriArari_Yu_Nen_kijun
  : Number(String(KaitoriShitadoriArari_Yu_Nen_kijun).replace(/[^0-9.-]/g, ''));

current = typeof KaitoriShitadoriArari_Yu_Nen === 'number'
  ? KaitoriShitadoriArari_Yu_Nen
  : Number(String(KaitoriShitadoriArari_Yu_Nen).replace(/[^0-9.-]/g, ''));

// 2. 基準値の10%およびリミッター（下限50,000円〜上限300,000円）の計算
// ★ 25%の計算値を千円単位で四捨五入
rawRateDiff = Math.round((kijun * 0.75) / 1000) * 1000;
expectedDiff = rawRateDiff;
limitType = '範囲内（75%そのまま）';

if (rawRateDiff > 300000) {
  expectedDiff = 300000;
  limitType = '上限超過（最大300,000円引き適用）';
} else if (rawRateDiff < 50000) {
  expectedDiff = 50000;
  limitType = '下限未満（最小50,000円引き適用）';
}

// 期待される下取価格（基準値 - 適用される差額）
// ★ 最終的な計算結果も千円単位で確実に四捨五入
expectedPrice = Math.round((kijun - expectedDiff) / 1000) * 1000;

// 実際の差額（基準値 - 今回値）
actualDiff = kijun - current;

// 3. 金額と差額のログ出力
console.log('--------------------------------------------------');
console.log(`【下取参考価格（基準値）】: ${kijun.toLocaleString()} 円`);
console.log(`【下取参考価格（今回値）】: ${current.toLocaleString()} 円`);
console.log(`【基準値の75%計算値】       : ${rawRateDiff.toLocaleString()} 円 （千円四捨五入 / ${limitType}）`);
console.log(`【適用されるべき差額】       : -${expectedDiff.toLocaleString()} 円`);
console.log(`【実際の差額】               : -${actualDiff.toLocaleString()} 円`);
console.log(`【期待される表示価格】       : ${expectedPrice.toLocaleString()} 円`);

// 4. 判定（期待値と今回値が一致していれば OK / 違っていれば NG）
if (current === expectedPrice) {
  console.log(`【判定結果】: ⭕ OK（${limitType} で正しく -${expectedDiff.toLocaleString()} 円引かれています）`);
} else {
  console.log(`【判定結果】: ❌ NG（期待値: ${expectedPrice.toLocaleString()} 円 / 実際: ${current.toLocaleString()} 円）`);
}
console.log('--------------------------------------------------');

// 5. テスト自動検証（期待値と一致することを確認）
expect(current).toBe(expectedPrice);


await page.getByRole('link', { name: 'ログアウト' }).click();
 console.log('・店長権限（店舗B3）アカウント（106110003）をログアウトしました！');


 });