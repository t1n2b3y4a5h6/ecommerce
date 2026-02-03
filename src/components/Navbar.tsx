// src/app/components/Navbar.tsx
import Link from "next/link"


export default function Navbar() {
return (
<nav className="w-full border-b bg-white">
<div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
<h1 className="text-xl font-bold">ShopNext</h1>
<div className="flex gap-6 text-sm font-medium">
<Link href="/" className="hover:text-blue-600">Home</Link>
<Link href="/about" className="hover:text-blue-600">About</Link>
<Link href="/contact" className="hover:text-blue-600">Contact</Link>
</div>
</div>
</nav>
)
}