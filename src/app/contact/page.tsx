// src/app/contact/page.tsx
export default function ContactPage() {
return (
<div className="max-w-md">
<h2 className="text-3xl font-bold mb-4">Contact Us</h2>
<form className="space-y-4">
<input
type="text"
placeholder="Your Name"
className="w-full border px-4 py-2 rounded"
/>
<input
type="email"
placeholder="Your Email"
className="w-full border px-4 py-2 rounded"
/>
<textarea
placeholder="Message"
className="w-full border px-4 py-2 rounded"
/>
<button className="w-full bg-blue-600 text-white py-2 rounded">
Send Message
</button>
</form>
</div>
)
}