
import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

interface DropdownProps {
  options: { value: string; label: string }[];
}

const Dropdown: React.FC<DropdownProps> = ({ options }) => {
  const [selected, setSelected] = useState("");

  return (
    <div className="flex flex-col mt-10 w-full max-w-[512px] relative">
      <p className="mb-2 text-[#013941] text-[16px] font-outfit font-medium">
        Bank
      </p>

      <div className="relative">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="
            appearance-none
            w-full
            h-[60px]
            px-4
            pr-10
            rounded-full
            border border-[#E0E0E0]
            focus:outline-none
            placeholder:text-[#013941] 
            placeholder:text-[16px] 
            placeholder:font-outfit 
            placeholder:font-semibold
          "
        >
          <option value="" disabled selected>
            Select an option
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Slimmer custom arrow */}
        <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#013941] " />
      </div>

      {selected && (
        <p className="mt-2 text-gray-600">You selected: {selected}</p>
      )}
    </div>
  );
};

export default Dropdown;





