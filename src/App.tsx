import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { LogoStrip } from './components/LogoStrip'
import { CapabilitiesBento } from './components/CapabilitiesBento'
import { ServicesSection } from './components/ServicesSection'
import { WorkSection } from './components/WorkSection'
import { Footer } from './components/Footer'
import { ProjectModal } from './components/ProjectModal'
import { FigmaPage } from './components/FigmaPage'
import { UiUxShowcasePage } from './components/UiUxShowcasePage'
import { InfrastructurePage } from './components/InfrastructurePage'
import { BrandGraphicsPage } from './components/BrandGraphicsPage'

type ActiveView = 'home' | 'figma' | 'uiux' | 'infra' | 'brand'

function getViewFromHash(): ActiveView {
  if (window.location.hash === '#figma') return 'figma'
  if (window.location.hash === '#uiux') return 'uiux'
  if (window.location.hash === '#infra' || window.location.hash === '#database') {
    return 'infra'
  }
  if (window.location.hash === '#brand') return 'brand'
  return 'home'
}

export function App() {
  const [view, setView] = useState<ActiveView>(getViewFromHash)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalScope, setModalScope] = useState<string | undefined>(undefined)

  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openFigmaPage = () => {
    if (window.location.hash !== '#figma') {
      window.location.hash = '#figma'
    }
    setView('figma')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openUiUxPage = () => {
    if (window.location.hash !== '#uiux') {
      window.location.hash = '#uiux'
    }
    setView('uiux')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openInfraPage = () => {
    if (window.location.hash !== '#infra') {
      window.location.hash = '#infra'
    }
    setView('infra')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openBrandPage = () => {
    if (window.location.hash !== '#brand') {
      window.location.hash = '#brand'
    }
    setView('brand')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const returnToHome = () => {
    if (
      window.location.hash === '#figma' ||
      window.location.hash === '#uiux' ||
      window.location.hash === '#infra' ||
      window.location.hash === '#database' ||
      window.location.hash === '#brand'
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
    setView('home')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openProjectModal = (scope?: string) => {
    setModalScope(scope)
    setModalOpen(true)
  }

  return (
    <>
      {view === 'figma' ? (
        <FigmaPage
          onBack={returnToHome}
          onBookSystem={() => openProjectModal('Figma Design Systems')}
        />
      ) : view === 'uiux' ? (
        <UiUxShowcasePage
          onBack={returnToHome}
          onOpenFigma={openFigmaPage}
          onStartDesignProject={() => openProjectModal('UI/UX Design')}
        />
      ) : view === 'infra' ? (
        <InfrastructurePage
          onBack={returnToHome}
          onBuildStack={() => openProjectModal('Database Systems')}
        />
      ) : view === 'brand' ? (
        <BrandGraphicsPage
          onBack={returnToHome}
          onStartProject={() => openProjectModal('Brand & Graphics')}
        />
      ) : (
        <div className="min-h-screen bg-white text-[#0F1115] overflow-x-clip">
          <Navbar
            onStartProject={() => openProjectModal()}
            onOpenUiUx={openUiUxPage}
            onOpenInfra={openInfraPage}
            onOpenBrandGraphics={openBrandPage}
          />

          <main>
            <HeroSection
              onBookCall={() => openProjectModal('SaaS Platforms')}
              onOpenFigma={openFigmaPage}
              onOpenInfra={openInfraPage}
            />
            <LogoStrip
              onOpenFigma={openFigmaPage}
              onOpenInfra={openInfraPage}
            />
            <CapabilitiesBento />
            <ServicesSection
              onSelectService={(serviceTitle) => openProjectModal(serviceTitle)}
              onOpenFigma={openFigmaPage}
              onOpenUiUx={openUiUxPage}
              onOpenInfra={openInfraPage}
              onOpenBrandGraphics={openBrandPage}
            />
            <WorkSection onStartProject={openProjectModal} />
          </main>

          <Footer onStartProject={() => openProjectModal()} />
        </div>
      )}

      <ProjectModal
        open={modalOpen}
        initialService={modalScope}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}

export default App
