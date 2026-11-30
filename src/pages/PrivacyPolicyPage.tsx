import { useEffect } from 'react'
import './PrivacyPolicyPage.css'

function Breadcrumb({ current }: { current: string }) {
  return <div className="policy-breadcrumb"><a href="#home">Home</a><span aria-hidden="true">›</span><span>{current}</span></div>
}

export default function PrivacyPolicyPage() {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    if (!sectionId.startsWith('privacy-')) return
    requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ block: 'start' }))
  }, [])

  return <section className="site-policy-page">
    <Breadcrumb current="Privacy Policy" />
    <div className="site-policy-content">
      <header className="site-policy-heading">
        <span className="eyebrow"><i /> VENTOZZA · YOUR INFORMATION</span>
        <h1>Privacy Policy</h1>
        <p>How VENTOZZA Surfaces handles information you choose to share through this website.</p>
        <small>Last updated: 30 November 2026</small>
      </header>

      <div className="site-policy-body">
        <section>
          <h2>Information you provide</h2>
          <p>If you send an enquiry or callback request, the form may ask for your name, email address, phone number and details about the tiles or project you are asking about. Please do not include sensitive personal, financial or identity information.</p>
        </section>

        <section>
          <h2>How enquiry information is used</h2>
          <p>We use the details you submit to respond to your request, provide product or project guidance, and follow up about the enquiry. The site sends form submissions through FormSubmit to the VENTOZZA sales inbox at <a href="mailto:sales@ventozzasurfaces.com">sales@ventozzasurfaces.com</a>. FormSubmit processes submissions as a third-party service under its own terms and privacy practices.</p>
        </section>

        <section>
          <h2>Third-party services and links</h2>
          <p>Some controls open external services, including Google Maps and Google Translate. If you choose to use them, those services may process information according to their own privacy policies. This website does not control their data practices.</p>
        </section>

        <section>
          <h2>Storage and retention</h2>
          <p>This website has no customer account or enquiry database. Enquiry messages are delivered to the sales inbox through FormSubmit; the service provider and VENTOZZA’s email handling determine how those messages are retained. To ask about an enquiry you submitted, contact <a href="mailto:sales@ventozzasurfaces.com">sales@ventozzasurfaces.com</a>.</p>
        </section>

        <section id="privacy-disclaimer" className="policy-anchor-section">
          <h2>Website Disclaimer</h2>
          <p>Tile photographs, room applications, colours and finishes on this site are for product discovery and reference. Screen settings, lighting and natural surface variation can affect appearance. Check the matching catalogue and confirm the exact product, finish and suitability with the VENTOZZA team before making a purchase or installation decision.</p>
        </section>

        <section id="privacy-caution" className="policy-anchor-section">
          <h2>Caution Notice</h2>
          <p>Displayed dimensions, catalogue details and product availability should be confirmed for the specific design and project. Installation conditions and technical suitability can vary; consult the product documentation and a qualified tile professional before installation.</p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>For questions about this policy or information included in an enquiry, email <a href="mailto:sales@ventozzasurfaces.com">sales@ventozzasurfaces.com</a>.</p>
        </section>
      </div>
    </div>
  </section>
}
