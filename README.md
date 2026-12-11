# 財務スコープ

決算書の数値をもとに、財政状態の変化や確認ポイントを整理するブラウザー型の財務分析ツールです。

## 起動

`index.html` をブラウザーで開きます。インストールや外部サービスへのアカウント登録は不要です。GitHub Pages から公開する場合も、静的ファイルとして動作します。

## GitHub Pages

リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。以後、`main` ブランチのアプリまたは設計書が更新されると、Pagesへ自動デプロイします。デプロイ先は `https://libertyyoshida-sudo.github.io/financial/` です。

## 主な機能

- 会社ごとの複数期データ管理
- B/S、P/L、C/Fの手入力
- 流動比率、当座比率、現金比率、純資産比率、負債比率、固定比率、固定長期適合率、利益率、利息カバー倍率、営業CFによる返済年数などの計算
- 期別推移、貸借一致の確認、参考基準による確認ポイントの表示
- CSVテンプレート出力、CSV取込・出力
- 印刷およびPDF保存に対応したレポート

## データの保存

通常モードの入力値はブラウザーの `localStorage` に保存します。共有端末や同一オリジンの別のページとの分離が必要な場合は、サイドバーの「保存せずに使う」を選んでください。一時利用モードは既存の保存データを読み込まず、再読み込みやタブを閉じると入力内容が消えます。必要なデータはCSVなどに書き出せます。未公表のデータを継続的に扱う場合は、専用オリジンでの運用を想定しています。チャットの音声入力はブラウザーの設定により外部の音声認識サービスを使います。

初期表示は「しずく旅館（デモ）」という架空のサンプルデータです。実在企業の決算値ではありません。

## CSV列

`period,months,unit,basis,industry,currentAssets,cash,receivables,shortInvestments,inventory,fixedAssets,totalAssets,currentLiabilities,shortBorrowings,currentLongDebt,fixedLiabilities,longBorrowings,bonds,totalLiabilities,equity,sales,grossProfit,operatingIncome,ordinaryIncome,netIncome,interestExpense,interestIncome,operatingCF`

金額項目は選択した単位で入力します。`period` は `YYYY-MM-DD`、`months` は会計期間月数、`unit` は `円`・`千円`・`百万円`、`basis` は `個別`・`連結` です。

## 注意事項

本ツールは入力値の整理と参考分析を支援するもので、信用格付け、融資審査、税務・会計上の結論、将来の返済可能性を判定・保証しません。指標の解釈には業種、季節性、会計方針、資金調達環境などを考慮してください。詳細な要件と計算定義は [財務分析ソフト設計書](financial-analysis-design.md) を参照してください。

## 素材と出典

案内役と画面挿絵は本アプリ用に生成しました。会計・税務の解説は研修資料『AIで学ぶ会計と経営』の該当ページと、各画面に記載した公式資料を参照しています。最新の補助金公募はJグランツの公式サイトを参照してください。取得データの再配信は利用条件の確認まで停止しています。
