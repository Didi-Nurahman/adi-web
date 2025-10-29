"use client"

import { useMemo } from "react"
import Reveal from '@/components/ui/Reveal'
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import Link from 'next/link'

export default function Services() {
  const services = useMemo(
    () => [
      {
        key: "product-source",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Product Source",
        description:
          "Anda tidak perlu repot mencari supplier untuk barang yang Anda butuhkan, sebab kami berkomitmen melayani proses pengadaan barang di China",
      },
      {
        key: "logistic",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Logistic",
        description:
          "Kami berkomitmen untuk mendistribusikan barang Anda baik barang FCL maupun LCL. Anda dapat mempercayakan kepada kami untuk proses pengemasan / loading barang",
      },
      {
        key: "international-freight-forward",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "International Freight Forward",
        description:
          "Kami menyediakan semua jalur pengiriman yaitu melalui laut FCL (Full Container Load), LCL (Less Container Load) dan Air Freight (Udara)",
      },
      {
        key: "warehouse",
        image:
         "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Warehouse",
        description:
          "Sebagai perusahaan logistik yang berintegritas, kami menyediakan gudang penyimpanan dengan lokasi strategis untuk mendukung sistem operasional baik di Indonesia (Tangerang) maupun China (Yiwu)",
      },
      {
        key: "custom-clear",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Custom Clear",
        description:
          "Kami akan membantu pengurusan shipment atau kargo Anda baik untuk kebutuhan ekspor maupun impor seperti pajak, kepabeanan, dan dokumen terkait supaya barang dapat di distribusikan dari atau ke negara tujuan",
      },
      {
        key: "door-to-door",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Door to Door Service",
        description:
          "Layanan pengiriman dari pintu ke pintu dengan pelacakan real-time.",
      },
      {
        key: "lartas-fasilitas",
        image:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Lartas & Fasilitas",
        description:
          "Kami menyediakan layanan pengiriman dengan menjemput barang dari gudang atau tempat yang sudah Anda tentukan. Pengiriman dengan metode ini akan menghemat waktu pengeluaran dan proses pengiriman barang logistik Anda pun menjadi lebih cepat.",
      },
    ],
    []
  )

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Layanan Kami
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Jelajahi ragam layanan yang kami sediakan untuk mendukung operasional logistik Anda
            </p>
          </Reveal>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="!pb-12"
        >
          {services.map((service) => (
            <SwiperSlide key={service.key}>
              <Reveal>
                <div className="relative group">
                  <div
                    className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  >
                    <Link href={`/services/${service.key}`} className="block">
                      <div className="h-52 md:h-64 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={400}
                          height={300}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex flex-col h-[270px]">
                        <h3 className="text-xl font-bold text-primary mb-3 text-center">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-center flex-grow text-sm">
                          {service.description}
                        </p>
                        <div className="mt-4 text-center">
                          <span className="inline-block text-secondary font-semibold hover:text-primary transition">Lihat Detail →</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </SwiperSlide>
          ))}

          {/* Custom Navigation Buttons */}
          <div className="swiper-button-prev !text-primary !w-12 !h-12 !bg-white !rounded-full !shadow-lg after:!text-lg hover:!bg-secondary hover:!text-white transition-all duration-300"></div>
          <div className="swiper-button-next !text-primary !w-12 !h-12 !bg-white !rounded-full !shadow-lg after:!text-lg hover:!bg-secondary hover:!text-white transition-all duration-300"></div>
        </Swiper>
      </div>
    </section>
  )
}
