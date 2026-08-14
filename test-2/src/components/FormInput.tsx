import type { InputHTMLAttributes, ReactNode } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: FieldError;
  registration?: UseFormRegisterReturn;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
};

export function FormInput({
  label,
  error,
  registration,
  leftIcon,
  rightElement,
  id,
  ...props
}: FormInputProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <div
        className={`form-input-wrapper ${
          error ? "form-input-wrapper--error" : ""
        }`}
      >
        {leftIcon && (
          <span className="form-input-wrapper__icon">{leftIcon}</span>
        )}
        <input
          id={id}
          {...registration}
          {...props}
          aria-invalid={Boolean(error)}
        />
        {rightElement && (
          <div className="form-input-wrapper__action">{rightElement}</div>
        )}
      </div>
      {error && <span className="form-field__error">{error.message}</span>}
    </div>
  );
}
