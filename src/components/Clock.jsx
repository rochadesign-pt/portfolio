import { useEffect, useState } from 'react'
import { useLang } from '../lib/i18n'
import { studio, ui } from '../data/site'

/** Live local time in Ílhavo (Europe/Lisbon), with a pulsing status dot. */
export default function Clock({ className = '', withPlace = true }) {
  const { t } = useLang()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: studio.timeZone }).format(now)
  const zone =
    new Intl.DateTimeFormat('en-GB', { timeZone: studio.timeZone, timeZoneName: 'short' }).formatToParts(now).find((p) => p.type === 'timeZoneName')?.value || 'GMT'
  return (
    <span className={`clock ${className}`}>
      <span className="clock-dot" aria-hidden="true" />
      {withPlace && (
        <span>
          {t(ui.basedIn)} {studio.place}
          <span className="clock-sep" aria-hidden="true">·</span>
        </span>
      )}
      <time dateTime={now.toISOString()} suppressHydrationWarning>
        {`${time} (${zone})`}
      </time>
    </span>
  )
}
