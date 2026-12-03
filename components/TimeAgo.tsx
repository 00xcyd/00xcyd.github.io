'use client'

import { useEffect, useState } from 'react'
import { shortDate, timeAgo } from '@/lib/github'

/**
 * Static export safe relative time. The server/build render uses an absolute
 * date, so SSR and hydration agree; after mount the label switches to "2h ago"
 * and refreshes every minute without a hydration mismatch.
 */
export default function TimeAgo({
  iso,
  prefix = '',
  className,
}: {
  iso: string
  prefix?: string
  className?: string
}) {
  const [label, setLabel] = useState(`${prefix}${shortDate(iso)}`)

  useEffect(() => {
    const update = () => setLabel(`${prefix}${timeAgo(iso)}`)
    update()
    const id = window.setInterval(update, 60_000)
    return () => window.clearInterval(id)
  }, [iso, prefix])

  return (
    <time dateTime={iso} className={className}>
      {label}
    </time>
  )
}
