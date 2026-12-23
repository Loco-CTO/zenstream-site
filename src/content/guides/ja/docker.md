---
title: "Docker Compose での導入"
description: "Linux amd64 と Compose 2.24.4 以降を使用します。"
sourceHash: "1e5829ea9bab92a5418896e9e9ac2a27fcd617f8fc819121ee71d2511b495e72"
---

## 手順

1.13 の安定版が公開されたら [Docker 配布ページ](/download/docker) から compose.server.yaml を専用フォルダーに保存します。ソース一式や別の Web サーバーは不要です。非公開の .env に既存のメディアフォルダー LIBRARY_PATH と書き込み可能な別の METADATA_PATH を絶対パスで指定します。新規導入時のみ openssl rand -hex 32 で SECRET_KEY を生成してください。

## 確認事項

同じ場所で `docker compose -f compose.server.yaml config --quiet` を実行し、続けて `docker compose -f compose.server.yaml up -d --wait` で起動します。http://127.0.0.1:9086/admin/ で METADATA_PATH 内の .zenstream-setup-code を入力し、管理者を作成して /media を追加します。更新時にコードを求められたら停止し、[復元手順](/docs/maintenance) を確認してください。

日本語の要約です。詳しい手順は言語メニューで英語を選択してください。
