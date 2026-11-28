import React from 'react'

function ContactUs() {
  return (
   <>
     <div className="bg-white text-gray-900">

      {/* Hero */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            Contact Us
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-6xl">
            Let's talk.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-500">
            Have a question about a booking, a car or our services?
            We're here to help.
          </p>

        </div>
      </section>


      {/* Contact Section */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-5">

        {/* Contact Information */}
        <div className="lg:col-span-2">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            Get in Touch
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            We'd love to hear from you.
          </h2>

          <p className="mt-5 leading-7 text-gray-500">
            Whether you need help with a booking or simply want to know
            more about DriveGo, feel free to reach out to our team.
          </p>


          <div className="mt-10 space-y-7">

            <div>
              <p className="text-sm font-semibold text-gray-900">
                Email
              </p>

              <p className="mt-2 text-sm text-gray-500">
                support@drivego.com
              </p>
            </div>


            <div>
              <p className="text-sm font-semibold text-gray-900">
                Phone
              </p>

              <p className="mt-2 text-sm text-gray-500">
                +91 98765 43210
              </p>
            </div>


            <div>
              <p className="text-sm font-semibold text-gray-900">
                Address
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Ahmedabad, Gujarat
                <br />
                India
              </p>
            </div>


            <div>
              <p className="text-sm font-semibold text-gray-900">
                Working Hours
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Monday – Saturday
                <br />
                9:00 AM – 7:00 PM
              </p>
            </div>

          </div>

        </div>


        {/* Contact Form */}
        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm lg:col-span-3 lg:p-10">

          <h2 className="text-2xl font-bold">
            Send us a message
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Fill out the form and our team will get back to you.
          </p>


          {/* Name */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                First Name
              </label>

              <input
                type="text"
                placeholder="First name"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
              />
            </div>


            <div>
              <label className="mb-2 block text-sm font-medium">
                Last Name
              </label>

              <input
                type="text"
                placeholder="Last name"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
              />
            </div>

          </div>


          {/* Email */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
            />
          </div>


          {/* Subject */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">
              Subject
            </label>

            <input
              type="text"
              placeholder="What can we help you with?"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
            />
          </div>


          {/* Message */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">
              Message
            </label>

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-gray-500"
            />
          </div>


          {/* Button */}
          <button className="mt-6 w-full rounded-xl bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800">
            Send Message
          </button>

        </div>

      </section>


      {/* FAQ / Help CTA */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>
              <h2 className="text-2xl font-bold">
                Need quick help?
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Check our support section for common questions and answers.
              </p>
            </div>

            <button className="w-fit rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-100">
              Visit Help Center
            </button>

          </div>

        </div>
      </section>

    </div>
   </>
  )
}

export default ContactUs
