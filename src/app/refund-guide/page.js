export default function RefundGuide() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">راهنمای استرداد</h1>
          <div className="space-y-6 text-gray-700 text-lg leading-8">
            <p>
              در صورت انصراف از سفر، می‌توانید طبق شرایط زیر درخواست استرداد دهید:
            </p>
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>تا ۷ روز قبل از حرکت:</span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">استرداد کامل</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>۳ تا ۷ روز قبل:</span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-semibold">۵۰% مبلغ</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>کمتر از ۳ روز:</span>
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-semibold">غیرقابل استرداد</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}