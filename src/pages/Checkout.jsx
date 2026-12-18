
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ShoppingBag,
  MapPin,
  CreditCard,
  Truck,
  Mail,
} from 'lucide-react'
import { supabase } from '../services/supabase'

const WHATSAPP_NUMBER = '923098773690'

const Checkout = () => {
  const navigate = useNavigate()

  const buyNowItems = JSON.parse(
    localStorage.getItem('luckyBuyNow') || '[]'
  )

  const cartItems = JSON.parse(
    localStorage.getItem('luckyCart') || '[]'
  )

  const [orderItems] = useState(
    buyNowItems.length > 0 ? buyNowItems : cartItems
  )

  const [formData, setFormData] = useState({
    email: '',
    country: 'Pakistan',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    postalCode: '',
    phone: '',
  })

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const subtotal = orderItems.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  )

const deliveryFee = subtotal > 0 ? 250 : 0

  const total = subtotal + deliveryFee

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    if (loading) return

    if (orderItems.length === 0) {
      setError('Your order is empty.')
      return
    }

    if (paymentMethod !== 'cod') {
      setError('Online payment is coming soon.')
      return
    }

    const invalidItem = orderItems.some(
      (item) =>
        !item.id ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1 ||
        !item.size ||
        !item.color
    )

    if (invalidItem) {
      setError('One or more products have missing information. Please check your cart.')
      return
    }

    // Open a tab during the click so the browser does not block WhatsApp later.
    const whatsappWindow = window.open('about:blank', '_blank')

    setLoading(true)
    setError('')

    try {
      const itemsForDatabase = orderItems.map((item) => ({
        product_id: item.id,
        size: String(item.size),
        color: String(item.color),
        quantity: Number(item.quantity),
      }))

      const { data, error: orderError } = await supabase.rpc(
        'place_lucky_order',
        {
          p_customer: formData,
          p_items: itemsForDatabase,
        }
      )

      if (orderError) {
        throw orderError
      }

      if (!data?.success || !data?.order_number) {
        throw new Error('The order could not be confirmed.')
      }

      const message = `
NEW LUCKY SHOES ORDER

Order Number: ${data.order_number}

CUSTOMER DETAILS
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email || 'Not provided'}
Phone: ${formData.phone}

DELIVERY DETAILS
Country: ${formData.country}
Address: ${formData.address}
Apartment/Suite: ${formData.apartment || 'Not provided'}
City: ${formData.city}
Postal Code: ${formData.postalCode || 'Not provided'}

PRODUCTS
${orderItems.map((item, index) => `
${index + 1}. ${item.name}
Brand: ${item.brand || 'Lucky Shoes'}
Size: ${item.size}
Color: ${item.color}
Quantity: ${item.quantity}
Unit Price: Rs. ${Number(item.price).toLocaleString('en-PK')}
Line Total: Rs. ${(Number(item.price) * Number(item.quantity)).toLocaleString('en-PK')}
Product Image: ${item.image || item.image_url || 'Not available'}
`).join('\n')}

Subtotal: Rs. ${Number(data.subtotal).toLocaleString('en-PK')}
Delivery Fee: Rs. ${Number(data.delivery_fee).toLocaleString('en-PK')}
TOTAL: Rs. ${Number(data.total).toLocaleString('en-PK')}

Payment Method: Cash on Delivery
Order Status: Pending

Please confirm this order.
`

      const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

      // Clear the relevant cart only after Supabase confirms the order.
      if (buyNowItems.length > 0) {
        localStorage.removeItem('luckyBuyNow')
      } else {
        localStorage.removeItem('luckyCart')
      }

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappURL
      } else {
        window.location.href = whatsappURL
        return
      }

      navigate('/order-success', {
        state: { orderNumber: data.order_number },
      })

    } catch (err) {
      console.error('Order placement error:', err)

      if (whatsappWindow) {
        whatsappWindow.close()
      }

      setError(
        err.message || 'Unable to place your order. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (orderItems.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={55} className="mx-auto text-gray-400" />

        <h1 className="text-3xl font-bold mt-6">
          Your Order Is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Please add some shoes before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-black text-white px-8 py-4 mt-7 hover:bg-orange-600"
        >
          Continue Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-8"
      >
        <ArrowLeft size={18} />
        Continue Shopping
      </Link>

      <h1 className="text-3xl md:text-4xl font-black">
        Checkout
      </h1>

      <p className="text-gray-500 mt-2 mb-10">
        Complete your information to place your order.
      </p>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid lg:grid-cols-3 gap-10">

          <div className="lg:col-span-2">

            {/* Contact */}

            <section className="border border-gray-200 p-6 md:p-8">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-7">
                <Mail size={22} />
                Contact
              </h2>

              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />
            </section>

            {/* Delivery */}

            <section className="border border-gray-200 p-6 md:p-8 mt-7">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-7">
                <MapPin size={22} />
                Delivery
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Country / Region *
                  </label>

                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black bg-white"
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      First Name *
                    </label>

                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      required
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Last Name *
                    </label>

                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      required
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Address *
                  </label>

                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street name, area"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Apartment, suite, etc. (Optional)
                  </label>

                  <input
                    type="text"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleChange}
                    placeholder="Apartment, suite, unit, etc."
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      City *
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter your city"
                      required
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Postal Code
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="Postal code"
                      className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03XXXXXXXXX"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"
                  />
                </div>

              </div>
            </section>

            {/* Payment */}

            <section className="border border-gray-200 p-6 md:p-8 mt-7">
              <h2 className="text-xl font-bold flex items-center gap-3 mb-7">
                <Truck size={22} />
                Payment Method
              </h2>

              <div className="space-y-4">

                <label
                  className={`flex items-center gap-4 border p-5 cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-black bg-gray-50'
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />

                  <Truck size={23} />

                  <div>
                    <p className="font-bold">
                      Cash on Delivery (COD)
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

                <label className="flex items-center gap-4 border border-gray-200 p-5 opacity-60 cursor-not-allowed">
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    checked={paymentMethod === 'online'}
                    disabled
                  />

                  <CreditCard size={23} />

                  <div>
                    <p className="font-bold">
                      Online Payment
                    </p>

                    <p className="text-sm text-gray-500">
                      Coming soon.
                    </p>
                  </div>
                </label>

              </div>
            </section>

          </div>

          {/* Order Summary */}

          <aside className="border border-gray-200 p-6 h-fit lg:sticky lg:top-24">

            <h2 className="text-xl font-bold mb-6">
              Order Details
            </h2>

            <div className="space-y-5">

              {orderItems.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}-${index}`}
                  className="flex gap-4"
                >
                  <img
                    src={item.image || item.image_url}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-gray-100"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-sm">
                      {item.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Size: {item.size}
                    </p>

                    <p className="text-xs text-gray-500">
                      Color: {item.color}
                    </p>

                    <p className="text-xs text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    {(() => {
  const currentPrice = Number(item.price)
  const originalPrice = Number(item.originalPrice ?? item.price)

  const hasSale =
    item.is_on_sale === true &&
    originalPrice > currentPrice

  return (
    <div className="mt-2">
      {hasSale && (
        <p className="text-xs text-gray-400 line-through">
          Rs. {(originalPrice * item.quantity).toLocaleString('en-PK')}
        </p>
      )}

      <p className={`font-bold ${hasSale ? 'text-red-600' : 'text-black'}`}>
        Rs. {(currentPrice * item.quantity).toLocaleString('en-PK')}
      </p>

      {hasSale && (
        <span className="text-xs font-bold text-red-600">SALE</span>
      )}
    </div>
  )
})()}
                  </div>
                </div>
              ))}

            </div>

            <div className="border-t border-gray-200 mt-7 pt-5 space-y-4">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString('en-PK')}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee.toLocaleString('en-PK')}</span>
              </div>

              <div className="flex justify-between text-lg font-black border-t pt-4">
                <span>Total</span>
                <span>Rs. {total.toLocaleString('en-PK')}</span>
              </div>

            </div>

            {error && (
              <p className="text-red-600 text-sm mt-5 bg-red-50 p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 mt-7 font-bold hover:bg-orange-600 transition disabled:opacity-50"
            >
              {loading ? 'Saving Order...' : 'Complete Order'}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Your order will be saved and sent to our WhatsApp.
            </p>

          </aside>

        </div>
      </form>

    </main>
  )
}

export default Checkout
