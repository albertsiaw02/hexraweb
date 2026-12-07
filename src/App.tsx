import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { LogoStrip } from './components/LogoStrip'
import { CapabilitiesBento } from './components/CapabilitiesBento'
import { ServicesSection } from './components/ServicesSection'
import { WorkSection } from './components/WorkSection'
import { Footer } from './components/Footer'
import { ProjectModal } from './components/ProjectModal'

export function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalScope, setModalScope] = useState<string | undefined>(undefined)

  const openProjectModal = (scope?: string) => {
    setModalScope(scope)
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-white text-[#0F1115] overflow-x-clip">
      <Navbar onStartProject={() => openProjectModal()} />

      <main>
        <HeroSection onBookCall={() => openProjectModal('SaaS Platforms')} />
        <LogoStrip />
        <CapabilitiesBento />
        <ServicesSection
          onSelectService={(serviceTitle) => openProjectModal(serviceTitle)}
        />
        <WorkSection onStartProject={openProjectModal} />
      </main>

      <Footer onStartProject={() => openProjectModal()} />

      <ProjectModal
        open={modalOpen}
        initialService={modalScope}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}

export default App
