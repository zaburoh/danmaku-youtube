"use client"

import { useState } from "react"
import { Panel, Group, Separator } from "react-resizable-panels"
import { Button } from "@/components/ui/button"
import { Moon, Sun, LogOut, Menu, X } from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import Image from "next/image"

interface MainLayoutProps {
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
  }
  onSignOut: () => void
}

export function MainLayout({ user, onSignOut }: MainLayoutProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    toast.success(`${newTheme === "dark" ? "ダーク" : "ライト"}モードに変更しました`)
  }

  const handleSignOut = () => {
    toast.info("ログアウトしています...")
    onSignOut()
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      <Group orientation="horizontal">
        {/* Side Panel */}
        <Panel
          defaultSize={isSidebarCollapsed ? 5 : 15}
          minSize={5}
          maxSize={30}
          className="bg-zinc-100 dark:bg-zinc-900"
        >
          <div className="flex h-full flex-col">
            {/* Top section with app title */}
            <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
              {!isSidebarCollapsed ? (
                <>
                  <h1 className="text-lg font-bold">Danmaku YouTube</h1>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSidebarCollapsed(true)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSidebarCollapsed(false)}
                  className="mx-auto"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Middle spacer */}
            <div className="flex-1" />

            {/* Bottom section with user info */}
            <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
              {!isSidebarCollapsed ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "User"}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-300 dark:bg-zinc-700">
                        {user.name?.charAt(0) || "U"}
                      </div>
                    )}
                    <div className="flex-1 overflow-hidden">
                      <p className="truncate text-sm font-medium">
                        {user.name || "ユーザー"}
                      </p>
                      <p className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={toggleTheme}
                      className="flex-1"
                    >
                      {theme === "dark" ? (
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSignOut}
                      className="flex-1"
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User"}
                      width={32}
                      height={32}
                      className="mx-auto rounded-full"
                    />
                  ) : (
                    <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-zinc-300 dark:bg-zinc-700 text-xs">
                      {user.name?.charAt(0) || "U"}
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleTheme}
                      className="mx-auto"
                    >
                      {theme === "dark" ? (
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleSignOut}
                      className="mx-auto"
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Panel>

        <Separator className="w-1 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700" />

        {/* Left Screen */}
        <Panel defaultSize={42.5} minSize={20}>
          <div className="flex h-full items-center justify-center bg-white dark:bg-zinc-950">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                左画面
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                YouTube動画の表示エリア
              </p>
            </div>
          </div>
        </Panel>

        <Separator className="w-1 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700" />

        {/* Right Screen */}
        <Panel defaultSize={42.5} minSize={20}>
          <div className="flex h-full items-center justify-center bg-zinc-50 dark:bg-zinc-900">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                右画面
              </h2>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                コメント・情報の表示エリア
              </p>
            </div>
          </div>
        </Panel>
      </Group>
    </div>
  )
}
