import React from 'react'

const Footer = () => {
  return (
<footer className="bg-gray-100 py-10 mt-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 text-gray-600">
          <div>
            <h3 className="font-bold text-lg">श्री विजयलक्ष्मी एकेडमी <br/> Shree VijayLaxmi Academy</h3>
            <p className="mt-3">We don’t just market — we create brand magic.</p>
            <div className="flex gap-4 mt-4 text-xl">
              <a href="#">🌐</a>
              <a href="#">🐦</a>
              <a href="#">📸</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg">Our Services</h4>
            <ul className="mt-3 space-y-2">
              <li>Social Media & SEO</li>
              <li>Google & Meta Ads</li>
              <li>Branding & Logo Design</li>
              <li>Website Development</li>
              <li>Video Editing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg">Get In Touch</h4>
            <p className="mt-3">hello@bbuzz.com</p>
            <p>+91 9977272145</p>
            <p>Indore, India</p>
          </div>
        </div>
        <div className="text-center mt-10 text-gray-500">
          © 2025 BBuzz Digital Marketing. Let's Grow Together.
        </div>
      </footer>
  )
}

export default Footer