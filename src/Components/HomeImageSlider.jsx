import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '../Styles/HomeimageSlider.css';

// import required modules
import { Pagination , Navigation ,Autoplay} from 'swiper/modules';



 const images = [
    {
      src: "/01.jpeg",
      alt: "School Event 1",
      title:'Shree VijayLaxmi Higher secondary academy'
    },
    {
      src: "/02.jpeg",
      alt: "School Event 2",
      title:'Our Progress'

    },
    {
      src: "/03.jpeg",
      alt: "School Event 3",
      title:'Success '

    },
    // {
    //   src: "/04.jpeg",
    //   alt: "Annual Function",
    // },
    {
      src: "/01.jpeg",
      alt: "Sports Day",
      title:'Shree VijayLaxmi Higher secondary academy'

    },
    {
      src: "/02.jpeg",
      alt: "Science Exhibition",
      title:'Shree VijayLaxmi Higher secondary academy'

    },
  ];

export default function HomeImageSlider() {
  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        }}
        autoplay={{
            delay:2000,
            disableOnInteraction:false
        }}
        navigation={true}
        modules={[Pagination , Navigation,Autoplay]}
        className="mySwiper"
      >
        {images.map((img, index)=>(
            <SwiperSlide  key={index}>
                <img src={img.src} alt={img.alt} />
                <h2>{img.title}</h2>
            </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
