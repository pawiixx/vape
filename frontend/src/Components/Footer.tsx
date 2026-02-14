import React from 'react'

export default function Footer() {
  return (
<footer className="mt-12 border-t border-white/10 bg-[#0B0E1A] px-4 py-6 text-center text-sm text-gray-400">
    <div className="space-y-2">
        <p className="text-white font-semibold">merry shop</p>
        <p>© {new Date().getFullYear()} Wszystkie prawa zastrzeżone</p>
        <a
            href="https://example.com"
            className="inline-block text-[#00AEEF] hover:underline"
        >
        Kontakt / Snapchat
        </a>
    </div>
</footer>
  )
}
