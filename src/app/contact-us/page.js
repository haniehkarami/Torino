export default function ContactUs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">تماس با ما</h1>
          <div className="space-y-4 text-gray-700 text-lg">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📞</span>
              <span>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📧</span>
              <span>ایمیل: info@torino.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📍</span>
              <span>آدرس: تهران، خیابان ولیعصر</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🕒</span>
              <span>ساعت کاری: شنبه تا چهارشنبه ۹:۰۰ تا ۱۸:۰۰</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}