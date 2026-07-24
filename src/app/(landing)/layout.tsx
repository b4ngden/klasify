"use client";

import { useEffect } from "react";
import { Fragment } from "react/jsx-runtime";

export default function LandingLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    useEffect(() => {
        document.documentElement.setAttribute("data-layout", "topnav");
        document.documentElement.removeAttribute("data-sidenav-size");

        const scripts = [
            "config.js",
            "vendor.min.js",
            "app.js",
        ];

        scripts.forEach((src) => {
        // Cek apakah script sudah ada
        const exists = document.querySelector(
            `script[src="/asset/boron/js/${src}"]`
        );

        if (exists) return;

        const script = document.createElement("script");
        script.src = `/asset/boron/js/${src}`;
        script.async = false; // agar urutan sesuai array
        document.body.appendChild(script);
        });

    }, []);
    return (
        <Fragment>
            <head>
                <link rel="stylesheet" href="/asset/boron/css/app.css" />
                <link rel="stylesheet" href="/asset/boron/css/vendor.min.css" />
                <link rel="stylesheet" href="/asset/boron/css/icons.min.css" />
            </head>
            <body>
                <div className="wrapper">
                    {children}
                </div>
            </body>
        </Fragment>
    );
}
