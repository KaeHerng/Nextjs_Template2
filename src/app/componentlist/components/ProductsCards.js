import React from "react";

const ProductCard = ({ products }) => {
  const { category, title, price, image, bgColor = "bg-orange-500", priceColor = "text-orange-500" } = products;

  return (
    <div className={`relative overflow-hidden rounded-lg max-w-xs shadow-lg group ${bgColor}`}>
      {/* Background Pattern */}
      <svg
        className="absolute bottom-0 left-0 mb-8 scale-150 group-hover:scale-[1.65] transition-transform duration-500"
        viewBox="0 0 375 283"
        fill="none"
        style={{ opacity: 0.1 }}>
        <rect
          x="159.52"
          y="175"
          width="152"
          height="152"
          rx="8"
          transform="rotate(-45 159.52 175)"
          fill="white"
        />
        <rect
          y="107.48"
          width="152"
          height="152"
          rx="8"
          transform="rotate(-45 0 107.48)"
          fill="white"
        />
      </svg>

      {/* Image Section */}
      <div className="relative pt-10 px-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
        <div
          className="absolute w-48 h-48 bottom-0 left-0 -mb-24 ml-3"
          style={{
            background: "radial-gradient(black, transparent 60%)",
            transform: "rotate3d(0, 0, 1, 20deg) scale3d(1, 0.6, 1)",
            opacity: 0.2,
          }}
        />
        <img
          className="relative w-40 rounded-md drop-shadow-lg"
          src={image}
          alt={title}
        />
      </div>

      {/* Text Section */}
      <div className="relative text-white px-6 pb-6 mt-6">
        <span className="block opacity-75 -mb-1">{category}</span>

        <div className="flex justify-between items-center">
          <span className="font-semibold text-xl">{title}</span>

          <span
            className={`bg-white rounded-full ${priceColor} text-xs font-bold px-3 py-2`}
          >
            {price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
