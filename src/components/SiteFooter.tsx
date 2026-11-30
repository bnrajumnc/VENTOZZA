
import { useState, type FormEvent } from 'react'
import ventozzaLogo from '../../assets/ventozza-logo-footer.png'
import { catalogueSizeLabels } from '../data/tileData'
import './SiteFooter.css'

type Page = 'home' | 'about' | 'certificates' | 'contact' | 'sitemap' | 'privacy'

type TileView =
  | 'overview'
  | 'size'
  | 'look-feel'
  | 'catalogues'
  | 'visualizer'
  | 'calculator'

type Props = {
  onNavigate: (page: Page) => void
  onSearch: (query: string) => void
  translatedSiteUrl: (language: string) => string
  onNavigateTiles: (
    view: TileView,
    catalogueFormat?: string | null,
  ) => void
}

const sizeFilters: Record<string, string> = {
  '1200 × 1800 mm': '1200x1800',
  '800 × 1600 mm': '800x1600',
  '800 × 800 mm': '800x800',
  '600 × 1200 mm': '600x1200',
  '600 × 600 mm': '600x600',
  '300 × 600 mm': '300x600',
  '300 × 450 mm': '300x450',
  '200 × 1200 mm': '200x1200',
  '600 × 1200 & 600 Full-Body mm': '600-full-body',
  'Step & riser formats': 'step-riser',
}

export default function SiteFooter({
  onNavigate,
  onSearch,
  translatedSiteUrl,
  onNavigateTiles,
}: Props) {
  const [footerSearchOpen, setFooterSearchOpen] = useState(false)
  const [footerTranslatorOpen, setFooterTranslatorOpen] = useState(false)
  const [footerSearch, setFooterSearch] = useState('')

  const handlePageNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: Page,
  ) => {
    event.preventDefault()
    onNavigate(page)
  }

  const handleTileNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    view: TileView,
    format?: string | null,
  ) => {
    event.preventDefault()
    onNavigateTiles(view, format)
  }

  const submitFooterSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(footerSearch.trim())
    setFooterSearchOpen(false)
  }

  const visibleSizes = catalogueSizeLabels.filter(
    (size) => !/150\s*[×x]\s*900/i.test(size),
  )

  return (
    <footer className="footer">


      <div className="footer-main">
        {/* Brand */}


        <div className="footer-brand">


          <a
            href="#home"
            aria-label="VENTOZZA home"
            onClick={(event) =>
              handlePageNavigation(event, 'home')
            }
          >


            <img src={ventozzaLogo} alt="VENTOZZA" />
          </a>



          <p>
            Tiles for walls and floors, with considered styles,
            sizes and finishes for real spaces.
          </p>

          <div className="footer-site-tools" aria-label="Site tools">
            <button type="button" aria-label={footerSearchOpen ? 'Close tile search' : 'Search tiles'} aria-expanded={footerSearchOpen} onClick={() => { setFooterSearchOpen((open) => !open); setFooterTranslatorOpen(false) }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="7.2" /><path d="m16 16 5 5" /></svg>
            </button>
            <button type="button" aria-label="Translate this site" aria-expanded={footerTranslatorOpen} onClick={() => { setFooterTranslatorOpen((open) => !open); setFooterSearchOpen(false) }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7.25" /><path d="M2.9 10h14.2M10 2.75c2 2 3 4.4 3 7.25s-1 5.25-3 7.25c-2-2-3-4.4-3-7.25s1-5.25 3-7.25ZM15.5 15.5l5.7 5.7M19 14.5l-3.8 7M16.9 18.4h5" /></svg>
            </button>
            <a href="https://www.google.com/maps/search/?api=1&query=10-3-71%2F3%2FA%2C%20Teachers%20Colony%2C%20East%20Marredpally%2C%20Secunderabad%20500026" target="_blank" rel="noopener noreferrer" aria-label="Open VENTOZZA registered office in Google Maps" title="View VENTOZZA location on Google Maps">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            </a>
          </div>

          {footerSearchOpen && <form className="footer-tool-search" onSubmit={submitFooterSearch}>
            <label htmlFor="footer-tile-search">Search VENTOZZA tiles</label>
            <div><input id="footer-tile-search" type="search" value={footerSearch} onChange={(event) => setFooterSearch(event.target.value)} placeholder="Name, size or finish" /><button type="submit" aria-label="Search">→</button></div>
          </form>}

          {footerTranslatorOpen && <div className="footer-tool-languages" role="group" aria-label="Choose a translation language">
            {[
              ['hi', 'हिन्दी'], ['te', 'తెలుగు'], ['gu', 'ગુજરાતી'],
              ['ta', 'தமிழ்'], ['kn', 'ಕನ್ನಡ'], ['bn', 'বাংলা'],
            ].map(([code, label]) => <a key={code} href={translatedSiteUrl(code)}>{label}</a>)}
          </div>}
        </div>

        {/* Quick links */}


        <div className="footer-links">


          {/* <span>QUICK LINKS</span>



          <a
            href="#home"
            onClick={(event) =>
              handlePageNavigation(event, 'home')
            }
          >
            Home
          </a>



          <a
            href="#about"
            onClick={(event) =>
              handlePageNavigation(event, 'about')
            }
          >
            About Us
          </a>



          <a
            href="#products"
            onClick={(event) =>
              handleTileNavigation(event, 'catalogues')
            }
          >
            E-Catalogue
          </a>



          <a
            href="#products"
            onClick={(event) =>
              handleTileNavigation(event, 'visualizer')
            }
          >
            Digital Showroom
          </a>



          <a
            className="footer-sub-link"
            href="#products"
            onClick={(event) =>
              handleTileNavigation(event, 'calculator')
            }
          >
            ↳ Tile calculator
          </a>



          <a
            href="#certificates"
            onClick={(event) =>
              handlePageNavigation(event, 'certificates')
            }
          >
            Certificates
          </a>



          <a
            href="#contact"
            onClick={(event) =>
              handlePageNavigation(event, 'contact')
            }
          >
            Contact Us
          </a> */}
        </div>

        {/* Product sizes linking to catalogues */}


        <div className="footer-links footer-sizes" >


          <span>PRODUCT SIZES</span>

          {visibleSizes.map((size) => (
            <a
              href="#tiles/catalogues"
              key={size}
              onClick={(event) =>
                handleTileNavigation(
                  event,
                  'catalogues',
                  sizeFilters[size] ?? null,
                )
              }
            >
              {size.replace(' mm', '')}
            </a>
          ))}
        </div>

        {/* Office addresses */}


        <div className="footer-note footer-addresses">


          <span>REGISTERED OFFICE</span>



          <p>
            10-3-71/3/A, 3rd Floor,


            <br />
            Teachers Colony, East Marredpally,


            <br />
            Secunderabad – 500026,


            <br />
            Telangana, India
          </p>


          <span>CORPORATE OFFICE</span>


          <p>
            Siromani 142, Ground Floor,


            <br />
            G-15, Near Eden Ceramic,


            <br />
            NH-8A, Lalpar, Morbi-2,


            <br />
            Gujarat, India
          </p>
        </div>

        {/* Contact information */}


        <div className="footer-note footer-contact">


          <span>CONTACT US</span>



          <p className="footer-company">
            VENTOZZA SURFACES
          </p>



          <a href="mailto:sales@ventozzasurfaces.com">
            sales@ventozzasurfaces.com
          </a>



          <a
            href="#contact"
            onClick={(event) =>
              handlePageNavigation(event, 'contact')
            }
          >
            Request a call back ↗︎
          </a>



          <a
            href="https://www.ventozzasurfaces.com"
            target="_blank"
            rel="noreferrer"
          >
            www.ventozzasurfaces.com ↗︎
          </a>
        </div>
      </div>

      {/* Footer bottom */}


      <div className="footer-bottom">
        <span>© 2026 VENTOZZA SURFACES. ALL RIGHTS RESERVED.</span>
        {/* <span aria-hidden="true">|</span> */}
        {/* <a href="#privacy" onClick={(event) => handlePageNavigation(event, 'privacy')}>Privacy Policy</a> */}
        <span aria-hidden="true">|</span>
        <a href="#site-overview" onClick={(event) => handlePageNavigation(event, 'sitemap')}>Site Overview</a>
        <span aria-hidden="true">|</span>
        <a href="https://ndataviso.com/" target="_blank" rel="noopener noreferrer">Developed by NDataViso</a>
      </div>
    </footer>
  )
}
