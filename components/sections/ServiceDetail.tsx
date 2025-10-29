import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'

export interface ServiceContent {
  key: string
  title: string
  summary: string
  heroImage: string
  highlights: string[]
  sections: Array<{ heading: string; body: string }>
}

interface ServiceDetailProps {
  service: ServiceContent
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{service.title}</h1>
          </Reveal>
          <Reveal delayMs={200}>
            <p className="text-lg text-blue-100 max-w-3xl">{service.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {service.highlights.map((h, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="text-primary font-semibold">{h}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-8">
                {service.sections.map((s, i) => (
                  <div key={i}>
                    <h2 className="text-2xl font-bold text-primary mb-3">{s.heading}</h2>
                    <p className="text-gray-700 leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link href="/contact" className="inline-block bg-secondary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary transition">
                  Konsultasi Layanan
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={200}>
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  width={800}
                  height={600}
                  className="w-full h-80 object-cover"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}


