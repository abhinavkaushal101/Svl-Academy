import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import '../Styles/Swiper.css';

// import required modules
import { Pagination,Autoplay, Navigation } from 'swiper/modules';

export default function HeroSlider() {
  return (
    <>
      <Swiper
        pagination={{
          type: 'progressbar',
        }}
        autoplay={{
            delay:2000,
            disableOnInteraction:false
        }}
        navigation={true}
        modules={[Pagination,Autoplay, Navigation]}
        className="mySwiper md:h-[100vh] h-[70vh]"
      >
        <SwiperSlide><img src="https://igntu.ac.in/HomeSliderNew/Images/ScienceDay25.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://igntu.ac.in/HomeSliderNew/Images/VC-Meet-President-25.jpg" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://igntu.ac.in/HomeSliderNew/Images/ScienceDay25.jpg" alt="" /></SwiperSlide>
      </Swiper>
    </>
  );
}
