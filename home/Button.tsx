
import React from "react";

interface ButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  text,
  className,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        mt-8
        h-[60px]
        w-full
        max-w-[512px]
        rounded-full
        font-medium
        text-white
        transition
        ${
          disabled
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#013941] hover:bg-[#012b31]"
        }
        ${className ?? ""}
      `}
    >
      {text}
    </button>
  );
};

export default Button;










/*
import React from "react";

interface ButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  text,
  className,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        mt-8 h-[60px] w-[512px] rounded-[12px]
        font-medium text-white transition
        ${
          disabled
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#013941] hover:bg-[#012b31]"
        }
      `}
    >
      {text}
    </button>
  );
};

export default Button;


"make this responsive and dont alter the original design"

*/