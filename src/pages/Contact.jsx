
import { useState } from 'react'
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const whatsappNumber = '923001234567'

    const message = `
Hello Lucky Shoes!

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank')
  }

  return (
    <main>

      {/* Hero Section */}
      <section className="bg-[#f3f0eb]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 text-center">

          <p className="text-orange-600 uppercase tracking-[4px] text-sm font-semibold">
            Contact Lucky Shoes
          </p>

          <h1 className="text-4xl md:text-6xl font-black mt-5">
            WE'D LOVE TO
            <br />
            <span className="text-orange-600">HEAR FROM YOU.</span>
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-7">
            Have a question about our footwear, your order or our services?
            Our team is here to help you.
          </p>

        </div>
      </section>

      {/* Contact Information */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="border border-gray-200 p-8 text-center">
            <Phone size={30} className="text-orange-600 mx-auto" />
            <h3 className="font-bold text-xl mt-5">Call Us</h3>
            <p className="text-gray-500 text-sm mt-3">
              Have a quick question? Give us a call.
            </p>
            <p className="font-semibold mt-4">
              +92 309 8773690
            </p>
          </div>

          <div className="border border-gray-200 p-8 text-center">
            <Mail size={30} className="text-orange-600 mx-auto" />
            <h3 className="font-bold text-xl mt-5">Email Us</h3>
            <p className="text-gray-500 text-sm mt-3">
              Send us your questions and feedback.
            </p>
            <p className="font-semibold mt-4">
              luckyshoes811@gmail.com
            </p>
          </div>

          <div className="border border-gray-200 p-8 text-center">
            <MapPin size={30} className="text-orange-600 mx-auto" />
            <h3 className="font-bold text-xl mt-5">Our Location</h3>
            <p className="text-gray-500 text-sm mt-3">
              Visit us at our store.
            </p>
            <p className="font-semibold mt-4">
              Your Store Address
            </p>
          </div>

        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-[#faf9f7] py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-14 items-start">

            {/* Left Content */}
            <div>
              <p className="text-orange-600 uppercase tracking-widest text-xs font-bold">
                Get In Touch
              </p>

              <h2 className="text-3xl md:text-5xl font-black mt-4 leading-tight">
                LET'S START A
                <br />
                CONVERSATION.
              </h2>

              <p className="text-gray-600 mt-6 leading-8">
                Your experience matters to us. Whether you need help
                choosing the right size, want to know more about a product
                or have a question about an order, feel free to contact us.
              </p>

              <div className="mt-10">
                <h3 className="font-bold text-xl">
                  Prefer WhatsApp?
                </h3>

                <p className="text-gray-500 mt-2 leading-7">
                  Contact us directly on WhatsApp for quick assistance.
                </p>

                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-black text-white px-7 py-4 mt-6 hover:bg-orange-600 transition"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-7 md:p-10 shadow-sm">

              <h3 className="text-2xl font-bold mb-7">
                Send Us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-orange-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-orange-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Enter message subject"
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-orange-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-orange-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 font-semibold hover:bg-orange-600 transition"
                >
                  Send Message
                  <Send size={18} />
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

export default Contact
