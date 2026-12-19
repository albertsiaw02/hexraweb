import { useEffect, useState } from 'react'
import { GlassNav, type GlassNavTarget } from './components/GlassNav'
import { ShaderBackdrop } from './components/ShaderBackdrop'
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
import { SaasPage } from './components/SaasPage'

type ActiveView = 'home' | 'figma' | 'uiux' | 'infra' | 'brand' | 'saas'

function getViewFromHash(): ActiveView {
  if (window.location.hash === '#figma') return 'figma'
  if (window.location.hash === '#uiux') return 'uiux'
  if (window.location.hash === '#infra' || window.location.hash === '#database') {
    return 'infra'
  }
  if (window.location.hash === '#brand') return 'brand'
  if (window.location.hash === '#saas') return 'saas'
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

  const openSaasPage = () => {
    if (window.location.hash !== '#saas') {
      window.location.hash = '#saas'
    }
    setView('saas')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const returnToHome = () => {
    if (
      window.location.hash === '#figma' ||
      window.location.hash === '#uiux' ||
      window.location.hash === '#infra' ||
      window.location.hash === '#database' ||
      window.location.hash === '#brand' ||
      window.location.hash === '#saas'
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
    setView('home')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openServices = () => {
    returnToHome()
    window.setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
    }, 0)
  }

  const navigateFromGlassNav = (target: GlassNavTarget) => {
    if (target === 'home') returnToHome()
    if (target === 'services') openServices()
    if (target === 'uiux') openUiUxPage()
    if (target === 'brand') openBrandPage()
    if (target === 'infra') openInfraPage()
    if (target === 'saas') openSaasPage()
  }

  const openProjectModal = (scope?: string) => {
    setModalScope(scope)
    setModalOpen(true)
  }

  return (
    <>
      <ShaderBackdrop />
      <div className="relative z-10">
        {view === 'figma' ? (
          <FigmaPage
            onBookSystem={() => openProjectModal('Figma Design Systems')}
            onNavigate={navigateFromGlassNav}
          />
        ) : view === 'uiux' ? (
          <UiUxShowcasePage
            onOpenFigma={openFigmaPage}
            onStartDesignProject={() => openProjectModal('UI/UX Design')}
            onNavigate={navigateFromGlassNav}
          />
        ) : view === 'infra' ? (
          <InfrastructurePage
            onBuildStack={() => openProjectModal('Database Systems')}
            onNavigate={navigateFromGlassNav}
          />
        ) : view === 'brand' ? (
          <BrandGraphicsPage
            onStartProject={() => openProjectModal('Brand & Graphics')}
            onNavigate={navigateFromGlassNav}
          />
        ) : view === 'saas' ? (
          <SaasPage
            onBack={returnToHome}
            onStartProject={() => openProjectModal('SaaS Platforms')}
            onOpenInfra={openInfraPage}
            onOpenBrandGraphics={openBrandPage}
            onNavigate={navigateFromGlassNav}
          />
        ) : (
          <div className="min-h-screen bg-transparent text-[#0F1115] overflow-x-clip">
            <GlassNav
              onNavigate={navigateFromGlassNav}
              onStartProject={() => openProjectModal()}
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
                onOpenSaas={openSaasPage}
              />
              <WorkSection onStartProject={openProjectModal} />
            </main>

            <Footer onStartProject={() => openProjectModal()} />
          </div>
        )}
      </div>

      <ProjectModal
        open={modalOpen}
        initialService={modalScope}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}

export default App
