# Danmaku YouTube

YouTube動画を楽しむWebアプリケーション

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **認証**: Auth.js (Google OAuth)
- **データベース**: SQLite (Prisma ORM)
- **UI**: Tailwind CSS + shadcn/ui
- **状態管理**: React Server Components + Client Components
- **テーマ**: next-themes (ダークモード対応)
- **通知**: sonner (トースト通知)

## 機能

- ✅ Googleアカウントによる認証
- ✅ レスポンシブな3ペインレイアウト（サイドパネル、左画面、右画面）
- ✅ ドラッグ&ドロップでパネルサイズ変更可能
- ✅ 折りたたみ可能なサイドパネル
- ✅ ダークモード対応
- ✅ トースト通知
- ✅ スピナーコンポーネント
- ✅ 人間が読みやすいログ出力

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env` ファイルを作成し、以下の環境変数を設定してください：

```env
# Database
DATABASE_URL="file:./dev.db"

# Auth.js
AUTH_SECRET="your-secret-key-here"
AUTH_GOOGLE_ID="your-google-client-id"
AUTH_GOOGLE_SECRET="your-google-client-secret"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

#### Google OAuth設定

1. [Google Cloud Console](https://console.cloud.google.com/)にアクセス
2. 新しいプロジェクトを作成
3. 「APIとサービス」→「認証情報」に移動
4. 「認証情報を作成」→「OAuth 2.0 クライアント ID」を選択
5. 承認済みのリダイレクト URI に `http://localhost:3000/api/auth/callback/google` を追加
6. クライアントIDとシークレットを `.env` に設定

### 3. データベースのセットアップ

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

アプリケーションは [http://localhost:3000](http://localhost:3000) で起動します。

## 開発

### ビルド

```bash
npm run build
```

### 本番環境での起動

```bash
npm run start
```

### リント

```bash
npm run lint
```

## プロジェクト構成

```
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── auth/              # 認証関連ページ
│   ├── globals.css        # グローバルスタイル
│   ├── layout.tsx         # ルートレイアウト
│   └── page.tsx           # ホームページ
├── components/            # Reactコンポーネント
│   ├── ui/               # UIコンポーネント
│   ├── main-layout.tsx   # メインレイアウト
│   └── theme-provider.tsx # テーマプロバイダー
├── lib/                   # ユーティリティ
│   ├── prisma.ts         # Prismaクライアント
│   ├── logger.ts         # ロガー
│   └── utils.ts          # ユーティリティ関数
├── prisma/               # Prisma設定
│   └── schema.prisma     # データベーススキーマ
├── auth.ts               # Auth.js設定
└── middleware.ts         # Next.js Middleware
```

## ライセンス

MIT
