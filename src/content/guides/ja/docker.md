---
title: "Docker Compose での導入"
description: "Linux amd64 と Compose 2.24.4 以降を使用します。"
sourceHash: "1e5829ea9bab92a5418896e9e9ac2a27fcd617f8fc819121ee71d2511b495e72"
---

## 準備

Linux amd64 と Docker Compose 2.24.4 以降を用意します。1.13 の[配布ページ](/download/docker)で compose.server.yaml と対応する両方のイメージが利用可能になったことを確認し、専用フォルダーにファイルを保存します。ソースの取得、Web の別途ビルド、ゲートウェイの手動構築は不要です。

## 既存環境を保護する

更新の場合は[バックアップと復元](/docs/maintenance)に従って旧サービスを停止し、データベースの関連ファイル、隠しファイル、画像を含むメタデータ全体と元の秘密鍵、環境設定、プロキシ設定、旧イメージのバージョンを保存します。コンテナ内のメディアパスと公開 URL を変更せず、同じデータベースを複数のサーバーで開かないでください。

## 起動する

既存のメディアフォルダーと、書き込み可能な別のメタデータフォルダーを用意します。非公開の .env にそれぞれ LIBRARY_PATH と METADATA_PATH を絶対パスで設定します。SECRET_KEY には元の秘密鍵を設定します。新規の場合に限り openssl rand -hex 32 で生成します。

~~~sh
docker compose -f compose.server.yaml config --quiet
docker compose -f compose.server.yaml pull
docker compose -f compose.server.yaml up -d --wait
~~~

ホストで http://127.0.0.1:9086/admin/ を開きます。新規の場合はホストのメタデータフォルダーにある .zenstream-setup-code の一時コードを入力します。管理者を作成し、/media またはその下のフォルダーを追加します。[プロバイダー設定](/docs/metadata)は後から変更できます。視聴者を招待して / を開きます。更新で初期設定を求められた場合は直ちに停止し、マウント先を確認してください。

## 接続できない場合

既定ではホスト内からのみ接続できます。外部公開には信頼できるプロキシと HTTPS を使用してください。docker compose -f compose.server.yaml logs でポートの競合、フォルダー権限、イメージの取得状況を確認します。ログは公開しないでください。復元時は新しい書き込みを別に退避し、以前のデータとイメージを一緒に戻します。
