"use client";

import { Controller, useForm } from "react-hook-form";
import { DatePicker } from "zaman";
import { useRouter } from "next/navigation";
import QueryString from "qs";
import { flattenObject } from "@/core/utils/helper";
import { TbWorldSearch } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { LuCalendarDays } from "react-icons/lu";
import useQuery from "@/core/hooks/query";
import { useEffect } from "react";
import { PiPlaceholder } from "react-icons/pi";

function SearchForm() {
  const { register, handleSubmit, control, reset } = useForm();
  const router = useRouter();
  const { getQuery } = useQuery();

  useEffect(() => {
    const originId = getQuery("originId");
    const destinationId = getQuery("destinationId");
    if (originId && destinationId) reset({ originId, destinationId });
  }, []);

  const submitHandler = (form) => {
    const query = QueryString.stringify(flattenObject(form));
    router.push(`/?${query}`);
  };

  return (
    <div className="flex flex-col justify-center items-center p-5 bg-gray-50 min-h-[200px]">
      <h2 className="text-center my-8 font-semibold text-2xl text-gray-800">
        <span className="text-green-600 font-semibold text-2xl">تورینو</span>{" "}
        برگزارکننده بهترین تورهای داخلی و خارجی
      </h2>

      <form
        onSubmit={handleSubmit(submitHandler)}
        className="flex items-center justify-center p-3 border border-gray-300 rounded-lg shadow-sm bg-white w-fit max-w-[90%] flex-wrap gap-3"
      >
        {/* مبدا */}
        <div className="flex items-center min-w-[180px] px-3 py-2 relative">
          <GrLocation className="ml-2 text-gray-800 text-lg" />
          <select
            {...register("originId")}
            className="border-none outline-none bg-transparent p-2 text-sm text-gray-800 w-full"
          >
            <option value="">مبدا را انتخاب کنید</option>
            <option value="1">تهران</option>
            <option value="2">سنندج</option>
            <option value="3">مادرید</option>
            <option value="4">اصفهان</option>
            <option value="5">سلیمانیه</option>
            <option value="6">هولر</option>
            <option value="7">مازندران</option>
          </select>
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-px h-[60%] bg-gray-300"></div>
        </div>

        {/* مقصد */}
        <div className="flex items-center min-w-[180px] px-3 py-2 relative">
          <TbWorldSearch className="ml-2 text-gray-800 text-lg" />
          <select
            {...register("destinationId")}
            className="border-none outline-none bg-transparent p-2 text-sm text-gray-800 w-full"
          >
            <option value="">مقصد را انتخاب کنید</option>
            <option value="1">تهران</option>
            <option value="2">سنندج</option>
            <option value="3">مادرید</option>
            <option value="4">اصفهان</option>
            <option value="5">سلیمانیه</option>
            <option value="6">هولر</option>
            <option value="7">مازندران</option>
          </select>
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-px h-[60%] bg-gray-300"></div>
        </div>

        <div className="flex items-center min-w-[180px] px-3 py-2 relative">
          
          <LuCalendarDays className="ml-2 text-gray-800 text-lg" /><h3>تاریخ</h3>
          <Controller
            control={control}
          
            name="date"
            render={({ field: { onChange } }) => (
              <DatePicker
                range
                round="x2"
                accentColor="#28A745"
                inputClass="w-full lg:w-[110px] xl:w-[150px] outline-0"
           placeholder="تاریخ "
                onChange={(e) => onChange({ startDate: e.from, endDate: e.to })}
              />
            )}
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white border-none px-8 py-3 rounded-lg cursor-pointer text-base font-semibold transition-all duration-300 ease-in-out hover:bg-green-700"
        >
          جستجو
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
