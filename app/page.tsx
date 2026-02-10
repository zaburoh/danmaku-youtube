import { auth, signOut } from "@/auth"
import { MainLayout } from "@/components/main-layout"
import { redirect } from "next/navigation"

export default async function Home() {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth/signin")
  }

  return (
    <MainLayout
      user={session.user}
      onSignOut={async () => {
        "use server"
        await signOut({ redirectTo: "/auth/signin" })
      }}
    />
  )
}

