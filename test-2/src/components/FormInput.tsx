import type { InputHTMLAttributes } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: FieldError;
  registration?: UseFormRegisterReturn;
};

export function FormInput({
  label,
  error,
  registration,
  id,
  ...props
}: FormInputProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        {...registration}
        {...props}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="form-field__error">{error.message}</span>}
    </div>
  );
}
