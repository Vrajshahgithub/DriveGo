import React from 'react'

function Home() {
  return (
    <>
     <div className="bg-white text-gray-900">

      {/* Hero */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Premium Car Rental
            </p>

            <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Find the perfect car
              <span className="text-gray-500">
                {" "}for your journey.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-500">
              Choose from a wide range of reliable and premium cars
              and make every journey comfortable.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white hover:bg-gray-800">
                Browse Cars
              </button>

              <button className="rounded-xl border border-gray-300 px-7 py-3.5 text-sm font-semibold text-gray-700 hover:bg-white">
                How It Works
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl bg-gray-200">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
              alt="Car"
              className="h-[420px] w-full object-cover"
            />
          </div>

        </div>
      </section>


      {/* Search Section */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">

          <div className="grid gap-5 md:grid-cols-4">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Pick-up Location
              </label>

              <input
                type="text"
                placeholder="Enter location"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Pick-up Date
              </label>

              <input
                type="date"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Return Date
              </label>

              <input
                type="date"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-gray-500"
              />
            </div>

            <div className="flex items-end">
              <button className="w-full rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800">
                Search Cars
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* Why Choose Us */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
              Why DriveGo
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Everything you need for a better ride
            </h2>
          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-gray-200 bg-white p-7">
              <h3 className="text-xl font-semibold">
                Wide Selection
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Choose from a wide range of reliable cars suitable
                for every type of journey.
              </p>
            </div>


            <div className="rounded-2xl border border-gray-200 bg-white p-7">
              <h3 className="text-xl font-semibold">
                Easy Booking
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Find your car, select your dates and complete your
                booking in just a few simple steps.
              </p>
            </div>


            <div className="rounded-2xl border border-gray-200 bg-white p-7">
              <h3 className="text-xl font-semibold">
                Reliable Service
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Transparent pricing and dependable service throughout
                your entire rental experience.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            Simple Process
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            How it works
          </h2>
        </div>


        <div className="mt-14 grid gap-8 md:grid-cols-3">

          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
              01
            </div>

            <h3 className="mt-5 text-xl font-semibold">
              Choose a car
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Browse our collection and find the car that fits your needs.
            </p>
          </div>


          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
              02
            </div>

            <h3 className="mt-5 text-xl font-semibold">
              Select your dates
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Pick your preferred dates and check the availability.
            </p>
          </div>


          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
              03
            </div>

            <h3 className="mt-5 text-xl font-semibold">
              Book & drive
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Confirm your booking and get ready for your journey.
            </p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gray-900 px-8 py-16 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to hit the road?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Find your perfect car and start your next journey today.
          </p>

          <button className="mt-8 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-100">
            Browse Cars
          </button>

        </div>
      </section>

    </div>
    </>
  )
}

export default Home
