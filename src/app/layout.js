import { yekan } from "@/core/utils/fonts";

import "./globals.css";
import TanstackQueryProvider from "@/components/partials/provider/TanstackQueryProvider";
import { Toaster } from "react-hot-toast";
import MainLayout from "@/components/layout/MainLayout";

export const metadata = {
  title: "تورینو",
  description: "ساماته گردشگری تورینو",
  icons: {
    icon: "favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={yekan.className}>
      <body>
        <TanstackQueryProvider>
          <MainLayout>{children}</MainLayout>
        </TanstackQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
