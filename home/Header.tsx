
import React from "react";
import { GoArrowLeft } from "react-icons/go";

export default function Header() {
    return (
        <div className="relative w-full flex items-center justify-center rounded-[30px]">
            {/* Arrow on the left */}
            <GoArrowLeft
                size={26}
                className="absolute left-10"
            />

            {/* Title centered */}
            <p className="text-[#013941] font-outfit font-medium text-[20px] leading-none">
                Recipient details
            </p>
        </div>
    );
}
