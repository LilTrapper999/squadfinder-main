'use client'

import RequireAuth from '@/components/auth/RequireAuth'
import ProfileForm from '@/components/profile/ProfileForm'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import { useWindowWidth } from '@/lib/useWindowWidth'
import { useT } from '@/context/I18nContext'
import { useApp } from '@/context/AppContext'

const MOBILE_BREAKPOINT = 768

export default function BuildProfilePage() {
  return (
    <RequireAuth>
      <BuildProfilePageInner />
    </RequireAuth>
  )
}

function BuildProfilePageInner() {
  const { t } = useT()
  const { selectedGame } = useApp()
  const isMobile = useWindowWidth() < MOBILE_BREAKPOINT

  return (
    <div
      className="page-content"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 1,
        backgroundColor: '#0a0b0f',
      }}
    >
      <AnimatedBackground />
      {/* Content — full width, scrollable */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: isMobile ? '16px 20px 40px' : '20px 48px 40px',
          backgroundColor: '#0a0b0f',
          color: '#ffffff',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Page heading */}
        <div style={{ marginBottom: '24px' }}>
          <h1 className="main-heading" style={{ fontSize: 'clamp(24px, 6vw, 40px)', margin: 0 }}>
            {selectedGame && t('HELP US FIND YOUR SQUAD FOR {game}', { game: selectedGame.title ?? selectedGame.name })}
          </h1>
        </div>

        <ProfileForm />
      </div>
    </div>
  )
}
