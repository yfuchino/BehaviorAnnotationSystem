# GitHub へのアップロード手順（BehaviorAnnotationSystem）

このドキュメントは、BehaviorAnnotationSystem プロジェクトを GitHub にアップロードした際の手順を記録しています。

---

## 前提条件

- **Git がインストール済み**: https://git-scm.com/
- **GitHub アカウント作成済み**: https://github.com
- **PowerShell 5.1 以上**（Windows の場合）

---

## ステップ 1: GitHub でリポジトリを作成

### 1.1 GitHub にログイン
- https://github.com にアクセス

### 1.2 新規リポジトリを作成
1. 右上の `+` アイコン → `New repository` をクリック
2. 以下の設定を行う:
   - **Repository name**: `BehaviorAnnotationSystem`
   - **Description**: `Lightweight single-file behavior annotation system`
   - **Visibility**: `Public` または `Private` を選択
   - **Add a README file**: チェック不要（ローカルファイルあり）
   - **Add .gitignore**: `None` を選択（ローカルファイルあり）
   - **Choose a license**: `MIT License` を選択（推奨、ローカルファイルあり）
3. `Create repository` をクリック

### 1.3 リポジトリ URL をコピー
- 作成後、`<> Code` ボタン → HTTPS URL をコピー
- 例: `https://github.com/yfuchino/BehaviorAnnotationSystem.git`

---

## ステップ 2: Git ユーザー情報を設定

PowerShell で以下を実行:

```powershell
git config --global user.email "your_email@example.com"
git config --global user.name "Your Name"
```

**例:**
```powershell
git config --global user.email "user@example.com"
git config --global user.name "Fuchino"
```

### 確認（オプション）:
```powershell
git config --global user.email
git config --global user.name
```

---

## ステップ 3: ローカルで Git リポジトリを初期化

PowerShell で以下を実行:

```powershell
# プロジェクトフォルダに移動
cd e:\OneDrive\applications\BehaviorCoding

# Git リポジトリを初期化
git init

# すべてのファイルをステージング
git add .

# 初回コミット
git commit -m "Initial commit: Add BAS application with documentation"
```

### 出力例:
```
Initialized empty Git repository in E:/OneDrive/applications/BehaviorCoding/.git/
[master (root-commit) 9e256a3] Initial commit: Add BAS application with documentation
 7 files changed, 1710 insertions(+)
 create mode 100644 .github/copilot-instructions.md
 create mode 100644 .gitignore
 create mode 100644 CHANGELOG.md
 create mode 100644 CONTRIBUTING.md
 create mode 100644 LICENSE
 create mode 100644 README.md
 create mode 100644 bas.html
```

---

## ステップ 4: ブランチ名を main に変更

```powershell
git branch -M main
```

---

## ステップ 5: リモートリポジトリを追加

```powershell
git remote add origin https://github.com/yfuchino/BehaviorAnnotationSystem.git
```

> **注意**: URL は ステップ 1.3 でコピーしたものに置き換えてください

---

## ステップ 6: GitHub にプッシュ

```powershell
git push -u origin main
```

### 出力例:
```
Enumerating objects: 10, done.
Counting objects: 100% (10/10), done.
Delta compression using up to 40 threads
Compressing objects: 100% (10/1, done.
Writing objects: 100% (10/10), 20.54 KiB | 2.93 MiB/s, done.
Total 10 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/yfuchino/BehaviorAnnotationSystem.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

---

## ステップ 7: GitHub で確認

GitHub のリポジトリページを開いて、以下が表示されることを確認:

✅ すべてのファイル:
- `.gitignore`
- `README.md` （リポジトリホームに自動表示）
- `LICENSE` （GitHub サイドバーに表示）
- `CONTRIBUTING.md`
- `CHANGELOG.md`
- `bas.html`

✅ **リポジトリ情報**:
- Owner: `yfuchino`
- Repository: `BehaviorAnnotationSystem`
- Branch: `main`
- License: MIT

---

## 今後の更新手順

ローカルでファイルを修正した場合:

```powershell
# プロジェクトフォルダに移動
cd e:\OneDrive\applications\BehaviorCoding

# 変更をステージング
git add .

# コミット（メッセージは変更内容を簡潔に）
git commit -m "Fix: description of changes"

# GitHub にプッシュ
git push origin main
```

### コミットメッセージの例:
- `Fix: vertical alignment of control rows`
- `Add: sample JSON files for documentation`
- `Docs: improve CONTRIBUTING.md clarity`
- `Refactor: optimize CSS layout`

---

## トラブルシューティング

### Q: `git: command not found`
**A**: Git がインストールされていません
- インストール: https://git-scm.com/

### Q: `Author identity unknown` エラー
**A**: Git ユーザー情報が未設定
- ステップ 2 を実行してください

### Q: 認証エラー（`fatal: Authentication failed`）
**A**: GitHub 認証が必要
- **Personal Access Token** を使用（推奨）:
  1. GitHub Settings → Developer settings → Personal access tokens
  2. `Generate new token` をクリック
  3. Scopes: `repo` にチェック
  4. トークンをコピー
  5. PowerShell でプッシュ時、パスワード欄にトークンを貼り付け

- **SSH キー** を使用（上級者向け）:
  1. `ssh-keygen -t ed25519 -C "your_email@example.com"` で鍵を生成
  2. GitHub Settings → SSH and GPG keys → New SSH key
  3. 公開鍵を登録
  4. リモート URL を変更: `git remote set-url origin git@github.com:yfuchino/BehaviorAnnotationSystem.git`

### Q: ファイルが GitHub に反映されない
**A**: プッシュが完了していない可能性
- `git status` で確認
- `git log` でコミット履歴を確認
- `git push origin main` でプッシュ

### Q: CRLF/LF の警告が出た
**A**: Windows と Unix の行末の違い（無視可能）
- `git config --global core.autocrlf true` で自動変換可能

---

## まとめ

```powershell
# 簡潔な実行順序
cd e:\OneDrive\applications\BehaviorCoding
git init
git add .
git commit -m "Initial commit: Add BAS application with documentation"
git branch -M main
git remote add origin https://github.com/yfuchino/BehaviorAnnotationSystem.git
git push -u origin main
```

---

**記録日**: 2025年11月25日
**プロジェクト**: BehaviorAnnotationSystem
**リポジトリ**: https://github.com/yfuchino/BehaviorAnnotationSystem
