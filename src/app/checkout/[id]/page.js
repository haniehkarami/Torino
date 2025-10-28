"use client";

import Loader from "@/components/atoms/Loader";
import CheckoutForm from "@/components/templates/checkout/CheckoutForm";
import { useGetTour, useGetUserBasket } from "@/core/services/queries";

function CheckoutPage({ params }) {
  const { id } = params;
  console.log("Checkout ID:", id);

  const { data: tourRes, isLoading: tourLoading } = useGetTour(id);
  const { data: basketRes, isLoading: basketLoading } = useGetUserBasket();

  const tour = tourRes?.data;
  const basket = basketRes?.data;

  if (tourLoading || basketLoading) return <Loader />;

  if (!tour) {
    return <div style={{ padding: 40, textAlign: "center" }}>تور یافت نشد</div>;
  }

  if (!basket || basket.items?.length === 0) {
    return <div style={{ padding: 40, textAlign: "center" }}>سبد خرید شما خالی است</div>;
  }

  return <CheckoutForm tour={tour} />;
}

export default CheckoutPage;
