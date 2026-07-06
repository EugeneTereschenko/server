import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registrationSchema, { RegistrationFormData } from "./valid";

export const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onTouched", // Validates as the user interacts
  });

  const onSubmit = async (data: RegistrationFormData) => {
    // Simulate API Call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form Submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-container">
      {/* Email Field */}
      <div>
        <label>Email</label>
        <input {...register("email")} placeholder="you@example.com" />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

      {/* Password Field */}
      <div>
        <label>Password</label>
        <input type="password" {...register("password")} />
        {errors.password && <p className="error">{errors.password.message}</p>}
      </div>

      {/* Confirm Password */}
      <div>
        <label>Confirm Password</label>
        <input type="password" {...register("confirmPassword")} />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword.message}</p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Registering..." : "Sign Up"}
      </button>
    </form>
  );
};