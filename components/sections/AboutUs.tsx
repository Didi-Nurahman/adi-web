import Reveal from '@/components/ui/Reveal'

export default function AboutUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
              About Us
            </h2>
          </Reveal>

          <Reveal delayMs={200}>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>Adi Pragata</strong> adalah perusahaan logistik terdepan yang telah dipercaya oleh ratusan 
                klien untuk menyediakan solusi logistik yang komprehensif dan profesional. Dengan lebih dari 10 tahun 
                pengalaman di industri logistik, kami telah membangun reputasi yang solid sebagai mitra terpercaya 
                yang memahami kompleksitas kebutuhan logistik modern.
              </p>
              <br />
              <p className="text-lg text-gray-700 leading-relaxed">
                Kami menghadirkan rangkaian layanan logistik yang lengkap, mulai dari <em>warehouse management</em>, 
                <em>freight forwarding</em>, hingga <em>door-to-door delivery</em> dengan standar internasional. 
                Tim ahli kami yang berpengalaman berkomitmen untuk memberikan solusi logistik yang inovatif, 
                efisien, dan disesuaikan dengan kebutuhan spesifik setiap klien, memastikan setiap pengiriman 
                berjalan lancar dan tepat waktu.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
