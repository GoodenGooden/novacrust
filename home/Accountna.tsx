
import React from "react";

interface AccountNaProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;

}

const Accountna: React.FC<AccountNaProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
  
}) => {
  return (
    <div className="flex justify-center mt-6 w-full">
      <div className="w-full max-w-[512px]">
        <label className="mb-2 block text-[#013941] text-[16px] font-outfit font-medium">
          {label}
        </label>

         <input
        className={`
          accountna-input
          h-[60px]
          w-full
          px-6
          rounded-full
          border
          border-[#E0E0E0]
          
        `}
          
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Accountna;










