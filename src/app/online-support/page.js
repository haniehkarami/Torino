"use client"
export default function OnlineSupport() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">پشتیبانی آنلاین</h1>
          <div className="space-y-6 text-gray-700 text-lg leading-8 text-center">
            <p>
              تیم پشتیبانی ما ۲۴ ساعته آماده پاسخگویی به سوالات شماست.
            </p>
            <button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              onClick={() => window.open('https://t.me/torino_support', '_blank')}  
            
            >
              شروع گفتگو
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}