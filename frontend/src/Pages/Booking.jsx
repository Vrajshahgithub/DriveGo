import React from 'react'
import { NavLink } from 'react-router'

function Booking() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
            How Booking Works
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            Book Your Car in 3 Simple Steps
          </h1>

          <p className="mt-4 text-gray-500">
            Find your perfect car, share your details, and let our team
            handle the rest.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">

          {/* Step 1 */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-lg font-bold text-white">
              01
            </div>

            <h2 className="mt-6 text-xl font-semibold text-gray-900">
              Search the Car You Want
            </h2>

            <p className="mt-3 leading-7 text-gray-500">
              Explore our available cars and find the one that best
              matches your needs and preferences.
            </p>

            <button
              className="mt-6 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
             <NavLink to="/searchcar">Search</NavLink>
            </button>
          </div>

          {/* Step 2 */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-lg font-bold text-white">
              02
            </div>

            <h2 className="mt-6 text-xl font-semibold text-gray-900">
              Fill Up Your Details
            </h2>

            <p className="mt-3 leading-7 text-gray-500">
              Once you select your car, provide the required booking
              details to help us understand your requirements.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-lg font-bold text-white">
              03
            </div>

            <h2 className="mt-6 text-xl font-semibold text-gray-900">
              Our Team Will Contact You
            </h2>

            <p className="mt-3 leading-7 text-gray-500">
              After submitting your booking details, our team will
              contact you and take care of the process end to end.
            </p>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl bg-black px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-semibold">
            Ready to find your car?
          </h2>

          <p className="mt-2 text-gray-300">
            Start by exploring our available cars.
          </p>

          <button className="mt-6 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-100">
            Explore Cars
          </button>
        </div>

      </div>
    </div>
    </>
  )
}

export default Booking
