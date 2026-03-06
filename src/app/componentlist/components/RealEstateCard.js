// import ImageSwiper from "@image-swiper";
import { ImageSwiper } from "@/components/ui/image-swiper";

export function RealEstateCard({ items }) {
  return (
    <div className="w-full max-w-[400px] rounded-xl shadow-md border border-gray-200 bg-white overflow-hidden">
      <div className="p-0">
        <ImageSwiper images={items.images} />
      </div>

      <div className="p-4 space-y-1">
        <h3 className="text-lg font-semibold">{items.name}</h3>
        <p className="text-sm text-gray-500">{items.description}</p>
        <p>
          <span className="font-semibold">{items.price}</span> night
        </p>
      </div>
    </div>
  );
}

export default RealEstateCard;
