
export default function FAQ() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">پرسش و پاسخ</h1>
          <div className="space-y-8 text-gray-700">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-lg mb-3">چگونه می‌توانم تور رزرو کنم؟</h3>
              <p className="text-gray-600">از طریق وبسایت یا اپلیکیشن تورینو می‌توانید تور مورد نظر را انتخاب و رزرو کنید.</p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-lg mb-3">آیا امکان تغییر تاریخ سفر وجود دارد؟</h3>
              <p className="text-gray-600">بله، با توجه به ظرفیت و شرایط تور این امکان وجود دارد.</p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-lg mb-3">مدارک لازم برای سفر چیست؟</h3>
              <p className="text-gray-600">کارت ملی برای تورهای داخلی و پاسپورت برای تورهای خارجی لازم است.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}