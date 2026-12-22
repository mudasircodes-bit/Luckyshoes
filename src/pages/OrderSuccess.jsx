
import { Link, useLocation } from 'react-router-dom'
import {
  CheckCircle,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react'

const OrderSuccess = () => {
  const location = useLocation()

  const whatsappURL =
    location.state?.whatsappURL ||
    sessionStorage.getItem('luckyWhatsAppOrderUrl')

  const orderNumber = location.state?.orderNumber

  const handleWhatsApp = () => {
    if (!whatsappURL) return

    window.location.href = whatsappURL
  }

  return (
    <main className="min-h-[65vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center">

        <CheckCircle
          size={75}
          className="mx-auto text-green-600"
        />

        <h1 className="text-3xl md:text-4xl font-black mt-7">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          Thank you for shopping with Lucky Shoes.
          Your order has been received and is waiting for confirmation.
        </p>

        {orderNumber && (
          <p className="font-bold mt-4">
            Order Number: {orderNumber}
          </p>
        )}

        {whatsappURL && (
          <>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full inline-flex items-center justify-center gap-3 bg-green-600 text-white px-8 py-4 mt-8 font-bold hover:bg-green-700 transition"
            >
              <MessageCircle size={21} />
              Send Order Details to WhatsApp
            </button>

            <p className="text-xs text-gray-500 mt-3">
              Tap Send inside WhatsApp to share your order
              with the shop owner.
            </p>
          </>
        )}

        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 mt-8 hover:bg-orange-600 transition"
        >
          <ShoppingBag size={19} />
          Continue Shopping
        </Link>

      </div>
    </main>
  )
}

export default OrderSuccess
