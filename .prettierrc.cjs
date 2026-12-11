module.exports = {
  // Astro用プラグイン
  plugins: ['prettier-plugin-astro'],

  // JavaScriptの文字列はシングルクォーテーション
  singleQuote: true,
  jsxSingleQuote: false,
  semi: true,

  // インデントはスペース2つ
  tabWidth: 2,

  // タブではなくスペースを使用
  useTabs: false,

  // 改行コードはLF
  endOfLine: 'lf',

  // 1行あたりの最大文字数
  printWidth: 100,

  // Markdownの折り返しは自動変更しない
  proseWrap: 'preserve',
};

// ----------------------------------------
// VSCode側の設定
// ----------------------------------------
// .vscode/settings.json で以下を設定する
// ・インデント：スペース2つ
// ・タブ：使用しない
// ・保存時：自動フォーマット
// ・改行コード：LF
//
// {
//   "editor.insertSpaces": true,
//   "editor.tabSize": 2,
//   "editor.detectIndentation": false,
//   "editor.formatOnSave": true,
//   "editor.defaultFormatter": "esbenp.prettier-vscode",
//   "files.eol": "\n"
// }
//
// ----------------------------------------
// Prettierのインストール
// ----------------------------------------
//
// Prettier本体にはAstroファイルの解析機能がないため、
// Astro用プラグインもインストールする
//
// npm install -D prettier prettier-plugin-astro
//
// ----------------------------------------
// 既存ファイルの一括整形
// ----------------------------------------
//
// プロジェクトルートでチェック。実行
// npx prettier --check "src/**/*.{astro,js,ts,jsx,tsx,css,json}"
// npx prettier --write "src/**/*.{astro,js,ts,jsx,tsx,css,json}"
//
// ----------------------------------------
// ファイル形式について
// ----------------------------------------
//
// .prettierrc       : JSON形式（コメント不可）
// .prettierrc.cjs   : JavaScript形式（コメント可能）
//
// コメントを残したい場合は .prettierrc.cjs を使用する
