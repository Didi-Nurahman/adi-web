import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'

export default function Testimonials() {
  const testimonials = [
    {
      name: "PT. Mandiri Jaya",
      position: "CEO",
      image: "https://i.pravatar.cc/100?img=12",
      content: "Adi Pragata telah menjadi mitra terpercaya kami selama 3 tahun. Layanan mereka sangat profesional, sistem tracking real-time sangat membantu, dan barang selalu sampai tepat waktu. Highly recommended!"
    },
    {
      name: "CV. Sukses Makmur",
      position: "Operations Manager",
      image: "https://i.pravatar.cc/100?img=32",
      content: "Sistem tracking yang real-time sangat membantu kami memantau pengiriman. Tim customer service Adi Pragata sangat responsif dan profesional. Mereka benar-benar memahami kebutuhan bisnis kami."
    },
    {
      name: "PT. Global Trading",
      position: "CEO",
      image: "https://i.pravatar.cc/100?img=56",
      content: "Kualitas layanan yang konsisten dan harga yang kompetitif membuat kami puas. Adi Pragata memberikan solusi logistik yang tepat dan efisien untuk kebutuhan bisnis kami."
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Testimoni Klien Kami
            </h2>
          </Reveal>
          <Reveal delayMs={200}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kepuasan klien adalah prioritas utama kami. Dengarkan pengalaman mereka bekerja sama dengan kami.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delayMs={200 + index * 200}>
              <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
