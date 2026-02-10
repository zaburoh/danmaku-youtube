import { signIn } from "@/auth"
import { Chrome } from "lucide-react"

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-10 shadow-2xl dark:bg-zinc-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Danmaku YouTube
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            YouTube動画を楽しむアプリケーション
          </p>
        </div>
        
        <div className="mt-8">
          <form
            action={async () => {
              "use server"
              await signIn("google", { redirectTo: "/" })
            }}
          >
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-300 transition-all hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-50 dark:ring-zinc-700 dark:hover:bg-zinc-800"
            >
              <Chrome className="h-5 w-5" />
              Googleアカウントでログイン
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
