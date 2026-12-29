import { useEffect, useState } from 'react'

import Icon from './icon'

const getTime = (): string =>
  new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Singapore',
  })

const MetaInfo = () => {
  // Rendered empty at build time, then filled in the browser so it never shows a stale time.
  const [time, setTime] = useState('')

  useEffect(() => {
    setTime(getTime())
    const timer = setInterval(() => setTime(getTime()), 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <ul className="o-list--unstyled meta-info">
      <li>
        <Icon icon="placeholder" />
        <a
          className="o-link"
          href="https://www.google.com/maps/place/Singapore/@1.3139843,103.5633599,10z/data=!3m1!4b1!4m5!3m4!1s0x31da11238a8b9375:0x887869cf52abf5c4!8m2!3d1.352083!4d103.819836"
          title="See where Singapore is on a map"
        >
          Singapore
        </a>
      </li>
      <li>
        <Icon icon="time" />
        <time>{time}</time>
      </li>
      <li>
        <Icon icon="success" />
        English
      </li>
      <li>
        <Icon icon="success" />
        &#20013;&#25991;
      </li>
    </ul>
  )
}

export default MetaInfo
