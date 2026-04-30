import Link from "next/link"
import { Layers, ArrowRight, Cog, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full text-sm text-slate-400 mb-6">
            <Layers className="w-4 h-4" />
            Next.js 15 App Router Demo
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Nexus Cart
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Two state management approaches in Next.js 15. See how Redux Toolkit 
            and Zustand handle the same cart functionality differently.
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Redux */}
          <Link href="/checkout-redux" className="group block">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-orange-500/50 transition-all h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <Cog className="w-8 h-8 text-orange-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Redux Toolkit</h2>
                  <p className="text-slate-400 text-sm">Version A</p>
                </div>
              </div>
              <p className="text-slate-400 mb-6">
                Enterprise-grade state management with actions, reducers, and middleware.
                The Assembly Line pattern for predictable state updates.
              </p>
              <ul className="space-y-2 text-sm text-slate-500 mb-6">
                <li>• ReduxProvider wrapper required</li>
                <li>• Actions & Reducers pattern</li>
                <li>• Middleware for async logic</li>
                <li>• DevTools integration</li>
              </ul>
              <div className="flex items-center gap-2 text-orange-400 font-medium group-hover:gap-3 transition-all">
                Try Redux Checkout
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Zustand */}
          <Link href="/checkout-zustand" className="group block">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-emerald-500/50 transition-all h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                  <Zap className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Zustand</h2>
                  <p className="text-slate-400 text-sm">Version B</p>
                </div>
              </div>
              <p className="text-slate-400 mb-6">
                Minimal, hook-based state management with zero boilerplate.
                The Chalkboard pattern for direct, fast mutations.
              </p>
              <ul className="space-y-2 text-sm text-slate-500 mb-6">
                <li>• No provider needed</li>
                <li>• Direct store mutations</li>
                <li>• Server Actions integration</li>
                <li>• Smaller bundle size</li>
              </ul>
              <div className="flex items-center gap-2 text-emerald-400 font-medium group-hover:gap-3 transition-all">
                Try Zustand Checkout
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>

        {/* Architecture Summary */}
        <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-slate-400" />
            Architecture Overview
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <p className="text-orange-400 font-medium">Redux Pipeline</p>
              <ol className="text-slate-400 space-y-1 list-decimal list-inside">
                <li>Server renders static shell</li>
                <li>ReduxProvider hydrates</li>
                <li>Dispatch action → Reducer</li>
                <li>UI re-renders</li>
              </ol>
            </div>
            <div className="space-y-2">
              <p className="text-emerald-400 font-medium">Zustand Pipeline</p>
              <ol className="text-slate-400 space-y-1 list-decimal list-inside">
                <li>Server fetches data directly</li>
                <li>Store initializes with data</li>
                <li>Direct function calls</li>
                <li>Optimistic UI updates</li>
              </ol>
            </div>
            <div className="space-y-2">
              <p className="text-blue-400 font-medium">Server Actions</p>
              <ol className="text-slate-400 space-y-1 list-decimal list-inside">
                <li>async functions on server</li>
                <li>ACID transactions</li>
                <li>revalidatePath() refresh</li>
                <li>No API layer needed</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-600 text-sm mt-12">
          Built with Next.js 15, React 19, and TypeScript
        </p>
      </div>
    </div>
  )
}