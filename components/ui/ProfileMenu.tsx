'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { useT } from '@/context/I18nContext'
import { supabase } from '@/lib/supabase/client'

const itemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: '44px',
  padding: '0 10px',
  boxSizing: 'border-box',
  borderRadius: '5px',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: '13px',
  textAlign: 'start',
  textDecoration: 'none',
  color: 'rgba(255,255,255,0.85)',
}

/**
 * The profile icon at the far right of the top bar on every signed-in page. Opens a small menu
 * with the account's email, Settings and Sign out.
 */
export default function ProfileMenu() {
  const { t } = useT()
  const { userId } = useApp()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [signingOut, setSigningOut] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? ''))
  }, [userId])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    try {
      // "local" clears this browser's session without needing the network round trip to succeed.
      await supabase.auth.signOut({ scope: 'local' })
    } finally {
      // A full page load, so no state from this user survives in memory.
      window.location.assign('/')
    }
  }

  return (
    <div ref={rootRef} style={{ position: 'relative', flexShrink: 0 }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t('Profile')}
        title={t('Profile')}
        aria-expanded={open}
        style={{
          width: '32px',
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
          borderRadius: '50%',
          border: `1px solid ${open ? '#e8a020' : 'rgba(255,255,255,0.25)'}`,
          backgroundColor: open ? 'rgba(232,160,32,0.12)' : 'transparent',
          color: open ? '#e8a020' : 'rgba(255,255,255,0.75)',
          cursor: 'pointer',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            insetInlineEnd: 0,
            zIndex: 100,
            minWidth: '200px',
            padding: '6px',
            backgroundColor: '#111318',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '8px',
            boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
          }}
        >
          {email && (
            <p style={{ margin: 0, padding: '8px 10px', fontSize: '12px', color: 'rgba(255,255,255,0.62)', borderBottom: '1px solid rgba(255,255,255,0.08)', overflowWrap: 'anywhere' }}>
              {email}
            </p>
          )}
          <Link href="/settings" onClick={() => setOpen(false)} aria-current={pathname === '/settings' ? 'page' : undefined} style={itemStyle}>
            {t('Settings')}
          </Link>
          <button type="button" onClick={handleSignOut} disabled={signingOut} style={itemStyle}>
            {t('Sign out')}
          </button>
        </div>
      )}
    </div>
  )
}
