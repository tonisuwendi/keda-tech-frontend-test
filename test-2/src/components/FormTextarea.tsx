import type { TextareaHTMLAttributes } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: FieldError;
  registration?: UseFormRegisterReturn;
};

export function FormTextarea({
  label,
  error,
  registration,
  id,
  ...props
}: FormTextareaProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        {...registration}
        {...props}
        aria-invalid={Boolean(error)}
      />
      {error && <span className="form-field__error">{error.message}</span>}
    </div>
  );
}
