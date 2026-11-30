import type { ButtonHTMLAttributes } from "react";

/** One interaction foundation; existing semantic variants remain compatible. */
export function Button({
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={`eureka-button ${className}`.trim()}
      {...props}
    />
  );
}
