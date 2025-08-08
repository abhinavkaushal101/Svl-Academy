import React from "react";
import ModalImage from "react-modal-image";

const ImageAlbum = () => {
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
    <section className="py-10 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Our Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="rounded  overflow-hidden shadow hover:shadow-lg">
             <div className="overflow-hidden">
                 <ModalImage
                small={img.src}
                large={img.src}
                hideDownload
                alt={img.alt}
                className="w-full h-64 object-cover transition-all ease-in hover:scale-[1.1]"
              />
             </div>
              <p className="text-center py-2">{img.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageAlbum;
