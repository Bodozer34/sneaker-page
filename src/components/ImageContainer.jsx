import React, { useState } from "react";

const images = [
  "/images/image-product-1.jpg",
  "/images/image-product-2.jpg",
  "/images/image-product-3.jpg",
  "/images/image-product-4.jpg",
];
function ImageContainer() {
  const [selectImage, setSelectImage] = useState(images[0]);
  return (
    <div className="imgbox basis-[50%] p-8 mt-8 px-4 lg:px-12">
      <div className=" lg:w-80">
        <img
          className="object-cover rounded-2xl"
          src={selectImage}
          alt="img"
        />

        <div className="flex justify-between pt-6">
          {images.map((image, index) => {
            return (
              <div className=" ">
                <img
                  key={index}
                  src={image}
                  alt="img"
                  className=" w-16 h-16 rounded-lg"
                  onClick={() => setSelectImage(image)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ImageContainer;
