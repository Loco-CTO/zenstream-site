---
title: "ソースからの起動"
description: "開発者向けの手動導入です。"
sourceHash: "73d4d7e81b0cdb50ecdcb73a4c2c1b52f02b783bee1be9e4b53bef6a124fa341"
---

## ソースを準備する

Git、Python 3.14、Node.js 24 以降、ffprobe を含む FFmpeg をインストールし、端末で次のコマンドを実行します。

```sh
git clone https://github.com/Loco-CTO/zenstream-orchestrator.git
cd zenstream-orchestrator
npm --prefix frontend ci --ignore-scripts --no-audit --no-fund
npm --prefix frontend run build
python -m venv .venv
```

## Python を設定する

PowerShell では .venv\Scripts\Activate.ps1、Bash では source .venv/bin/activate で仮想環境を有効にします。.env.example を .env にコピーし、固有の SECRET_KEY、書き込み可能なメタデータフォルダー、ORCHESTRATOR_PORT=9088 を指定します。既存の環境では元の鍵を維持してください。[設定の詳細](/docs/configuration)も確認してください。

```sh
python -m pip install -r requirements.txt
python orchestrator/init.py
```

## 起動を確認する

http://127.0.0.1:9088/admin/ を開きます。1.13 の新規環境ではメタデータフォルダーにある非公開の初期設定コードを使い、既存の環境では以前の認証情報を使います。[ライブラリを追加](/docs/library)してください。API が応答しても管理画面に 503 が表示される場合は、このソースディレクトリでフロントエンドのビルドが完了したか確認してください。
