# service

Futari のバックエンド（Hono on Node.js）です。

## 起動

```bash
pnpm install
cp .env.example .env   # 必要に応じて編集
pnpm dev
```

- 既定の URL は `http://localhost:3100` です。
- 環境変数 `FUTARI_SERVICE_URL` で URL を変えられます。ポートは URL から決まります。

```bash
FUTARI_SERVICE_URL=http://localhost:4000 pnpm dev
```

| スクリプト   | 内容                                 |
| ------------ | ------------------------------------ |
| `pnpm dev`   | tsx で起動（ファイル変更で再起動）   |
| `pnpm build` | tsdown で `dist/index.js` にバンドル |
| `pnpm start` | ビルド後の `dist/index.js` を起動    |

## ディレクトリ構成

```
apps/service/
├── .env.example                 # 環境変数の例（コミット対象）
└── src/
    ├── index.ts                 # 起動処理（URL からポートを決めて serve）
    ├── app.ts                   # Hono アプリ本体（ミドルウェアとルートの登録）
    ├── presentation/            # HTTP の入口
    │   ├── health.ts            # GET /health
    │   └── places.ts            # GET /places?q=...
    ├── application/             # ユースケース（処理の手順）
    │   └── search-places.ts     # 場所を検索する
    ├── domain/                  # エンティティとルール（未作成・追加予定）
    └── infrastructure/
        └── prisma/              # Prisma（PostgreSQL）の設定とスキーマ（contract.prisma）
```

`domain/` は、中身ができたときに作成します。

## データベース（Prisma / PostgreSQL）

- 接続先は `.env` の `DATABASE_URL` に書きます（例は `.env.example`）。PostgreSQL 15 以上が必要です。
- スキーマは `src/infrastructure/prisma/contract.prisma` に書きます。
- スキーマを変えたら `pnpm contract:emit` で `contract.json` と `contract.d.ts` を生成します。
- 生成された `src/infrastructure/prisma/db.ts` の `db` を、infrastructure 経由で使います。

## アーキテクチャ

DDD（ドメイン駆動設計）とクリーンアーキテクチャの考え方で、次の4層に分けます。ドメインのルールは `domain/` に集め、フレームワークや DB の詳細は外側の層に置きます。

| 層             | フォルダ          | 役割                                 | 依存してよいもの           |
| -------------- | ----------------- | ------------------------------------ | -------------------------- |
| presentation   | `presentation/`   | リクエストを受けて、レスポンスを返す | application                |
| application    | `application/`    | ユースケースの手順を書く             | domain                     |
| domain         | `domain/`         | エンティティとビジネスルール         | なし（他の層に依存しない） |
| infrastructure | `infrastructure/` | DB や外部 API との接続               | domain（実装する側）       |

- 依存は内側（domain）に向けます。
- application は Hono を import しません。
- domain は Hono や DB に依存しません。

現在は presentation と application があります。domain と infrastructure は、ルールや DB 接続が出てきたら追加します。

## 新しい機能を追加する手順

1. `presentation/<機能名>.ts` を作り、Hono のルートを書く（`new Hono()` を `export`）
2. 処理は `application/<処理名>.ts` として書く
3. `src/app.ts` で `app.route("/<機能名>", <機能名>Routes)` を登録する
4. ルールやエンティティが増えたら `domain/`、外部との接続が必要なら `infrastructure/` に追加する

## 環境変数

| 変数名               | 既定値                  | 内容                                       |
| -------------------- | ----------------------- | ------------------------------------------ |
| `FUTARI_SERVICE_URL` | `http://localhost:3100` | サーバーの URL。ポート番号もここから決まる |
