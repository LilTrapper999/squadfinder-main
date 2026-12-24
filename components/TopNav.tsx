'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import HeaderActions from '@/components/ui/HeaderActions'
import LogoMark from '@/components/ui/LogoMark'
import { useApp } from '@/context/AppContext'
import { useT } from '@/context/I18nContext'
import { useWindowWidth } from '@/lib/useWindowWidth'

const MOBILE_BREAKPOINT = 768

/** Back target and trail for the pages inside the squad-finding flow. */
const TRAILS: Record<string, { back: string; crumbs: string[] }> = {
  '/select-game': { back: '/', crumbs: ['Select Game'] },
  '/build-profile': { back: '/select-game', crumbs: ['Select Game', 'Build Profile'] },
  '/squad-matches': { back: '/build-profile', crumbs: ['Squad Matches'] },
  '/notifications': { back: '/squad-matches', crumbs: ['Notifications'] },
}

/**
 * The one top bar, rendered by the root layout on every page: logo and name (to the game list),
 * breadcrumbs where the page has them, and the header controls.
 */
export default function TopNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { t } = useT()
  const { userId, selectedGame } = useApp()
  const isMobile = useWindowWidth() < MOBILE_BREAKPOINT
  const trail = TRAILS[pathname]

  return (
    <header
      style={{
        height: '52px',
        backgroundColor: '#111318',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        gap: isMobile ? '10px' : '20px',
        padding: isMobile ? '0 12px' : '0 24px',
        flexShrink: 0,
        position: 'relative',
        // Above the pages' background layers, so the header menus overlap page content.
        zIndex: 20,
      }}
    >
      <Link
        href={userId ? '/select-game' : '/'}
        style={{
          fontFamily: 'var(--font-rajdhani), sans-serif',
          fontSize: isMobile ? '15px' : '18px',
          fontWeight: 700,
          color: '#e8a020',
          letterSpacing: '0.05em',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexShrink: 0,
          minHeight: '44px',
        }}
      >
        <LogoMark size={isMobile ? 24 : 28} />
        <span>SQUADFINDER</span>
      </Link>

      {trail && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, overflow: 'hidden' }}>
          <button
            type="button"
            onClick={() => router.push(trail.back)}
            style={{ background: 'none', border: 'none', color: '#8b95a5', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0, minHeight: '44px' }}
          >
            {t('← Back')}
          </button>
          {/* No room for the trail on a phone — the logo and the controls come first */}
          {!isMobile &&
            trail.crumbs.map((crumb) => (
              <span key={crumb} style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', color: '#8b95a5', fontSize: '13px', whiteSpace: 'nowrap' }}>
                <span aria-hidden="true" style={{ fontSize: '12px' }}>/</span>
                {t(crumb)}
              </span>
            ))}
        </nav>
      )}

      <div style={{ marginInlineStart: 'auto', display: 'flex', alignItems: 'center', gap: '18px', minWidth: 0, flexShrink: 0 }}>
        {pathname === '/squad-matches' && selectedGame && !isMobile && (
          <span
            style={{
              padding: '4px 12px',
              backgroundColor: 'rgba(232,160,32,0.08)',
              border: '1px solid rgba(232,160,32,0.2)',
              borderRadius: '20px',
              fontSize: '12px',
              color: '#e8a020',
              fontWeight: 500,
              maxWidth: '320px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {selectedGame.name}
          </span>
        )}
        <HeaderActions />
      </div>
    </header>
  )
}
