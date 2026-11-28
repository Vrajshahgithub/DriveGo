import React from 'react'

function About() {
  return (
    <>
     <div className="bg-white text-gray-900">

      {/* Hero */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            About DriveGo
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Making every journey
            <span className="text-gray-400"> simple and memorable.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            DriveGo makes car rental simple, transparent and convenient,
            giving you the freedom to choose the right car for every journey.
          </p>

        </div>
      </section>


      {/* Our Story */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">

        <div className="overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Road journey"
            className="h-[480px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            More than just a car rental platform.
          </h2>

          <p className="mt-6 leading-7 text-gray-500">
            We started DriveGo with a simple idea — renting a car should
            be easy. You should be able to find a car, choose your dates
            and start your journey without unnecessary complications.
          </p>

          <p className="mt-5 leading-7 text-gray-500">
            From short city trips to long road adventures, DriveGo gives
            you access to reliable cars and a smooth booking experience.
          </p>

          <button className="mt-7 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
            Explore Cars
          </button>
        </div>

      </section>


      {/* Stats */}
      <section className="border-y border-gray-200">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">

          <div className="border-r border-gray-200 px-6 py-10 text-center">
            <h3 className="text-3xl font-bold">500+</h3>
            <p className="mt-2 text-sm text-gray-500">
              Cars Available
            </p>
          </div>

          <div className="px-6 py-10 text-center md:border-r md:border-gray-200">
            <h3 className="text-3xl font-bold">10K+</h3>
            <p className="mt-2 text-sm text-gray-500">
              Happy Customers
            </p>
          </div>

          <div className="border-r border-gray-200 px-6 py-10 text-center">
            <h3 className="text-3xl font-bold">25+</h3>
            <p className="mt-2 text-sm text-gray-500">
              Locations
            </p>
          </div>

          <div className="px-6 py-10 text-center">
            <h3 className="text-3xl font-bold">4.9/5</h3>
            <p className="mt-2 text-sm text-gray-500">
              Customer Rating
            </p>
          </div>

        </div>
      </section>


      {/* Our Values */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
              Our Values
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              What drives us
            </h2>

            <p className="mt-4 text-gray-500">
              Everything we build is focused on making your car rental
              experience better.
            </p>
          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <p className="text-sm font-semibold text-gray-400">
                01
              </p>

              <h3 className="mt-5 text-xl font-bold">
                Simplicity
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                We keep the booking process straightforward so you can
                focus on your journey.
              </p>
            </div>


            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <p className="text-sm font-semibold text-gray-400">
                02
              </p>

              <h3 className="mt-5 text-xl font-bold">
                Reliability
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                From our cars to our service, we aim to provide an
                experience you can depend on.
              </p>
            </div>


            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <p className="text-sm font-semibold text-gray-400">
                03
              </p>

              <h3 className="mt-5 text-xl font-bold">
                Freedom
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Choose where you go, when you go and the car that fits
                your journey.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gray-900 px-8 py-16 text-center text-white">

          <h2 className="text-3xl font-bold md:text-4xl">
            Your next journey starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Find the right car and make your next trip more comfortable.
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

export default About
