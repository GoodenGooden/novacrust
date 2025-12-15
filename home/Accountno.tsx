
import React from "react";

interface AccountNaProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const Accountno: React.FC<AccountNaProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col mt-6 w-full max-w-[512px]">
      <label className="mb-2 text-gray-700 font-medium">{label}</label>

      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="
          h-[60px]
          w-full
          px-6
          rounded-full
          border border-[#E0E0E0]
          focus:outline-none
          placeholder:text-gray-400
           
        "
      />
    </div>
  );
};

export default Accountno;






