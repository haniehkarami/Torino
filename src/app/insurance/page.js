export default function TravelInsurance() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">بیمه مسافرتی</h1>
          <div className="space-y-6 text-gray-700 text-lg leading-8">
            <p>
              با بیمه مسافرتی تورینو، خیال خود را از بابت سفر راحت کنید. 
              بیمه‌نامه ما تمام نگرانی‌های شما را پوشش می‌دهد.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-3">پوشش‌های بیمه:</h3>
              <ul className="space-y-2 text-blue-800">
                <li>• پوشش درمانی و پزشکی</li>
                <li>• پوشش حوادث</li>
                <li>• مسؤولیت مدنی</li>
                <li>• پوشش وسایل شخصی</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}