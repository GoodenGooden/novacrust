
import React, { useState, useRef, useEffect } from "react";
import { SlArrowDown } from "react-icons/sl";

interface Country {
    code: string;
    flag: string; // path to image in public folder
    label: string;
}

interface PhoneNumberInputProps {
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    countries?: Country[];
}

const defaultCountries: Country[] = [
    { code: "+1", flag: "/public/us.jpg", label: "US" },
    { code: "+44", flag: "/public/Gb.png", label: "GB" },
    { code: "+234", flag: "/public/nig.png", label: "NG" },
];

const Phoneno: React.FC<PhoneNumberInputProps> = ({
    placeholder = "000-000-00000",
    value,
    onChange,
    countries = defaultCountries,
}) => {
    const [phone, setPhone] = useState(value || "");
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);
    const [open, setOpen] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);

    const handlePhoneChange = (val: string) => {
        setPhone(val);
        onChange?.(`${selectedCountry.code}${val}`);
    };

    const handleCountrySelect = (country: Country) => {
        setSelectedCountry(country);
        setOpen(false);
        onChange?.(`${country.code}${phone}`);
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className="flex flex-col mt-6 w-full max-w-[512px] relative">
            <label className="mb-2 text-gray-700 font-medium">Phone Number</label>

            <div className="flex items-center border border-[#E0E0E0] rounded-full h-[60px] w-full relative">
                {/* Country dropdown */}
                <div
                    className="flex items-center px-3 border-r border-[#E0E0E0] cursor-pointer select-none z-20"
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpen(!open);
                    }}
                >

                    <span className="mr-2">{selectedCountry.code}</span>
                    {/* Flag image */}
                    <img
                        src={selectedCountry.flag}
                        alt={selectedCountry.code}
                        className="w-6 h-6 rounded-full mr-2 object-cover"
                    />

                    {/* Icon inside box */}
                    <div className="flex items-center justify-center w-6 h-6 bg-gray-200 rounded">
                        <SlArrowDown className="w-3 h-3 text-black" />
                    </div>

                    {/* Dropdown */}
                    {open && (
                        <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                            {countries.map((c) => (
                                <div
                                    key={c.code}
                                    className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleCountrySelect(c)}
                                >

                                    <span>{c.code}</span>
                                    <img
                                        src={c.flag}
                                        alt={c.code}
                                        className="w-5 h-5 rounded-full mr-2 object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Phone input */}
                <input
                    type="tel"
                    placeholder={placeholder}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className="flex-1 h-full px-4 rounded-r-full focus:outline-none placeholder:text-gray-400"
                />
            </div>
        </div>
    );
};

export default Phoneno;



