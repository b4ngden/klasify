"use client";

import { useEffect } from "react";
import { Fragment } from "react/jsx-runtime";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
      document.documentElement.removeAttribute("data-layout");
      document.documentElement.setAttribute("data-sidenav-size", "sm-hover");
  }, []);
  return (
    <Fragment>
        <head>
            <link rel="stylesheet" href="/asset/boron/css/app.css" />
        </head>
        {children}
    </Fragment>
  );
}