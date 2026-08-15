# GitHub Pages 公開手順

このリポジトリは、`main` ブランチへ変更が入ると GitHub Actions で Next.js を静的 HTML に変換し、GitHub Pages へ公開します。

## 最初の1回だけ行う設定

1. GitHub で `maemika/connen-cushion` を開きます。
2. 上部の **Settings** を開きます。
3. 左側の **Pages** を開きます。
4. **Build and deployment** の **Source** で **GitHub Actions** を選びます。
5. 上部の **Actions** を開きます。
6. 左側で **Deploy Next.js site to Pages** を選びます。
7. **Run workflow**、続けて緑色の **Run workflow** を押します。
8. 実行結果が緑色のチェックになるまで待ちます。
9. `https://maemika.github.io/connen-cushion/` を開きます。

以後は `main` ブランチを更新するたびに自動で再公開されます。

## うまく表示されない場合

- Actions の実行が赤い場合は、その実行を開いて失敗した項目を確認します。
- Pages の Source が **Deploy from a branch** のままなら、**GitHub Actions** に変更します。
- 公開直後に古いページが見える場合は、数分待ってから再読み込みします。
