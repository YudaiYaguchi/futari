# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```

---

# ディレクトリ構成方針

## 結論: feature-based（`app/` はルーティング専用）

`apps/web` は **feature-based** で構成する。`app/` は薄いルーティング層にとどめ、ドメインごとのコードは `features/` に集約する。
共通UI（shadcn/ui）は引き続き `packages/ui` に置く。

```
futari/
├── apps/
│   └── web/
│       ├── app/                    # ルーティング専用（page / layout / route handler のみ）
│       │   ├── (auth)/
│       │   │   └── login/page.tsx
│       │   ├── (main)/
│       │   │   ├── layout.tsx
│       │   │   └── page.tsx
│       │   ├── layout.tsx
│       │   └── globals.css
│       ├── features/               # 機能（ドメイン）単位のコード
│       │   ├── <feature>/
│       │   │   ├── components/     # その機能専用のUI
│       │   │   ├── hooks/
│       │   │   ├── actions.ts      # Server Actions
│       │   │   ├── queries.ts      # データ取得
│       │   │   ├── schemas.ts      # zod 等のバリデーション
│       │   │   ├── types.ts
│       │   │   └── index.ts        # 公開API（外部からはここ経由でimport）
│       ├── components/             # 機能に依存しない共通コンポーネント（theme-provider 等）
│       ├── hooks/                  # 機能に依存しない共通フック
│       └── lib/                    # 機能に依存しない共通ユーティリティ（DBクライアント等）
├── packages/
│   ├── ui/                         # shadcn/ui の共通コンポーネント（@workspace/ui）
│   ├── eslint-config/
│   └── typescript-config/
```

### ルール

1. `app/*/page.tsx` はデータ取得と組み立てだけ行い、ロジック・UIの実体は `features/` から import する。
2. `features/A` から `features/B` の内部を直接 import しない。必ず `index.ts`（公開API）経由にする。
3. 依存の向きは `app` → `features` → `components` / `hooks` / `lib` → `@workspace/ui`。逆向きは禁止。
4. 2つ以上の feature で使うようになったものだけを共通ディレクトリ（`components/` `lib/` 等）に昇格する。最初から共通化しない。
5. shadcn/ui のコンポーネント追加先は `packages/ui`（`pnpm dlx shadcn@latest add <name> -c apps/web`）。

## 他の選択肢との比較

| 方式 | 概要 | 向いているケース | 弱点 |
| --- | --- | --- | --- |
| **feature-based（採用）** | 機能ごとに components / hooks / actions をまとめる | 機能が増えていくアプリ。チーム開発 | 共通化の線引きに判断が要る |
| layer-based（type-based） | `components/` `hooks/` `services/` のように種類で分ける | 小規模・プロトタイプ | 機能が増えると関連ファイルが散らばり、変更範囲が追いにくい |
| ルート colocation（Next.js 標準） | `app/dashboard/_components/` のようにルート直下へ置く（`_folder` は非ルーティング） | 機能とURLが1対1に近い場合 | 複数ルートで機能を共有しにくい。`app/` が肥大化する |
| Next.js 公式3パターン | (a) `app` の外に置く (b) `app` 内トップレベルに置く (c) 機能/ルートで分割 | — | feature-based は (a) と (c) の折衷にあたる |
| ドメイン駆動 / Clean Architecture | `domain` `usecase` `infrastructure` 等の層で分離 | ビジネスロジックが複雑・長期運用 | フロント中心のアプリでは過剰になりやすい |
| monorepo で feature をパッケージ化 | `packages/feature-xxx` として切り出す | 複数アプリで機能を共有する | 設定・ビルドの手間が増える |

## 将来の拡張

- 複数アプリ（例: 管理画面、モバイルAPI）で同じ機能を使い回す必要が出たら、`features/<name>` を `packages/<name>` へ切り出す。feature の境界（`index.ts`）を守っていれば移行は容易。
- 小規模なうちは `features/` 配下にファイルを増やしすぎず、まず1〜2個の feature から始める。
