'use client'

import { useApp } from '@/context/AppContext'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'
import NotificationBell from '@/components/ui/NotificationBell'
import ProfileMenu from '@/components/ui/ProfileMenu'

/**
 * Language switcher + notifications bell + profile icon — the top-right controls of the top bar.
 * Everything except the language switcher needs an account, so a signed-out visitor sees only
 * the switcher.
 */
export default function HeaderActions() {
  const { userId } = useApp()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexShrink: 0 }}>
      <LanguageSwitcher />
      {userId && <NotificationBell />}
      {userId && <ProfileMenu />}
    </div>
  )
}
