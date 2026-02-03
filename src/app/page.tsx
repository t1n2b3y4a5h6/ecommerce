export default function HomePage() {
return (
<div className="space-y-20">


{/* HERO SECTION */}
<section className="grid md:grid-cols-2 gap-10 items-center">
<div className="space-y-6">
<h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
Discover Modern Tech <br /> For Everyday Life
</h1>
<p className="text-gray-600">
Premium gadgets with clean design and powerful performance.
</p>
<div className="flex gap-4">
<button className="bg-black text-white px-6 py-3 rounded-lg">Shop Now</button>
<button className="border px-6 py-3 rounded-lg">Explore</button>
</div>
</div>
<img
src="p1.png"
alt="Hero Product"
className="rounded-xl shadow"
/>
</section>


{/* PRODUCTS */}
<section>
<h2 className="text-3xl font-bold mb-8">Featured Products</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
{[1, 2, 3].map((id) => (
<div
key={id}
className="bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col"
>
<img
src={`/p2.png`}
alt="Product"
className="rounded-lg h-48 object-cover"
/>
<h3 className="mt-4 font-semibold text-lg">Smart Gadget {id}</h3>
<p className="text-sm text-gray-600 mt-1">
Minimal design. Maximum performance.
</p>
<div className="mt-auto flex items-center justify-between pt-4">
<span className="font-bold">$99</span>
<button className="text-sm bg-black text-white px-4 py-2 rounded">
Add to Cart
</button>
</div>
</div>
))}
</div>
</section>


{/* STATS */}
<section className="bg-black text-white rounded-2xl p-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
<div>
<h3 className="text-3xl font-bold">10k+</h3>
<p className="text-sm text-gray-300">Happy Customers</p>
</div>
<div>
<h3 className="text-3xl font-bold">500+</h3>
<p className="text-sm text-gray-300">Products</p>
</div>
<div>
<h3 className="text-3xl font-bold">24/7</h3>
<p className="text-sm text-gray-300">Support</p>
</div>
</section>


{/* CTA */}
<section className="text-center space-y-4">
<h2 className="text-3xl font-bold">Upgrade Your Lifestyle</h2>
<p className="text-gray-600">Shop smart. Shop modern.</p>
<button className="bg-blue-600 text-white px-8 py-3 rounded-lg">
Get Started
</button>
</section>


</div>
)
}