import React from "react";

export default function Footer({
  brand = "Guildford",
  abn,
  address,
  phone,
  links = [],
}) {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Information */}
        <div>
          <h2 className="text-2xl font-bold mb-4">{brand}</h2>

          <p className="text-gray-400">Welcome to {brand}.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Business Details */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Business Details</h3>

          <div className="space-y-2 text-gray-400">
            <p>ABN: {abn || "To be provided"}</p>
            <p>{address || "Address to be provided"}</p>

            {phone && <a href={`tel:${phone}`}>Phone: {phone}</a>}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-5 text-sm text-gray-400">
        © {new Date().getFullYear()} {brand}. All rights reserved.
      </div>
    </footer>
  );
}
