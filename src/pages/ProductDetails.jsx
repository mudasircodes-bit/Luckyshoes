
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, ArrowLeft, Minus, Plus, Zap } from 'lucide-react'
import { supabase } from '../services/supabase'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedImage, setSelectedImage] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      setError('')
      setProduct(null)
      setSelectedSize('')
      setSelectedColor('')
      setSelectedImage('')
      setQuantity(1)

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .eq('is_active', true)
        .maybeSingle()

      if (error) {
        console.error('Product loading error:', error)
        setError('Unable to load this product. Please try again.')
      } else if (data) {
        setProduct(data)
        setSelectedImage(data.image_url || '')
      }

      setLoading(false)
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className="text-center py-24 text-gray-500">
        Loading product...
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-red-600">{error}</h1>
        <Link to="/shop" className="inline-block bg-black text-white px-7 py-3 mt-6">
          Return to Shop
        </Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <Link to="/shop" className="inline-block bg-black text-white px-7 py-3 mt-6">
          Return to Shop
        </Link>
      </div>
    )
  }

  const sizes = Array.isArray(product.sizes) ? product.sizes : []
  const colors = Array.isArray(product.colors) ? product.colors : []
  const stock = Number(product.stock_quantity || 0)
  const price = Number(product.price || 0)

  const additionalImages = Array.isArray(product.additional_images)
    ? product.additional_images.filter((image) => typeof image === 'string' && image)
    : []

  const galleryImages = [
    product.image_url,
    ...additionalImages,
  ].filter(Boolean)

  const colorImages =
    product.color_images && typeof product.color_images === 'object'
      ? product.color_images
      : {}

  const isOnSale =
    product.is_on_sale === true &&
    product.sale_price !== null &&
    Number(product.sale_price) > 0 &&
    Number(product.sale_price) < price

  const effectivePrice = isOnSale
    ? Number(product.sale_price)
    : price

  const formatPrice = (value) =>
    Number(value).toLocaleString('en-PK')

  const getColorImage = (color) => {
    const image = colorImages[color]

    if (typeof image === 'string') return image
    if (image && typeof image.url === 'string') return image.url

    return ''
  }

  const handleColorSelect = (color) => {
    setSelectedColor(color)

    const colorImage = getColorImage(color)

    if (colorImage) {
      setSelectedImage(colorImage)
    } else {
      setSelectedImage(product.image_url || '')
    }
  }

  const getCartItem = () => ({
    id: product.id,
    name: product.name,
    brand: product.brand,
    price: effectivePrice,
    originalPrice: price,
    is_on_sale: isOnSale,
    image: product.image_url,
    size: selectedSize,
    color: selectedColor,
    quantity,
  })

  const validateSelection = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select a size and color.')
      return false
    }

    if (quantity > stock) {
      alert(`Only ${stock} item(s) are currently available.`)
      return false
    }

    return true
  }

  const handleAddToCart = () => {
    if (!validateSelection()) return

    const cartItem = getCartItem()

    const existingCart = JSON.parse(
      localStorage.getItem('luckyCart') || '[]'
    )

    const existingItem = existingCart.find(
      (item) =>
        item.id === cartItem.id &&
        item.size === cartItem.size &&
        item.color === cartItem.color
    )

    const currentQuantity = existingItem ? existingItem.quantity : 0

    if (currentQuantity + quantity > stock) {
      alert(`Only ${Math.max(0, stock - currentQuantity)} more item(s) can be added.`)
      return
    }

    if (existingItem) {
      existingItem.quantity += quantity
      existingItem.price = effectivePrice
      existingItem.originalPrice = price
      existingItem.is_on_sale = isOnSale
    } else {
      existingCart.push(cartItem)
    }

    localStorage.setItem('luckyCart', JSON.stringify(existingCart))
    alert('Product added to cart!')
  }

  const handleBuyNow = () => {
    if (!validateSelection()) return

    localStorage.setItem(
      'luckyBuyNow',
      JSON.stringify([getCartItem()])
    )

    navigate('/checkout')
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-10"
      >
        <ArrowLeft size={18} />
        Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* Product Images */}
        <div>
          <div className="relative bg-[#f3f0eb] overflow-hidden">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-[400px] md:h-[750px] object-cover"
              />
            ) : (
              <div className="w-full h-[400px] md:h-[550px] flex items-center justify-center text-gray-400">
                No Image Available
              </div>
            )}

            {isOnSale && (
              <span className="absolute top-5 left-5 bg-red-600 text-white text-sm font-bold px-5 py-2 rounded-full shadow">
                SALE
              </span>
            )}
          </div>

          {/* Additional Product Photos */}
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-4">
              {galleryImages.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`border-2 overflow-hidden ${
                    selectedImage === image
                      ? 'border-orange-600'
                      : 'border-gray-200 hover:border-gray-500'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div>
          <p className="text-orange-600 uppercase tracking-widest text-sm font-bold">
            {product.brand || 'Lucky Shoes'}
          </p>

          <h1 className="text-3xl md:text-4xl font-black mt-3">
            {product.name}
          </h1>

          <p className="text-gray-500 mt-3">
            {product.category} Collection
          </p>

          {product.style && (
            <p className="text-gray-500 mt-2">
              Style: {product.style}
            </p>
          )}

          {/* Price */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {isOnSale ? (
              <>
                <span className="text-3xl font-black text-red-600">
                  Rs. {formatPrice(effectivePrice)}
                </span>

                <span className="text-lg text-gray-400 line-through">
                  Rs. {formatPrice(price)}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold">
                Rs. {formatPrice(price)}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 mt-7 pt-7">
            <h3 className="font-bold text-lg mb-3">
              Product Description
            </h3>

            <p className="text-gray-600 leading-7 whitespace-pre-line">
              {product.description || 'No description available.'}
            </p>
          </div>

          {/* Sizes */}
          <div className="mt-8">
            <h3 className="font-bold mb-4">Select Size</h3>

            {sizes.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border font-semibold transition ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Sizes have not been added yet.
              </p>
            )}
          </div>

          {/* Colors */}
          <div className="mt-8">
            <h3 className="font-bold mb-4">Select Color</h3>

            {colors.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleColorSelect(color)}
                    className={`px-5 py-3 border transition ${
                      selectedColor === color
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                Colors have not been added yet.
              </p>
            )}
          </div>

          <p className="text-sm text-gray-500 mt-7">
            Available stock: {stock}
          </p>

          {/* Quantity */}
          <div className="mt-6">
            <h3 className="font-bold mb-3">Quantity</h3>

            <div className="flex items-center border border-gray-300 w-fit">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100"
                aria-label="Decrease quantity"
              >
                <Minus size={17} />
              </button>

              <span className="w-12 text-center font-semibold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                disabled={quantity >= stock}
                className="p-3 hover:bg-gray-100 disabled:opacity-40"
                aria-label="Increase quantity"
              >
                <Plus size={17} />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-9">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={stock === 0}
              className="flex items-center justify-center gap-3 bg-black text-white py-4 font-semibold hover:bg-gray-800 transition disabled:opacity-50"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={stock === 0}
              className="flex items-center justify-center gap-3 bg-orange-600 text-white py-4 font-semibold hover:bg-orange-700 transition disabled:opacity-50"
            >
              <Zap size={20} />
              Buy Now
            </button>
          </div>

          {stock === 0 && (
            <p className="text-red-600 font-semibold mt-4">
              Out of Stock
            </p>
          )}
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
