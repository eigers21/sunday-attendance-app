# GitHub 連携手順 (Git未インストールの場合)

現在、お使いのパソコンに **Git (ギット)** というツールが入っていないようです。
GitHubを使うには、まずGitをインストールするか、ブラウザから直接アップロードする方法があります。

## 方法A: Gitをインストールして使う (推奨)

### 1. Gitのインストール
1.  [Git for Windows](https://git-scm.com/download/win) にアクセスし、「**Click here to download**」をクリックしてインストーラーをダウンロードします。
2.  ダウンロードしたファイルを実行し、画面の指示に従って「Next」を押し続けてインストールを完了してください（設定はデフォルトのままでOKです）。
3.  インストール後、念のためパソコンを再起動するか、ターミナルを再起動してください。

### 2. GitHubリポジトリの作成
1.  [GitHub](https://github.com) にログインします。
2.  右上の「+」アイコン →「**New repository**」を選択。
3.  Repository name に `sunday-attendance-app` と入力。
4.  「**Create repository**」をクリック。

### 3. コードのアップロード
Gitをインストールした後、以下のコマンドを「PowerShell（パワーシェル）」で実行します。

**【PowerShellの開き方】**
1.  このフォルダ (`syukketuhyou`) を開いているエクスプローラー（フォルダの画面）のアドレスバー（上の `C:\Users\...` と書いてある場所）をクリックします。
2.  そこに `powershell` と入力して Enter キーを押します。
3.  青い画面（または黒い画面）が出てくれば成功です。これが PowerShell です。

画面が開いたら、以下のコマンドを1行ずつコピー＆ペーストして Enter キーを押してください。

# 2. 初期設定 (最初の1回だけ)
git config --global user.name "あなたのGitHubユーザー名"
git config --global user.email "あなたのメールアドレス"

# 3. アップロード準備
git init
git add .
git commit -m "Initial commit"
git branch -M main

# 4. GitHubと連携 (URLは自分のものに変えてください)
git remote add origin https://github.com/ユーザー名/sunday-attendance-app.git

# 5. アップロード
git push -u origin main
```

---

## 方法B: ブラウザから手動でアップロード (かんたん)

コマンドを使いたくない場合は、以下の手順でも可能です。

1.  GitHubでリポジトリを作成します（上記「2. GitHubリポジトリの作成」と同じ）。
2.  作成後の画面で、「**uploading an existing file**」というリンクを探してクリックします。
3.  このフォルダ (`syukketuhyou`) にある以下のファイルを、ブラウザの画面にドラッグ＆ドロップします：
    *   `index.html`
    *   `code.gs`
    *   `docs` フォルダ (中身ごと)
    *   `GITHUB_SETUP.md` (このファイル)
4.  画面下の「**Commit changes**」ボタンを押します。

これでGitHub上にコードが保存されます！
