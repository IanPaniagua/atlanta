'use client'

import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'

const GEO_URL = '/world-110m.json'

const COVERAGE_CITIES = [
  {
    name: 'Lima',
    coordinates: [-77.0428, -12.0464] as [number, number],
    isMain: true,
  },
  {
    name: 'Trujillo',
    coordinates: [-79.0297, -8.1116] as [number, number],
    isMain: false,
  },
  {
    name: 'Chiclayo',
    coordinates: [-79.8371, -6.7714] as [number, number],
    isMain: false,
  },
  {
    name: 'Piura',
    coordinates: [-80.6328, -5.1945] as [number, number],
    isMain: false,
  },
  {
    name: 'Arequipa',
    coordinates: [-71.537, -16.409] as [number, number],
    isMain: false,
  },
  {
    name: 'Cusco',
    coordinates: [-71.967, -13.5319] as [number, number],
    isMain: false,
  },
]

export default function PeruMap() {
  return (
    <div className="w-full" role="img" aria-label="Mapa de cobertura de Atlanta Pinturas: Lima y provincias de Perú">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [-75.5, -9.5],
          scale: 1100,
        }}
        width={400}
        height={520}
        style={{ width: '100%', height: 'auto' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const isPeru = geo.id === '604'
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isPeru ? '#E5E7EB' : '#F3F4F6'}
                  stroke={isPeru ? '#9CA3AF' : '#D1D5DB'}
                  strokeWidth={isPeru ? 1.5 : 0.5}
                  style={{
                    default: { outline: 'none' },
                    hover: { outline: 'none' },
                    pressed: { outline: 'none' },
                  }}
                />
              )
            })
          }
        </Geographies>

        {COVERAGE_CITIES.map(({ name, coordinates, isMain }) => (
          <Marker key={name} coordinates={coordinates}>
            {isMain ? (
              /* Lima — círculo rojo con etiqueta */
              <>
                <circle r={14} fill="#C8102E" fillOpacity={0.15} stroke="#C8102E" strokeWidth={1.5} />
                <circle r={6} fill="#C8102E" />
                <text
                  textAnchor="middle"
                  y={-20}
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: 11,
                    fontWeight: 700,
                    fill: '#1A1A2E',
                  }}
                >
                  {name}
                </text>
              </>
            ) : (
              /* Provincias — punto ámbar con etiqueta */
              <>
                <circle r={5} fill="#F5A623" stroke="#D97706" strokeWidth={1} />
                <text
                  textAnchor="middle"
                  y={-10}
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: 9,
                    fill: '#1A1A2E',
                  }}
                >
                  {name}
                </text>
              </>
            )}
          </Marker>
        ))}
      </ComposableMap>

      {/* Leyenda */}
      <div className="flex items-center justify-center gap-6 mt-3">
        <div className="flex items-center gap-2 text-xs text-neutral-600">
          <span className="inline-block w-3 h-3 rounded-full bg-primary" aria-hidden="true" />
          Lima (distribución directa)
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-600">
          <span className="inline-block w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
          Provincias cubiertas
        </div>
      </div>
    </div>
  )
}
