import { useEffect, useState, useCallback } from "react";
import ProductCard from "../../components/Product";
import { axiosApi } from "../../lib/axios";
import { useNavigate } from "react-router-dom";
import { MdShoppingCart } from "react-icons/md";
import Select from "react-select";
import { debounce } from "../../utils/debounce";

interface ProductList {
  _id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
  createdAt: Date;
}

export default function ProductsPage() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState<ProductList[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (query: string = "", categoryFilter = "All") => {
    try {
      setLoading(true);

      const res = await axiosApi.get("/product", {
        params: {
          search: query || undefined,
          categoryId: categoryFilter !== "All" ? categoryFilter : undefined,
        },
      });

      const data: ProductList[] = res?.data?.data;

      setFiltered(data);

      const uniqueCats = ["All", ...new Set(data?.map((p) => p?.category))];
      setCategories(uniqueCats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const debounceSearch = useCallback(
    debounce((value: string, cat: string) => {
      fetchProducts(value, cat);
    }, 500),
    []
  );

  useEffect(() => {
    debounceSearch(search, category);
  }, [search, category]);

  return (
    <div className="min-h-screen from-blue-50 to-gray-100 p-6">
      <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Products</h1>

        <button
          className="flex items-center cursor-pointer gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-black transition"
          onClick={() => navigate("/cart")}
        >
          <MdShoppingCart size={22} />
          Cart
        </button>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-md mb-8 flex flex-col md:flex-row gap-4 md:items-center">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full md:w-1/3 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="w-full md:w-1/4">
          <Select
            value={{ label: category, value: category }}
            onChange={(option) => setCategory(option?.value ?? "All")}
            options={categories?.map((c) => ({
              label: c,
              value: c,
            }))}
            className="text-sm"
            styles={{
              control: (base) => ({
                ...base,
                minHeight: "48px",
                borderRadius: "12px",
                boxShadow: "none",
                border: "1px solid #CBD5E1",
                paddingLeft: "2px",
                "&:hover": {
                  borderColor: "#3B82F6",
                },
              }),
            }}
          />
        </div>
      </div>

      {loading && (
        <p className="text-center text-lg font-semibold text-gray-600 animate-pulse">
          Loading products...
        </p>
      )}

      {!loading && filtered?.length === 0 && (
        <p className="text-center text-gray-600 text-lg">No products found</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {!loading &&
          filtered.map((item) => (
            <ProductCard
              key={item?._id}
              _id={item?._id}
              image={item?.imageUrl}
              name={item?.name}
              price={item?.price}
            />
          ))}
      </div>
    </div>
  );
}
