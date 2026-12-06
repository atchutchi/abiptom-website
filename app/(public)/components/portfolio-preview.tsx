import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { caseStudies } from "@/lib/case-studies"

export function PortfolioPreview() {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
      {caseStudies.slice(0, 3).map(project => (
        <article key={project.slug}>
          <Link href={`/blog/${project.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-obys-gold">
            <div className="relative aspect-[16/10] overflow-hidden bg-obys-dark">
              <Image
                src={project.portfolioImage}
                alt={`Apresentação de ${project.client} em dispositivos`}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
            </div>
            <div className="pt-5">
              <p className="text-sm text-obys-gold">{project.category}</p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="font-display text-3xl leading-tight text-white group-hover:text-obys-gold transition-colors">{project.client}</h3>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-obys-gold" aria-hidden="true" />
              </div>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-white/75">{project.description}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  )
}
