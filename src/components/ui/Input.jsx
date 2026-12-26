

import { useId } from "react";

function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  id,
  className = "",
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-gray-300 font-medium mb-2"
        >
          {label}
        </label>
      )}

      <input
        {...rest}
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${inputId}-error` : rest["aria-describedby"]
        }
        className={`
          w-full bg-gray-800 text-white
          border rounded-lg px-4 py-3
          outline-none focus:border-orange-500
          transition
          ${error ? "border-red-500" : "border-gray-700"}
          ${className}
        `}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="text-red-400 text-sm mt-2"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;

