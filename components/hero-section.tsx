import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TeamGallery } from "@/components/team-gallery"
import styles from "./hero-section.module.css"

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Guardião das Novas Tecnologias</p>
        <h1 id="home-hero-title" className={styles.heading}>
          <span className={styles.headingLead}>Transformamos visões em</span>
          experiências digitais
        </h1>
        <p className={styles.description}>Websites, software e comunicação para a tua empresa.<br className={styles.desktopBreak} /> Uma equipa em Bissau, pronta para dar forma às tuas ideias.</p>
        <Link href="/contacto" className={styles.primaryAction}>
          Pedir um orçamento <span aria-hidden="true"><ArrowRight size={17} /></span>
        </Link>
      </div>
      <TeamGallery />
      <div className={`brand-gold-panel ${styles.serviceBand}`}>
      <div className={styles.services}>
        <Link href="/servicos">
          <h2>Websites e software</h2>
          <p>Da presença online às ferramentas que fazem a tua empresa funcionar.</p>
        </Link>
        <Link href="/servicos">
          <h2>Design e comunicação</h2>
          <p>Identidade, conteúdo e campanhas que dão voz à tua marca.</p>
        </Link>
        <Link href="/quem-somos">
          <h2>Conhece a nossa equipa <ArrowRight size={15} aria-hidden="true" /></h2>
          <p>Pessoas, competências e criatividade. Descobre quem faz acontecer.</p>
        </Link>
      </div>
      </div>
    </section>
  )
}
