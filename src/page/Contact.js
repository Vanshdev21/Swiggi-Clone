const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-orange-50 px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            📞 Contact Us
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            We'd love to hear from you
          </h1>

          <p className="max-w-2xl mx-auto mt-4 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Have a question, suggestion, or need help with your order? Reach out
            to us and we'll be happy to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="bg-orange-500 text-white rounded-3xl p-6 sm:p-8 lg:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold">Get in touch 🍔</h2>

            <p className="text-orange-100 mt-3 leading-relaxed">
              We're always happy to help. Whether you have feedback, questions,
              or just want to say hello, feel free to contact us.
            </p>

            <div className="mt-8 space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                  ✉️
                </div>

                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-orange-100 text-sm mt-1">
                    support@foodie.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                  📱
                </div>

                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-orange-100 text-sm mt-1">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                  📍
                </div>

                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-orange-100 text-sm mt-1">
                    New Delhi, India
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                  🕐
                </div>

                <div>
                  <h3 className="font-semibold">Working Hours</h3>
                  <p className="text-orange-100 text-sm mt-1">
                    Monday – Sunday
                  </p>
                  <p className="text-orange-100 text-sm">10:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Send us a message
            </h2>

            <p className="text-gray-500 text-sm sm:text-base mt-2 mb-7">
              Fill out the form and we'll get back to you soon.
            </p>

            <form className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What is this about?"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 active:scale-[0.99] transition"
              >
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ / Bottom CTA */}
      <section className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Have a quick question?
          </h2>

          <p className="text-gray-500 mt-3">
            Check our frequently asked questions or reach out to our support
            team for assistance.
          </p>

          <button className="mt-6 border-2 border-orange-500 text-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition">
            Visit Help Center
          </button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
