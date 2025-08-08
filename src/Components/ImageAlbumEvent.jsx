import React from "react";
import ModalImage from "react-modal-image";

const ImageAlbumEvent = () => {
  const images = [
    {
      src: "/01.jpeg",
      alt: "School Event 1",
    },
    {
      src: "/02.jpeg",
      alt: "School Event 2",
    },
    {
      src: "/03.jpeg",
      alt: "School Event 3",
    },
    {
      src: "/04.jpeg",
      alt: "Annual Function",
    },
    {
      src: "/01.jpeg",
      alt: "Sports Day",
    },
    {
      src: "/02.jpeg",
      alt: "Science Exhibition",
    },
  ];

  return ( 
    <section className="py-10 bg-gray-100 mx-auto md:flex justify-between">
     <div className="md:w-[50%] p-4">
       <iframe className="w-[100%] md:h-[300px]" src="https://www.youtube.com/embed/QzAOI-6BQ2I?si=Ieji0wL2eL3nhcIO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

     </div>
     <div className="md:w-[50%] p-4">
      <iframe className="w-[100%] md:h-[300px]" src="https://www.youtube.com/embed/JyMFgF-LeTo?si=viSB4xkvHBVG79s0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

     </div>
          </section>
  );
};

export default ImageAlbumEvent;
