import React from 'react'

function Footer() {
  return (
    <>
       <footer className="bg-gray-950 text-gray-300">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              DriveGo
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-6 text-gray-400">
              Find the perfect car for your journey with a simple,
              reliable and seamless booking experience.
            </p>

            <div className="mt-6 flex gap-3">
              <button className="text-sm hover:text-white">
                Instagram
              </button>

              <button className="text-sm hover:text-white">
                Facebook
              </button>

              <button className="text-sm hover:text-white">
                Twitter
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <a href="#" className="text-sm hover:text-white">Home</a>
              <a href="#" className="text-sm hover:text-white">Cars</a>
              <a href="#" className="text-sm hover:text-white">My Bookings</a>
              <a href="#" className="text-sm hover:text-white">About Us</a>
              <a href="#" className="text-sm hover:text-white">Contact</a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <a href="#" className="text-sm hover:text-white">Help Center</a>
              <a href="#" className="text-sm hover:text-white">Terms & Conditions</a>
              <a href="#" className="text-sm hover:text-white">Privacy Policy</a>
              <a href="#" className="text-sm hover:text-white">Cancellation Policy</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-sm text-gray-400">
              <p>Ahmedabad, Gujarat, India</p>
              <p>+91 98765 43210</p>
              <p>support@drivego.com</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-5 text-sm text-gray-500 md:flex-row">

          <p>© 2026 DriveGo. All rights reserved.</p>

          <p>Made for better journeys.</p>

        </div>
      </div>

    </footer>
    </>
  )
}

export default Footer
