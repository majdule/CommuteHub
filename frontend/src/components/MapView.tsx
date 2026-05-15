import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || ''

interface MapViewProps {
  origin?: { lat: number; lng: number; address: string }
  destination?: { lat: number; lng: number; address: string }
  markers?: Array<{ lat: number; lng: number; label: string }>
  style?: React.CSSProperties
}

export default function MapView({ origin, destination, markers = [], style }: MapViewProps) {
  const container = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (!container.current || map.current) return

    mapboxgl.accessToken = MAPBOX_TOKEN

    map.current = new mapboxgl.Map({
      container: container.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-73.935242, 40.73061],
      zoom: 11,
    })

    return () => {
      map.current?.remove()
      map.current = null
    }
  }, [])

  useEffect(() => {
    if (!map.current) return

    markers.forEach((m) => {
      new mapboxgl.Marker()
        .setLngLat([m.lng, m.lat])
        .setPopup(new mapboxgl.Popup().setText(m.label))
        .addTo(map.current!)
    })
  }, [markers])

  return <div ref={container} style={{ width: '100%', height: 400, borderRadius: 8, ...style }} />
}
