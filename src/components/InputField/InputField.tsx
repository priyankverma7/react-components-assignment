import React, { useState } from "react";
import type { InputFieldProps } from "./InputField.types";
import clsx from "clsx";
import {
  AiOutlineClose,
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variantClasses = {
  filled: "bg-gray-100 border border-gray-300 dark:bg-gray-700 dark:border-gray-600",
  outlined: "border border-gray-400 dark:border-gray-600",
  ghost: "border-none bg-transparent dark:text-gray-200",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = "outlined",
  size = "md",
  type = "text",
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState(value || "");

  const handleClear = () => {
    setInternalValue("");
    onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <div className="w-full flex flex-col gap-1">
      {label && <label className="text-sm font-medium dark:text-gray-200">{label}</label>}

      <div className="relative flex items-center">
        <input
          type={type === "password" && !showPassword ? "password" : "text"}
          value={internalValue}
          onChange={(e) => {
            setInternalValue(e.target.value);
            onChange?.(e);
          }}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={invalid}
          className={clsx(
            "w-full rounded-md focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100",
            sizeClasses[size],
            variantClasses[variant],
            invalid && "border-red-500 focus:ring-red-500",
            (disabled || loading) && "bg-gray-200 cursor-not-allowed dark:bg-gray-600"
          )}
        />

        
        {loading && (
          <AiOutlineLoading3Quarters className="absolute right-2 animate-spin text-gray-500 dark:text-gray-300" />
        )}

        
        {internalValue && !disabled && !loading && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-10 text-gray-500 hover:text-black dark:hover:text-white"
          >
            <AiOutlineClose />
          </button>
        )}


        {type === "password" && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2 text-gray-500 hover:text-black dark:hover:text-white"
          >
            {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
          </button>
        )}
      </div>

    
      {helperText && !invalid && (
        <p className="text-xs text-gray-500 dark:text-gray-400">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};
