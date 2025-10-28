export default function PurchaseGuide() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">راهنمای خرید</h1>
          <div className="space-y-4 text-gray-700 text-lg">
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mt-1">۱</span>
              <span>انتخاب تور مورد نظر از بین صدها تور داخلی و خارجی</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mt-1">۲</span>
              <span>بررسی جزئیات و شرایط تور</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mt-1">۳</span>
              <span>تکمیل اطلاعات مسافر</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mt-1">۴</span>
              <span>پرداخت آنلاین امن</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mt-1">۵</span>
              <span>دریافت بلیط و voucher</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}