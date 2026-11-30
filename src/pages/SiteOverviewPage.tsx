import type { MouseEvent, ReactNode } from 'react'
import { catalogueSizeLabels } from '../data/tileData'
import './SiteOverviewPage.css'

type TileView = 'overview' | 'size' | 'look-feel' | 'catalogues' | 'visualizer' | 'calculator'
type Props = { onNavigateTiles: (view: TileView, format?: string | null) => void }

const formats: Record<string, string> = {
  '1200 × 1800': '1200x1800',
  '1200 × 2400': '1200x2400',
  '800 × 1600': '800x1600',
  '800 × 800': '800x800',
  '600 × 1200': '600x1200',
  '600 × 600': '600x600',
  '300 × 600': '300x600',
  '300 × 450': '300x450',
  '200 × 1200': '200x1200',
  '600 × 1200 & 600 Full-Body': '600-full-body',
  'Step & riser formats': 'step-riser',
}

const designs = ['Marble look', 'Wood look', 'Stone look', 'Decorative patterns', 'Botanical designs', 'Carving finishes']
const wallTileGroups = ['Wall tiles', 'Bathroom wall tiles', 'Kitchen wall tiles', 'Outdoor wall tiles', 'Living room wall tiles', 'Bedroom wall tiles']

function SiteOverviewGroup({ title, children }: { title: string; children: ReactNode }) {
  return <section className="siteOverview-group">
    <h2>{title}</h2>
    <ul>{children}</ul>
  </section>
}

export default function SiteOverviewPage({ onNavigateTiles }: Props) {
  const goToTiles = (view: TileView, format?: string | null) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onNavigateTiles(view, format)
  }

  return <section className="site-map-page">
    <div className="site-map-breadcrumb"><a href="#home">Home</a><span aria-hidden="true">›</span><span>Site Overview</span></div>
    <div className="site-map-content">
      <header className="site-map-heading">
        <span className="eyebrow"><i /> VENTOZZA </span>
        <h1>Site Overview</h1>
        <p>Explore VENTOZZA pages, tile applications, designs, formats and wall tile ranges.</p>
      </header>

      <div className="site-map-grid">
        <SiteOverviewGroup title="Company">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About VENTOZZA</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#contact">Contact Us</a></li>
          {/* <li><a href="https://www.google.com/maps/search/?api=1&query=10-3-71%2F3%2FA%2C%20Teachers%20Colony%2C%20East%20Marredpally%2C%20Secunderabad%20500026" target="_blank" rel="noreferrer">Where to Buy ↗</a></li>
          <li><a href="#privacy">Privacy Policy</a></li>
          <li><a href="#privacy-disclaimer">Disclaimer</a></li>
          <li><a href="#privacy-caution">Caution Notice</a></li> */}
        </SiteOverviewGroup>

        <SiteOverviewGroup title="Tiles by Design">
          {designs.map(design => <li key={design}><a href="#tiles/look-feel">{design}</a></li>)}
        </SiteOverviewGroup>

        <SiteOverviewGroup title="Tiles by Size">
          {catalogueSizeLabels.map(size => {
            const label = size === 'Step & riser formats' ? size : `${size} mm`
            return <li key={size}><a href="#tiles/catalogues" onClick={goToTiles('catalogues', formats[size] ?? null)}>{label}</a></li>
          })}
        </SiteOverviewGroup>

        <SiteOverviewGroup title="Wall Tiles">
          {wallTileGroups.map((group, index) => <li key={group}><a href="#tiles/catalogues" onClick={goToTiles('catalogues', index === 0 || index === 1 || index === 2 ? '300x450' : '300x600')}>{group}</a></li>)}
        </SiteOverviewGroup>
      </div>
    </div>
  </section>
}
