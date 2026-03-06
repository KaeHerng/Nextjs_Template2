// import FlipCard from "./FlipCard";
import FlipCard from "@/components/FlipCard";

export default function ProductGrid({ products = [] }) {
  return (
    <div className="p-8 bg-slate-100">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product, index) => (
          <FlipCard
            key={index}
            frontContent={
              <div className="w-full h-full bg-white rounded-lg shadow-lg p-4 flex flex-col items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-48 h-48 object-contain mb-4"
                />
                <h2 className="text-xl font-bold">{product.name}</h2>
                <p className="text-gray-600">{product.price}</p>
              </div>
            }
            backContent={
              <div className="w-full h-full bg-white rounded-lg shadow-lg p-4 flex flex-col items-center justify-center">
                <h3 className="text-lg font-semibold mb-2">Product Details</h3>
                <p className="text-gray-600 text-center mb-4">{product.description}</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                  Add to Cart
                </button>
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}
