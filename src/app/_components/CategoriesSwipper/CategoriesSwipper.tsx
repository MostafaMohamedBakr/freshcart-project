"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { category } from '@/types/category.type';
import Image from 'next/image';

export default function CategoriesSwipper({ categories } : {categories : category[]}) {
  return <>
    <div className="container w-[80%] mx-auto">
      <Swiper
        spaceBetween={0}
        slidesPerView={5}
        modules={[Autoplay]}
        autoplay={{ delay: 1000 }}
        breakpoints={{
          640: {
            slidesPerView: 2
          },
          768: {
            slidesPerView: 4
          },
          1024: {
            slidesPerView: 5
          }
        }}
      >
        {categories.map((categ : category) => {
          return <SwiperSlide key={categ._id}>
            <Image width={600} height={600} src={categ.image} className='w-full h-37.5 object-cover' alt='' />
            <p>{categ.name}</p>
          </SwiperSlide>
        })}

      </Swiper>
    </div>
  </>
}
