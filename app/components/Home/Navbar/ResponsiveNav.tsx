"use client";
import React, { useEffect, useState } from "react";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const ResponsiveNav = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIsMounted(true);
        }, 0);

        return () => clearTimeout(timeoutId);
    }, []);

    // Prevent server/client hydration mismatch by returning null until mounted on the client
    if (!isMounted) {
        return null;
    }

    return (
        <div>
            <Nav />
            <MobileNav />
        </div>
    );
};

export default ResponsiveNav;