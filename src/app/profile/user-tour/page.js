"use client";

import { useGetUserTours } from "@/core/services/queries";
import { FaBus, FaShip, FaPlane, FaCar } from "react-icons/fa";
import { MdTour } from "react-icons/md";
import Loader from "@/components/atoms/Loader";

export default function UserToursPage() {
  const { data, isLoading, isError } = useGetUserTours();

  const tours = data?.data || [];

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="text-center p-8 text-red-500">
        خطا در دریافت اطلاعات تورها
      </div>
    );

  const getWeekdayFa = (date) => {
    const days = [
      "یکشنبه",
      "دوشنبه",
      "سه‌شنبه",
      "چهارشنبه",
      "پنجشنبه",
      "جمعه",
      "شنبه",
    ];
    return days[new Date(date).getDay()];
  };

  const getTransportName = (type) => {
    switch (type) {
      case "Airplane":
        return "هواپیما";
      case "Bus":
        return "اتوبوس";
      case "Ship":
        return "کشتی";
      case "SUV":
      case "Van":
        return "خودرو";
      default:
        return "وسیله نقلیه";
    }
  };

  const getTransportIcon = (type) => {
    switch (type) {
      case "Airplane":
        return <FaPlane className="text-blue-500 text-lg" />;
      case "Bus":
        return <FaBus className="text-blue-500 text-lg" />;
      case "Ship":
        return <FaShip className="text-blue-500 text-lg" />;
      case "SUV":
      case "Van":
        return <FaCar className="text-blue-500 text-lg" />;
      default:
        return <FaBus className="text-blue-500 text-lg" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl text-gray-800 mb-6 font-semibold">تورهای من</h2>

      {tours.length === 0 ? (
        <div className="bg-white shadow-sm rounded-xl p-10 text-center text-gray-500 text-lg">
          هنوز توری رزرو نکرده‌اید 🌿
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {tours.map((tour) => {
            const start = new Date(tour.startDate);
            const end = new Date(tour.endDate);
            const now = new Date();
            const isFinished = end < now;

            return (
              <div
                key={tour.id}
                className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all"
              >
             
                <div className="flex flex-col md:flex-row items-center justify-between p-5">
                  <div className="flex items-center gap-3">
                    <MdTour className="text-green-600 text-2xl" />
                    <h3 className="text-lg text-gray-800 font-medium">
                      {tour.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 mr-10">
                    {getTransportIcon(tour.fleetVehicle)}
                    <span>{getTransportName(tour.fleetVehicle)}</span>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3 text-sm text-gray-700">
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isFinished
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {isFinished ? "به اتمام رسیده" : "در حال برگزاری"}
                    </div>
                  </div>
                </div>

      
                <div className="border-t border-gray-100 px-5 py-4 grid grid-cols-1 sm:grid-cols-2 gap-0 text-gray-700">
                  <div>
                    <span className="font-medium text-gray-900">
                      زمان پرواز:
                    </span>{" "}
                    {getWeekdayFa(start)} {start.toLocaleDateString("fa-IR")}
                  </div>
                  <div>
                    <span className="font-medium text-gray-900 ">
                      تاریخ برگشت:
                    </span>{" "}
                    {getWeekdayFa(end)} {end.toLocaleDateString("fa-IR")}
                  </div>
                </div>

             
                <div className="border-t border-gray-200 pt-4 pb-4 px-5 flex flex-col sm:flex-row justify-between items-start sm:items-center text-sm text-gray-700">
                  <div>
                    <span className="font-medium text-gray-900">
                      شماره تور:
                    </span>{" "}
                    {tour.id.slice(0, 8)}
                  </div>

                  <div className="flex items-center gap-2  mt-3 sm:mt-0">
                    <span className="text-gray-500">مبلغ پرداخت شده:</span>
                    <span className="text-green-600 font-semibold text-base">
                      {tour.price?.toLocaleString("fa-IR")} تومان
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
