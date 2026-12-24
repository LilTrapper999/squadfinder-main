'use client'

import { useT } from '@/context/I18nContext'

/** A question's title, tagged Required or Optional. */
export default function QuestionLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  const { t } = useT()
  return (
    <p
      style={{
        margin: '0 0 10px',
        fontSize: '14px',
        fontWeight: 500,
        color: '#d0d8e4',
        display: 'flex',
        alignItems: 'baseline',
        flexWrap: 'wrap',
        columnGap: '8px',
        rowGap: '2px',
      }}
    >
      <span>{children}</span>
      {required !== undefined && (
        <span
          style={{
            // Required reads as a warning, Optional stays quiet background text
            fontSize: required ? '11px' : '10px',
            fontWeight: required ? 700 : 400,
            color: required ? '#ff3b3b' : 'rgba(255,255,255,0.62)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
            textShadow: required ? '0 0 8px rgba(255,59,59,0.5)' : 'none',
          }}
        >
          {required ? t('Required') : t('Optional')}
        </span>
      )}
    </p>
  )
}
