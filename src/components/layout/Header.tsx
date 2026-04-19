import Link from 'next/link'
import { BookOpen, Users, BarChart3 } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <BookOpen className="h-6 w-6" />
          <span>CreditBook</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Customers</span>
          </Link>
          <Link href="/analytics" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Analytics</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
