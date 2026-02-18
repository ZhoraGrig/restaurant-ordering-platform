export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg py-12">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Contact Us</h1>
      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <h3 className="font-semibold text-gray-700">Address</h3>
          <p className="text-gray-600">123 Restaurant Street, Food City, FC 12345</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-700">Phone</h3>
          <p className="text-gray-600">+1 (555) 123-4567</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-700">Hours</h3>
          <p className="text-gray-600">Mon - Fri: 10:00 AM - 10:00 PM</p>
          <p className="text-gray-600">Sat - Sun: 11:00 AM - 11:00 PM</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-700">Email</h3>
          <p className="text-gray-600">info@restaurant.com</p>
        </div>
      </div>
    </div>
  );
}
