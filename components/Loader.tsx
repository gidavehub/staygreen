"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Loader() {
    const container = useRef<HTMLDivElement>(null);
    const circle = useRef<HTMLDivElement>(null);
    const text = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.to(circle.current, {
            scale: 1,
            duration: 1.5,
            ease: "power4.inOut",
        })
            .to(text.current, {
                opacity: 0,
                y: -20,
                duration: 0.5,
            }, "-=0.5")
            .to(container.current, {
                opacity: 0,
                yPercent: -100,
                duration: 0.8,
                ease: "power2.inOut",
                onComplete: () => {
                    if (container.current) {
                        container.current.style.display = "none";
                    }
                },
            });
    }, { scope: container });

    return (
        <div
            ref={container}
            className="fixed inset-0 z-50 flex items-center justify-center bg-staygreen-dark text-white overflow-hidden"
        >
            <div
                ref={circle}
                className="absolute w-[200vw] h-[200vw] rounded-full bg-staygreen-light origin-center scale-0"
            />
            <div
                ref={text}
                className="relative z-10 w-64 h-24 mix-blend-difference"
            >
                <Image src="/logo.png" alt="Staygreen Logo" fill className="object-contain" priority />
            </div>
        </div>
    );
}
