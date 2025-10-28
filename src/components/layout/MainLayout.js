"use client";

import React from "react";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";

function MainLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default MainLayout;
