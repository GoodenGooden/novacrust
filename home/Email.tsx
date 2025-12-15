
import React, { useState } from "react";

interface EmailInputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const Email: React.FC<EmailInputProps> = ({
  label,
  placeholder = "Enter your email",
  value,
  onChange,
}) => {
  const [error, setError] = useState("");

  // Simple email validation
  const handleChange = (val: string) => {
    if (onChange) onChange(val);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val && !emailRegex.test(val)) {
      setError("Please enter a valid email address");
    } else {
      setError("");
    }
  };

  return (
    <div className="flex flex-col mt-6 w-full max-w-[512px]">
      <label className="mb-2 text-gray-700 font-medium">{label}</label>

      <input
        type="email"
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="
          w-full
          h-[60px]
          px-6
          rounded-full
          border border-[#E0E0E0]
          focus:outline-none focus:ring-2 focus:ring-blue-500
          placeholder:text-gray-400
        "
      />

      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default Email;






