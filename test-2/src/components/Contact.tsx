import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormInput } from "./FormInput";
import { FormTextarea } from "./FormTextarea";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: z.email({
    error: "Please enter a valid email address",
  }),
  message: z
    .string()
    .min(1, "Message is required")
    .min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    console.log(values);
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success("Message sent successfully", {
      description: "We'll get back to you shortly.",
    });
    reset();
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__content">
        <div className="contact__info">
          <img src="/undraw-contact.svg" alt="Contact" />
          <h2>Get in touch with us</h2>
          <p>
            Have questions about KeDA ERP or need help setting up your account?
            Fill out the form and our team will get back to you shortly.
          </p>
          <div className="contact__details">
            <a href="mailto:support@kedaerp.com">
              <EnvelopeIcon />
              <span>support@kedaerp.com</span>
            </a>
            <a href="tel:+15551234567">
              <PhoneIcon />
              <span>+1 (555) 123-4567</span>
            </a>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FormInput
            id="name"
            label="Name"
            placeholder="Jane Doe"
            registration={register("name")}
            error={errors.name}
          />
          <FormInput
            id="email"
            type="email"
            label="Email"
            placeholder="jane@company.com"
            registration={register("email")}
            error={errors.email}
          />
          <FormTextarea
            id="message"
            label="Message"
            placeholder="How can we help you?"
            registration={register("message")}
            error={errors.message}
          />
          <button
            type="submit"
            className="button button--primary button--large"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
