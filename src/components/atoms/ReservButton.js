"use client";

import { useAddToBasket } from "@/core/services/mutation";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import styles from "./ReserveButton.module.css";

function ReserveButton({ id }) {
  const { mutate, isPending } = useAddToBasket();
  const router = useRouter();

  const cartHandler = () => {
    if (isPending) return;
    mutate(id, {
      onSuccess: (data) => {
        toast.success(data?.data?.message || "به سبد خرید اضافه شد");
         router.push(`/checkout/${id}`);
      },
      onError: (error) => {
        toast.error("ابتدا وارد حساب کاربری شوید");
      },
    });
  };

  return (
    <button
      onClick={cartHandler}
      disabled={isPending}
      className={styles.button}
    >
      {isPending ? "در حال ثبت..." : "ثبت و خرید نهایی"}
    </button>
  );
}

export default ReserveButton;
