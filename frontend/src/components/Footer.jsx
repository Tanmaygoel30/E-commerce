import React from 'react'

const Footer = () => {
  return (
    <div className="mt-20 border-t px-8 py-10 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold tracking-widest">AURORA</h2>
          <p className="text-gray-500 mt-3">
            Timeless jewellery crafted with elegance and love.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-medium mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-500">
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-medium mb-3">Contact</h3>
          <p className="text-gray-500">Email: support@aurora.com</p>
          <p className="text-gray-500 mt-2">Phone: +91 9876543210</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 mt-10 text-sm">
        © 2026 AURORA. All rights reserved.
      </div>
    </div>
  );
}

export default Footer
