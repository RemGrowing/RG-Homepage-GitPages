# RG Project Website (GitHub Pages)

このディレクトリはGitHub Pagesで公開できる静的サイトです。PHPテンプレートで生成したHTML、CSS、JavaScript、画像、サブページをリポジトリ直下に配置しています。

## GitHubにアップロード

このディレクトリの内容をGitHubリポジトリのルートへアップロードして、`main` ブランチへpushしてください。含まれている `.github/workflows/pages.yml` がGitHub Actionsで自動デプロイします。

初回のみ、GitHubリポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選んでください。次のpushまたはActionsタブから `Deploy static site to GitHub Pages` を実行すると公開されます。

## ページ構成

- `index.html` — ホーム
- `works.html` — 全作品
- `tools.html` — 全ツール
- `tools/perspective_remaker/perspective_remaker.html` — Perspective Remaker
- `works-pages/RG-SingingAI/index.html` — RG-SingingAI紹介
- `assets/` — 共通スタイル、スクリプト、画像

PHPファイル、サーバーログ、元の非公開データセットは公開ディレクトリに含めていません。作品とツールのカード、画像ギャラリーはHTMLとして生成済みです。サイト内リンクはリポジトリのサブパスでも動作する相対パスです。

