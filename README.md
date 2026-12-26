# 迷宮航路 / MAZE RUN

自動生成の迷路を緑の探索者で攻略して、出口までの時間と歩数を計測します。難度3段階、同じ迷路の再挑戦、難度別の自己ベストがあります。

## 遊び方
矢印キー・WASD・画面の方向ボタンで移動します。

難度を変更すると即座に新しい迷路を開始します。同じ迷路を再挑戦する場合は難度と盤面を保持します。

## ローカルで遊ぶ
`index.html` をブラウザーで開きます。ビルド・サーバー・追加ライブラリは不要です。

## GitHub Pages
Settings → Pages → Build and deployment → Source を Deploy from a branch に設定し、ブランチ `main`、フォルダー `/(root)` を選択して保存してください。公開先は通常 https://sagak-dev.github.io/01-6/ です。Pagesはこのコミットでは設定・公開していません。

外部素材・通信・広告・音楽はありません。自己ベストはブラウザーの localStorage に保存します。

## 回帰テスト（開発者向け）
Node.js を使用します。ルートディレクトリで次のコマンドを実行してください。

```sh
npm install --no-save --no-package-lock playwright
npx playwright install webkit
node tests/browser-regression.cjs
```

ローカルの一時HTTPサーバーを起動し、320px、375px、横向き、PC画面で実ブラウザーの操作とレイアウトを検証します。ゲーム本体にライブラリは不要です。
