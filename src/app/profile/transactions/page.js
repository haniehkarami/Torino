"use client";

import Loader from "@/components/atoms/Loader";
import { useGetUserTransactions } from "@/core/services/queries";

const formatDate = (dateString) => {
  if (!dateString) return "ــ";
  try {
    return new Date(dateString).toLocaleString("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "ــ";
  }
};
const formatAmount = (amount) => {
  if (!amount && amount !== 0) return "۰ تومان";
  return amount.toLocaleString("fa-IR") + " تومان";
};

export default function TransactionsPage() {
  const {
    data: transactions = [],
    isLoading,
    error,
    refetch,
  } = useGetUserTransactions();

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader />
        <span className="mt-4 text-gray-600 text-sm md:text-base">
          در حال دریافت تراکنش‌ها...
        </span>
      </div>
    );

  if (error)
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-3">⚠️</div>
        <p className="text-red-600 font-medium text-lg mb-2">
          خطا در دریافت تراکنش‌ها
        </p>
        <p className="text-gray-500 text-sm mb-6">
          {error.message || "مشکلی در ارتباط با سرور پیش آمده است."}
        </p>
        <button
          onClick={() => refetch()}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl transition-all"
        >
          تلاش مجدد
        </button>
      </div>
    );

  return (
    <div className="space-y-6">

      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-100 rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              تراکنش‌های من
            </h1>
            <p className="text-gray-500 mt-1 text-sm md:text-base">
              لیست تمام پرداخت‌های انجام‌شده
            </p>
          </div>
          {transactions.length > 0 && (
            <div className="bg-white border border-green-200 px-4 py-2 rounded-lg mt-3 md:mt-0 shadow-sm">
              <span className="text-gray-600 text-sm">تعداد تراکنش:</span>{" "}
              <span className="font-bold text-green-600">
                {transactions.length}
              </span>
            </div>
          )}
        </div>
      </div>


      {transactions.length > 0 ? (
        <>

          <div className="hidden md:block bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-sm text-gray-700">
                  <th className="py-4 px-6 text-right font-semibold">تاریخ</th>
                  <th className="py-4 px-6 text-right font-semibold">مبلغ</th>
                  <th className="py-4 px-6 text-right font-semibold">نوع</th>
                  <th className="py-4 px-6 text-right font-semibold">کد تراکنش</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-6 text-gray-700 text-sm">
                      {formatDate(transaction.createdAt)}
                    </td>
                    <td className="py-3 px-6   text-sm">
                      {formatAmount(transaction.amount)}
                    </td>
                    <td className="py-3 px-6">
                      <span className=" px-3 py-1  text-sm ">
                        {transaction.type === "Purchase"
                          ? "خرید تور"
                          : transaction.type}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-gray-500 text-s font-mono">
                      سفارش {transaction.id.slice(0,4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                    {transaction.type === "Purchase"
                      ? "خرید تور"
                      : transaction.type}
                  </span>
                  <span className="font-bold text-green-600 text-sm">
                    {formatAmount(transaction.amount)}
                  </span>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <div className="flex justify-between">
                    <span>تاریخ:</span>
                    <span>{formatDate(transaction.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>کد:</span>
                    <span className="font-mono text-gray-500">
                      #{transaction.id.slice(0, 8)}...
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>


          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 md:p-6 flex justify-between items-center">
            <span className="text-gray-600 text-sm md:text-base">
              جمع کل پرداخت‌ها:
            </span>
            <span className="text-green-600 font-bold text-lg md:text-xl">
              {formatAmount(
                transactions.reduce((sum, t) => sum + t.amount, 0)
              )}
            </span>
          </div>
        </>
      ) : (

        <div className="flex flex-col items-center text-center py-16">
          <div className="text-6xl mb-4 text-gray-400">💳</div>
          <h2 className="text-gray-700 font-semibold text-lg mb-2">
            هنوز تراکنشی ندارید
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            پس از رزرو و پرداخت اولین تور، جزئیات تراکنش‌ها در این بخش نمایش داده می‌شود.
          </p>
          <button
            onClick={() => (window.location.href = "/")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-medium transition-all"
          >
            بازگشت به صفحه اصلی
          </button>
        </div>
      )}
    </div>
  );
}
