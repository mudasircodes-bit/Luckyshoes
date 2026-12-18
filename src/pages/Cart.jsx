
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'

const Cart = () => {
  const [cart, setCart] = useState([])

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('luckyCart')) || []
    setCart(savedCart)
  }, [])

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem('luckyCart', JSON.stringify(updatedCart))
  }

  const increaseQuantity = (id, size, color) => {
    const updatedCart = cart.map((item) => {
      if (
        item.id === id &&
        item.size === size &&
        item.color === color
      ) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })

    updateCart(updatedCart)
  }

  const decreaseQuantity = (id, size, color) => {
    const updatedCart = cart.map((item) => {
      if (
        item.id === id &&
        item.size === size &&
        item.color === color
      ) {
        return { ...item, quantity: Math.max(1, item.quantity - 1) }
      }
      return item
    })

    updateCart(updatedCart)
  }

  const removeItem = (id, size, color) => {
    const updatedCart = cart.filter(
      (item) =>
        !(
          item.id === id &&
          item.size === size &&
          item.color === color
        )
    )

    updateCart(updatedCart)
  }

 const subtotal = cart.reduce(
  (total, item) => total + Number(item.price) * item.quantity,
  0
)

const deliveryFee = 250
const total = subtotal + deliveryFee

  const formatPrice = (price) =>
    `Rs. ${Number(price).toLocaleString('en-PK')}`

  return (
    <div className="min-h-screen bg-[#faf9f7] px-5 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
            Your Shopping Bag
          </p>

          <h1 className="text-3xl md:text-4xl font-black mt-3">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            Review your selected footwear before checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white text-center py-20 px-5 rounded-2xl shadow-sm">
            <ShoppingBag
              size={55}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-3 mb-7">
              You haven't added any shoes to your cart yet.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3 font-semibold hover:bg-orange-600 transition"
            >
              <ArrowLeft size={18} />
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-5">

              {cart.map((item) => {
                const originalPrice = Number(
                  item.originalPrice ?? item.price
                )

                const currentPrice = Number(item.price)

                const hasSale =
                  item.is_on_sale === true &&
                  originalPrice > currentPrice

                return (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="bg-white p-4 md:p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-5"
                  >

                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-36 h-36 object-cover rounded-xl bg-gray-100"
                      />

                      {hasSale && (
                        <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                          SALE
                        </span>
                      )}
                    </div>

                    <div className="flex-1">

                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-lg">
                            {item.name}
                          </h3>

                          <p className="text-gray-500 text-sm mt-1">
                            {item.brand}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            removeItem(item.id, item.size, item.color)
                          }
                          className="text-gray-400 hover:text-red-600 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-5 mt-4 text-sm text-gray-600">
                        <p>
                          Size: <span className="font-semibold text-black">{item.size}</span>
                        </p>

                        <p>
                          Color: <span className="font-semibold text-black">{item.color}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 mt-6">

                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() =>
                              decreaseQuantity(item.id, item.size, item.color)
                            }
                            className="p-2 hover:bg-gray-100"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={15} />
                          </button>

                          <span className="px-4 font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increaseQuantity(item.id, item.size, item.color)
                            }
                            className="p-2 hover:bg-gray-100"
                            aria-label="Increase quantity"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <div className="text-right">
                          {hasSale ? (
                            <>
                              <p className="font-bold text-lg text-red-600">
                                {formatPrice(currentPrice * item.quantity)}
                              </p>

                              <p className="text-sm text-gray-400 line-through">
                                {formatPrice(originalPrice * item.quantity)}
                              </p>
                            </>
                          ) : (
                            <p className="font-bold text-lg">
                              {formatPrice(currentPrice * item.quantity)}
                            </p>
                          )}

                          <p className="text-xs text-gray-400 mt-1">
                            {formatPrice(currentPrice)} per pair
                          </p>
                        </div>

                      </div>
                    </div>
                  </div>
                )
              })}

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:text-orange-600 transition"
              >
                <ArrowLeft size={17} />
                Continue Shopping
              </Link>

            </div>

            <div>
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm sticky top-28">

                <h2 className="text-xl font-bold mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between text-gray-600 mb-4">
                  <span>Items</span>
                  <span>
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600 mb-4">
  <span>Subtotal</span>
  <span>{formatPrice(subtotal)}</span>
</div>

<div className="flex justify-between text-gray-600 mb-5">
  <span>Delivery Charges</span>
  <span>{formatPrice(deliveryFee)}</span>
</div>

<div className="border-t border-gray-200 pt-5 flex justify-between font-bold text-lg">
  <span>Total</span>
  <span>{formatPrice(total)}</span>
</div>
                <Link
                  to="/checkout"
                  className="block text-center bg-black text-white py-4 mt-7 font-bold hover:bg-orange-600 transition"
                >
                  Proceed to Checkout
                </Link>

                <p className="text-center text-gray-400 text-xs mt-4">
                  Thank you for shopping with Lucky Shoes.
                </p>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  )
}

export default Cart
