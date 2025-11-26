import toast from "react-hot-toast";
import { axiosApi } from "../lib/axios";

type ProductProps = {
  _id: string;
  image: string;
  name: string;
  price: number;
};

export default function ProductCard({ _id, image, name, price }: ProductProps) {
  const addToCart = async () => {
    try {
      await axiosApi.post("/cart/add", {
        productId: _id,
        quantity: 1,
      });

      toast.success("Added to cart!");
    } catch (e) {
      console.log(e);
      toast.error("Unable to add item to the cart.");
    }
  };

  return (
    <div
      className="
      bg-white rounded-xl shadow-sm border border-gray-100
      hover:shadow-xl hover:-translate-y-1
      transition-all duration-300 p-4
      cursor-pointer
    "
    >
      <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
        {name}
      </h3>

      <p className="text-blue-600 font-bold text-xl mt-1">₹{price}</p>

      <button
        onClick={addToCart}
        className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors cursor-pointer"
      >
        Add to Cart
      </button>
    </div>
  );
}
