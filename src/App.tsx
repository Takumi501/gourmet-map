import { useMemo, useRef, useState } from 'react'
import { Circle, MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { divIcon, type Map as LeafletMap } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'
import {
  kinshichoStation,
  type RamenShop,
  visibleRamenShops,
} from './data/ramenShops'

function App() {
  const [selectedShopId, setSelectedShopId] = useState(visibleRamenShops[0]?.id)
  const mapRef = useRef<LeafletMap | null>(null)

  const selectedShop = useMemo(
    () => visibleRamenShops.find((shop) => shop.id === selectedShopId),
    [selectedShopId],
  )

  const createMarkerIcon = (isSelected: boolean) =>
    divIcon({
      className: `ramen-marker ${isSelected ? 'is-selected' : ''}`,
    html: `
      <span aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img">
          <path class="marker-steam" d="M16 12c3-3 0-5 3-8M24 12c3-3 0-5 3-8M32 12c3-3 0-5 3-8" />
          <path class="marker-bowl" d="M10 22h28c0 9-6 16-14 16S10 31 10 22Z" />
          <path class="marker-rim" d="M8 22h32" />
          <path class="marker-noodles" d="M15 27c3 3 6-3 9 0s6-3 9 0" />
          <circle class="marker-egg" cx="31" cy="31" r="3" />
        </svg>
      </span>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -22],
    })

  const selectShop = (shop: RamenShop) => {
    setSelectedShopId(shop.id)
    mapRef.current?.flyTo(shop.position, 16, { duration: 0.6 })
  }

  return (
    <main className="map-app">
      <aside className="shop-panel" aria-label="錦糸町ラーメン店一覧">
        <header className="panel-header">
          <p className="eyebrow">Kinshicho Ramen Map</p>
          <h1>錦糸町駅周辺ラーメンマップ</h1>
          <p>
            錦糸町駅から半径1.5km以内のサンプル店舗から、食べログ点数
            3.0以上だけを表示しています。
          </p>
        </header>

        <div className="summary-row" aria-label="表示条件">
          <span>{visibleRamenShops.length}店舗</span>
          <span>半径1.5km</span>
          <span>3.0点以上</span>
        </div>

        {selectedShop && (
          <section className="detail-panel" aria-label="店舗詳細">
            <p className="detail-label">選択中</p>
            <h2>{selectedShop.name}</h2>
            <dl>
              <div>
                <dt>住所</dt>
                <dd>{selectedShop.address}</dd>
              </div>
              <div>
                <dt>営業時間</dt>
                <dd>{selectedShop.hours}</dd>
              </div>
              <div>
                <dt>食べログ点数</dt>
                <dd>{selectedShop.tabelogScore.toFixed(2)}</dd>
              </div>
              <div>
                <dt>人気商品</dt>
                <dd>{selectedShop.popularItem}</dd>
              </div>
              <div>
                <dt>価格帯</dt>
                <dd>{selectedShop.priceRange}</dd>
              </div>
            </dl>
            <div className="detail-actions">
              <a
                href={selectedShop.tabelogUrl}
                target="_blank"
                rel="noreferrer"
              >
                食べログ
              </a>
              <a
                href={selectedShop.googleMapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Google Map
              </a>
            </div>
          </section>
        )}

        <div className="shop-list">
          {visibleRamenShops.map((shop) => (
            <button
              className={`shop-card ${shop.id === selectedShopId ? 'is-active' : ''}`}
              key={shop.id}
              onClick={() => selectShop(shop)}
              type="button"
            >
              <span className="shop-card__topline">
                <strong>{shop.name}</strong>
                <span>{shop.tabelogScore.toFixed(2)}</span>
              </span>
              <span className="shop-card__address">{shop.address}</span>
              <span className="shop-card__meta">
                {shop.popularItem} / {shop.priceRange}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <section className="map-panel" aria-label="錦糸町駅周辺地図">
        <MapContainer
          center={kinshichoStation}
          zoom={15}
          scrollWheelZoom
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Circle
            center={kinshichoStation}
            pathOptions={{
              color: '#dc2626',
              fillColor: '#f97316',
              fillOpacity: 0.08,
              weight: 2,
            }}
            radius={1500}
          />
          {visibleRamenShops.map((shop) => (
            <Marker
              eventHandlers={{ click: () => setSelectedShopId(shop.id) }}
              icon={createMarkerIcon(shop.id === selectedShopId)}
              key={shop.id}
              position={shop.position}
            >
              <Popup>
                <div className="popup-content">
                  <strong>{shop.name}</strong>
                  <span>食べログ {shop.tabelogScore.toFixed(2)}</span>
                  <span>{shop.popularItem}</span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </section>
    </main>
  )
}

export default App
