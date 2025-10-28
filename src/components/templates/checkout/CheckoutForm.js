"use client";

import { DatePicker } from "zaman";
import { useForm } from "react-hook-form";
import { useAddOrder } from "@/core/services/mutation";
import { useRouter } from "next/navigation";

function CheckoutForm({ tour }) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm({ mode: "onChange" });

  const { mutate, isPending } = useAddOrder({
    onSuccess: () => {
      router.push("/orders/success");
    },
  });

  const watchAll = watch();
  const isFormValid =
    watchAll.fullName &&
    watchAll.nationalCode &&
    watchAll.birthDate &&
    watchAll.gender;

  const onSubmit = (data) => {
    const payload = {
      fullName: data.fullName,
      nationalCode: data.nationalCode,
      gender: data.gender,
      birthDate: data.birthDate,
    };
    console.log("ارسال سفارش:", payload);
    mutate(payload);
  };

  const start = new Date(tour.startDate);
  const end = new Date(tour.endDate);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const nights = days - 1;

  return (
    <div className="max-w-6xl mx-auto p-5">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 bg-white p-8 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">مشخصات مسافر</h3>

          <form id="checkout-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <input
                  {...register("fullName", { required: true })}
                  placeholder="نام و نام خانوادگی"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                />
                {errors.fullName && (
                  <span className="text-red-500 text-sm mt-2">نام و نام خانوادگی ضروری است</span>
                )}
              </div>

              <div className="flex flex-col">
                <input
                  {...register("nationalCode", {
                    required: true,
                    pattern: /^\d{10}$/,
                  })}
                  placeholder="کد ملی"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                />
                {errors.nationalCode && (
                  <span className="text-red-500 text-sm mt-2">کد ملی معتبر نیست</span>
                )}
              </div>

              <div className="flex flex-col  items-center justify-center relative border rounded-lg border-gray-300 ">
                  <Controller
              control={control}
              name="date"
              render={({ field: { onChange } }) => (
                <DatePicker
                  range
                  wrapperClassName="w-full"
                  inputClass="w-full border-none outline-none bg-transparent p-2 cursor-pointer text-right text-gray-800 text-sm"
                  placeholder="تاریخ رفت و برگشت"
                  onChange={(e) => onChange({ startDate: e.from, endDate: e.to })}
                />
              )}
            />
                {errors.birthDate && (
                  <span className="text-red-500 text-sm mt-2">تاریخ تولد ضروری است</span>
                )}
              </div>

              <div className="flex flex-col">
                <select 
                  {...register("gender", { required: true })}
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 transition-colors"
                >
                  <option value="">انتخاب جنسیت</option>
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                </select>
                {errors.gender && (
                  <span className="text-red-500 text-sm mt-2">جنسیت ضروری است</span>
                )}
              </div>
            </div>
          </form>
        </div>

        {tour && (
          <div className="w-full lg:w-80 bg-white p-6 rounded-xl shadow-lg h-fit">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h4 className="text-lg font-semibold text-gray-900">
                  {tour.title}{" "}
                  <span className="text-gray-600 text-sm">
                    ({days} روز و {nights} شب)
                  </span>
                </h4>
              </div>

              <div className="flex justify-between items-center text-lg pt-4 border-t border-gray-200">
                <span className="font-semibold text-gray-800">قیمت:</span>
                <span className="text-gray-900">
                  {tour.price?.toLocaleString("fa-IR")}{" "}
                  <span className="text-gray-600 text-base">تومان</span>
                </span>
              </div>
            </div>
            
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={!isFormValid || isPending}
              className="w-full p-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg font-semibold mt-6 transition-colors"
            >
              {isPending ? "در حال ثبت سفارش..." : "پرداخت نهایی"}
            </button>
          </div>
        )}
      </div>

      

    </div>
  );
}

export default CheckoutForm;