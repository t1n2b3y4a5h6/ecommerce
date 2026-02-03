// src/app/layout.tsx
import "./globals.css"
import Navbar from "../components/Navbar"


export default function RootLayout({
children,
}: {
children: React.ReactNode
}) {
return (
<html lang="en">
<body className="bg-black-50 text-black-900">
<Navbar />
<main className="max-w-7xl mx-auto px-6 py-10">
{children}
</main>
</body>
</html>
)
}