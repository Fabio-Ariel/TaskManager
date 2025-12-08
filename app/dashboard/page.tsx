import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Header } from "@/components/layout/header"
import ClientDashboard from "@/components/tasks/client-dashboard"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <Header user={session.user} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <ClientDashboard />
      </main>
    </div>
  )
}
