"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


import React from 'react'
import img1 from "../../../../public/images/grocery-banner-2.jpeg"
import img2 from "../../../../public/images/grocery-banner.png"
import img4 from "../../../../public/images/slider-image-2.jpeg"
import img5 from "../../../../public/images/slider-image-3.jpeg"
import Image from 'next/image'
import { Autoplay } from 'swiper/modules';



Autoplay



export default function MainSlider() {
  return <>
  <div className="container mx-auto w-[80%] flex my-6">
    <div className="w-3/4">
    
     <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay ={{
        delay : 900
      }}
    >
      <SwiperSlide><Image priority className='w-full h-100 object-center' src={img1} alt=''/> </SwiperSlide>
      <SwiperSlide><Image priority className='w-full h-100 object-center' src={img4} alt=''/> </SwiperSlide>
      <SwiperSlide><Image priority className='w-full h-100 object-center' src={img5} alt=''/> </SwiperSlide>

    </Swiper>
    </div>
    <div className="w-1/4">
    <Image priority className='w-full h-50 object-center' src={img2} alt=''/>
    <Image priority className='w-full h-50 object-center' src={img4} alt=''/>
    </div>



  </div>
  
  </>
}
