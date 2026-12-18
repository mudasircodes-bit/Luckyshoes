
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { supabase } from '../services/supabase'

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedCategory = searchParams.get('category') || 'All'

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const categories = ['All', 'Women', 'Children', 'Joggers', 'Casual']

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      setError('')

      const { data, error } = await supabase
        .from('products')
        .select(
          'id, name, brand, category, style, price, image_url, is_active, is_on_sale, sale_price, stock_quantity'
        )
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Products loading error:', error)
        setError('Unable to load products. Please try again.')
      } else {
        setProducts(data || [])
      }

      setLoading(false)
    }

    fetchProducts()
  }, [])

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category })
    }
  }

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'All') return true

    if (selectedCategory === 'Women' || selectedCategory === 'Children') {
      return product.category === selectedCategory
    }

    return product.style === selectedCategory
  })

  const isOnSale = (product) =>
    product.is_on_sale === true &&
    product.sale_price !== null &&
    Number(product.sale_price) > 0 &&
    Number(product.sale_price) < Number(product.price)

  const isOutOfStock = (product) =>
    Number(product.stock_quantity || 0) <= 0

  const formatPrice = (price) =>
    Number(price).toLocaleString('en-PK')

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-orange-600 font-semibold tracking-widest uppercase text-sm">
          Our Collection
        </p>

        <h1 className="text-4xl font-black mt-3">
          Find Your Perfect Pair
        </h1>

        <p className="text-gray-500 mt-3">
          Explore footwear collections for women and children.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selectedCategory === category
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && (
        <p className="text-center text-gray-500 py-16">
          Loading products...
        </p>
      )}

      {!loading && error && (
        <p className="text-center text-red-600 py-16">
          {error}
        </p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <ShoppingBag size={45} className="mx-auto text-gray-400" />

          <h2 className="text-xl font-bold mt-5">
            No Products Available
          </h2>

          <p className="text-gray-500 mt-2">
            No products found in this collection yet.
          </p>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group border border-gray-100 rounded-2xl overflow-hidden"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative h-72 bg-gray-100 overflow-hidden">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className={`w-full h-full object-cover group-hover:scale-105 transition duration-500 ${
                        isOutOfStock(product) ? 'opacity-70' : ''
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image Available
                    </div>
                  )}

                  {isOnSale(product) && !isOutOfStock(product) && (
                    <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                      SALE
                    </span>
                  )}

                  {isOutOfStock(product) && (
                    <span className="absolute top-4 left-4 bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                      OUT OF STOCK
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-5">
                <p className="text-sm text-orange-600 font-semibold">
                  {product.brand || 'Lucky Shoes'}
                </p>

                <h2 className="text-lg font-bold mt-1">
                  {product.name}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  {product.category}
                  {product.style ? ` • ${product.style}` : ''}
                </p>

                <div className="flex justify-between items-center mt-5 gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {isOnSale(product) ? (
                        <>
                          <span className="font-black text-xl text-red-600">
                            Rs. {formatPrice(product.sale_price)}
                          </span>

                          <span className="text-sm text-gray-400 line-through">
                            Rs. {formatPrice(product.price)}
                          </span>
                        </>
                      ) : (
                        <span className="font-black text-xl">
                          Rs. {formatPrice(product.price)}
                        </span>
                      )}
                    </div>

                    {isOutOfStock(product) && (
                      <p className="text-red-600 text-xs font-bold mt-2">
                        Currently unavailable
                      </p>
                    )}
                  </div>

                  {isOutOfStock(product) ? (
                    <span
                      className="bg-gray-200 text-gray-500 p-3 rounded-full cursor-not-allowed"
                      title="Out of stock"
                    >
                      <ShoppingBag size={18} />
                    </span>
                  ) : (
                    <Link
                      to={`/product/${product.id}`}
                      className="bg-black text-white p-3 rounded-full hover:bg-orange-600 transition"
                      aria-label={`View ${product.name}`}
                    >
                      <ShoppingBag size={18} />
                    </Link>
                  )}
                </div>

                {isOutOfStock(product) && (
                  <Link
                    to={`/product/${product.id}`}
                    className="block text-center text-sm text-gray-600 underline mt-3"
                  >
                    View product details
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Shop
