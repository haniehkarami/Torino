import Link from "next/link";

function PaymentPage({ searchParams }) {
  if (searchParams?.status === "success")
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>‍‍پرداخت با موفقیت انجام شد </p>
        <Link href={"/profile"}>برو به حساب کاربری</Link>
      </div>
    );
  return (
    <div className="border border-red-200 rounded-lg shadow-sm p-6">
      <p>متاسفانه پرداخت انجام نشد</p>
      <Link href={"/"}>بازگشت به صفحه اصلی</Link>
    </div>
  );
}

export default PaymentPage;

