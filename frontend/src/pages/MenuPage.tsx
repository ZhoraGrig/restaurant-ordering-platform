import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../api/categories';
import { getProducts } from '../api/products';
import { useCart } from '../contexts/CartContext';
import type { Product, Category } from '../types';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories });
  const { data: products, isLoading } = useQuery({
    queryKey: ['products', selectedCategory],
    queryFn: () => getProducts(selectedCategory || undefined),
  });
  const { addItem } = useCart();

  const grouped = useMemo(() => {
    if (!products || selectedCategory) return null;
    const map = new Map<string, { category: Category; products: Product[] }>();
    for (const p of products) {
      const cat = p.categoryId as Category;
      if (!cat?._id) continue;
      if (!map.has(cat._id)) {
        map.set(cat._id, { category: cat, products: [] });
      }
      map.get(cat._id)!.products.push(p);
    }
    return Array.from(map.values());
  }, [products, selectedCategory]);

  const handleAdd = (p: Product) => {
    addItem({ productId: p._id, name: p.name, price: p.price, quantity: 1, image: p.image });
    toast.success(`${p.name} added to cart`);
  };

  return (
    <div className="flex gap-8">
      <aside className="hidden w-48 shrink-0 md:block">
        <h3 className="mb-3 font-semibold text-gray-700">Categories</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setSelectedCategory('')}
              className={`w-full rounded px-3 py-2 text-left text-sm ${!selectedCategory ? 'bg-orange-100 font-medium text-orange-700' : 'hover:bg-gray-100'}`}
            >
              All
            </button>
          </li>
          {categories?.map((c) => (
            <li key={c._id}>
              <button
                onClick={() => setSelectedCategory(c._id)}
                className={`w-full rounded px-3 py-2 text-left text-sm ${selectedCategory === c._id ? 'bg-orange-100 font-medium text-orange-700' : 'hover:bg-gray-100'}`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1">
        {/* Mobile category tabs */}
        <div className="mb-4 flex gap-2 overflow-x-auto md:hidden">
          <button
            onClick={() => setSelectedCategory('')}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${!selectedCategory ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
          >
            All
          </button>
          {categories?.map((c) => (
            <button
              key={c._id}
              onClick={() => setSelectedCategory(c._id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${selectedCategory === c._id ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {isLoading ? (
          <Spinner />
        ) : !products?.length ? (
          <p className="py-12 text-center text-gray-500">No products found</p>
        ) : grouped ? (
          <div className="space-y-10">
            {grouped.map(({ category, products: catProducts }) => (
              <section key={category._id}>
                <h2 className="mb-4 text-xl font-bold text-gray-900">{category.name}</h2>
                <ProductGrid products={catProducts} onAdd={handleAdd} />
              </section>
            ))}
          </div>
        ) : (
          <ProductGrid products={products} onAdd={handleAdd} />
        )}
      </div>
    </div>
  );
}

function ProductGrid({ products, onAdd }: { products: Product[]; onAdd: (p: Product) => void }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div
          key={p._id}
          className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
        >
          {p.image && (
            <img
              src={p.image}
              alt={p.name}
              className="h-48 w-full object-cover"
            />
          )}
          <div className="p-4">
            <h3 className="font-semibold text-gray-900">{p.name}</h3>
            {p.description && (
              <p className="mt-1 text-sm text-gray-500">{p.description}</p>
            )}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-bold text-orange-600">
                ${p.price.toFixed(2)}
              </span>
              <button
                onClick={() => onAdd(p)}
                className="rounded bg-orange-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-orange-600"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
