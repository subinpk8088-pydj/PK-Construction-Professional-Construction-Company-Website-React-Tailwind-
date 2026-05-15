export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto py-20 px-6">

      <h2 className="text-3xl font-bold mb-8">Contact Us</h2>

      <div className="space-y-4">

        <input className="w-full p-3 border rounded" placeholder="Your Name" />
        <input className="w-full p-3 border rounded" placeholder="Phone Number" />
        <textarea className="w-full p-3 border rounded" placeholder="Message"></textarea>

        <button className="bg-yellow-500 px-6 py-3 font-semibold rounded">
          Send Message
        </button>

      </div>

    </div>
  );
}