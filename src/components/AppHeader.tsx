import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'

export type Crumb = { label: string; to?: string }

type Props = {
  breadcrumbs?: Crumb[]
  dark?: boolean
}

export function AppHeader({ breadcrumbs, dark = false }: Props) {
  const { pathname } = useLocation()
  const onVocab = pathname === '/vocab'
  const onSettings = pathname === '/settings'

  return (
    <header className={`sticky top-0 z-20 glass border-b px-5 py-0 transition-colors ${
      dark
        ? 'bg-slate-950/80 border-white/10'
        : 'bg-white/90 border-gray-100/80'
    }`}>
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 h-14">
        {/* Logo + breadcrumbs */}
        <div className="flex items-center gap-1.5 min-w-0 overflow-hidden text-sm">
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <span className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-sm leading-none shadow-sm group-hover:bg-blue-700 transition-colors">
              🇫🇷
            </span>
            <span className={`font-bold hidden sm:block text-sm tracking-tight ${dark ? 'text-white' : 'text-gray-900'}`}>
              French
            </span>
          </Link>
          {breadcrumbs?.map((crumb, i) => (
            <Fragment key={i}>
              <span className={`select-none font-light text-base px-0.5 ${dark ? 'text-white/20' : 'text-gray-200'}`}>/</span>
              {crumb.to ? (
                <Link
                  to={crumb.to}
                  className={`transition-colors truncate max-w-[110px] sm:max-w-none font-medium ${
                    dark ? 'text-white/50 hover:text-white' : 'text-gray-400 hover:text-blue-600'
                  }`}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className={`font-semibold truncate max-w-[140px] sm:max-w-xs ${dark ? 'text-white' : 'text-gray-800'}`}>
                  {crumb.label}
                </span>
              )}
            </Fragment>
          ))}
        </div>

        {/* Right nav */}
        <nav className="flex items-center gap-1 shrink-0">
          <Link
            to="/vocab"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              dark
                ? onVocab
                  ? 'bg-white/15 text-white'
                  : 'text-white/50 hover:text-white hover:bg-white/10'
                : onVocab
                  ? 'bg-violet-100 text-violet-700'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            <span className="text-sm leading-none">🗂️</span>
            Vocab
          </Link>
          <Link
            to="/settings"
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all ${
              dark
                ? onSettings
                  ? 'bg-white/15 text-white'
                  : 'text-white/50 hover:text-white hover:bg-white/10'
                : onSettings
                  ? 'bg-gray-100 text-gray-700'
                  : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'
            }`}
            title="Settings"
            aria-label="Settings"
          >
            ⚙
          </Link>
        </nav>
      </div>
    </header>
  )
}
