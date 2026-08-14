import { useState } from "react";
import {
  BuildingOffice2Icon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormInput } from "./FormInput";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(
      z.email({
        error: "Please enter a valid email address",
      }),
    ),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  if (!isOpen) return null;

  const handleClose = () => {
    reset();
    setShowPassword(false);
    onClose();
  };

  const onSubmit = async (values: LoginFormValues) => {
    console.log(values);
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success("Logged in successfully", {
      description: "Welcome back to KeDA ERP.",
    });
  };

  return (
    <div
      className="login-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-title"
    >
      <button
        type="button"
        className="login-modal__backdrop"
        onClick={handleClose}
        aria-label="Close login modal"
      />
      <div className="login-modal__content">
        <button
          type="button"
          className="login-modal__close"
          onClick={handleClose}
          aria-label="Close"
        >
          <XMarkIcon />
        </button>
        <div className="login-modal__header">
          <div className="login-modal__logo">
            <BuildingOffice2Icon />
          </div>
          <h2 id="login-title">Welcome Back</h2>
          <p>Log in to manage your business</p>
        </div>
        <form
          className="login-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FormInput
            id="login-email"
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            registration={register("email")}
            error={errors.email}
            leftIcon={<EnvelopeIcon />}
          />

          <div className="login-form__password">
            <div className="login-form__password-header">
              <span>Password</span>

              <a href="#" onClick={(event) => event.preventDefault()}>
                Forgot Password?
              </a>
            </div>
            <FormInput
              id="login-password"
              label=""
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              registration={register("password")}
              error={errors.password}
              leftIcon={<LockClosedIcon />}
              rightElement={
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              }
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="button button--primary button--large"
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
