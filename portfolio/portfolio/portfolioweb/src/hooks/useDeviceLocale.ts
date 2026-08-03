import { useEffect, useState } from 'react'

function getDeviceTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

function formatTimezoneOffset(timeZone: string): string {
  const offset = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  })
    .formatToParts(new Date())
    .find((part) => part.type === 'timeZoneName')?.value

  return offset ?? timeZone
}

function formatRegionFromLocale(): string | null {
  try {
    const locale = new Intl.Locale(navigator.language)
    const regionCode = locale.region

    if (!regionCode) return null

    const regionName = new Intl.DisplayNames([navigator.language], {
      type: 'region',
    }).of(regionCode)

    return regionName ?? null
  } catch {
    return null
  }
}

function formatRegionFromTimezone(timeZone: string): string {
  const localeRegion = formatRegionFromLocale()
  if (localeRegion) return localeRegion

  const segment = timeZone.split('/').at(-1) ?? timeZone
  return segment.replace(/_/g, ' ')
}

function formatDeviceTime(timeZone: string): string {
  const time = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(new Date())

  return `${time} (${formatTimezoneOffset(timeZone)})`
}

async function resolveRegionFromCoords(
  lat: number,
  lon: number,
): Promise<string | null> {
  try {
    const params = new URLSearchParams({
      lat: String(lat),
      lon: String(lon),
      format: 'json',
    })
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      { headers: { 'Accept-Language': navigator.language } },
    )
    if (!response.ok) return null

    const data = (await response.json()) as {
      address?: {
        state?: string
        country?: string
      }
    }

    const { state, country } = data.address ?? {}
    if (state && country) return `${state}, ${country}`
    if (country) return country
    if (state) return state

    return null
  } catch {
    return null
  }
}

export function useDeviceLocale() {
  const [region, setRegion] = useState('')
  const [time, setTime] = useState('')

  useEffect(() => {
    const timeZone = getDeviceTimeZone()
    setRegion(formatRegionFromTimezone(timeZone))

    const updateTime = () => setTime(formatDeviceTime(timeZone))
    updateTime()

    const interval = window.setInterval(updateTime, 30_000)

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const resolvedRegion = await resolveRegionFromCoords(
            position.coords.latitude,
            position.coords.longitude,
          )
          if (resolvedRegion) setRegion(resolvedRegion)
        },
        () => {
          // Keep timezone/locale-based region when permission is denied.
        },
        { enableHighAccuracy: false, maximumAge: 300_000, timeout: 10_000 },
      )
    }

    return () => window.clearInterval(interval)
  }, [])

  return { region, time }
}
