import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8 flex items-center justify-between h-[76px]">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-epilogue font-bold text-2xl text-edunity-dark">
            <span className="text-edunity-purple">e</span>dunity
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {["Home", "Course", "Pages", "Blog", "Contact"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="font-sora text-[15px] text-edunity-dark hover:text-edunity-purple transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link to="/auth/login" className="font-sora text-[15px] text-edunity-dark hover:text-edunity-purple">
            Login
          </Link>
          <Link
            to="/auth/signup"
            className="font-sora text-[15px] text-white bg-edunity-purple px-6 py-3 rounded-full hover:bg-edunity-purple-dark transition-colors"
          >
            Sign Up
          </Link>
        </div>

        <button className="lg:hidden p-2">
          <div className="w-6 h-0.5 bg-edunity-dark mb-1.5" />
          <div className="w-6 h-0.5 bg-edunity-dark mb-1.5" />
          <div className="w-6 h-0.5 bg-edunity-dark" />
        </button>
      </div>
    </nav>
  );
}

function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ cnie: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const response = await fetch("http://localhost:8080/api/students/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("student", JSON.stringify({
        id: data.id,
        cnie: data.cnie,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
      }));

      toast.success(`Welcome back, ${data.firstName}!`);
      setTimeout(() => navigate("/courses"), 1500);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
      <div>
        <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
          CNIE <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="cnie"
          value={formData.cnie}
          onChange={handleInputChange}
          placeholder="Enter your CNIE"
          required
          className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
          Password <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          required
          className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-7 bg-edunity-purple text-white rounded-full py-3 font-sora font-medium text-sm hover:bg-edunity-purple-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <p className="text-center font-sora text-sm text-edunity-body">
        Don't have an account?{" "}
        <Link to="/auth/signup" className="text-edunity-purple hover:text-edunity-purple-dark font-medium">
          Sign up here
        </Link>
      </p>
    </form>
  );
}

function SignupForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cnie: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const response = await fetch("http://localhost:8080/api/students/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Registration failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("student", JSON.stringify({
        id: data.id,
        cnie: data.cnie,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
      }));

      toast.success("Account created successfully!");
      setTimeout(() => navigate("/courses"), 1500);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
      <div>
        <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
          CNIE <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="cnie"
          value={formData.cnie}
          onChange={handleInputChange}
          placeholder="Enter your CNIE"
          required
          className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="First name"
            required
            className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Last name"
            required
            className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          required
          className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block font-sora text-sm font-medium text-edunity-dark mb-2">
          Password <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          required
          className="w-full px-4 py-2.5 border border-edunity-purple/20 rounded-lg font-sora text-sm text-edunity-dark placeholder-edunity-muted focus:border-edunity-purple focus:outline-none transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-7 bg-edunity-purple text-white rounded-full py-3 font-sora font-medium text-sm hover:bg-edunity-purple-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? "Creating account..." : "Sign Up"}
      </button>

      <p className="text-center font-sora text-sm text-edunity-body">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-edunity-purple hover:text-edunity-purple-dark font-medium">
          Login here
        </Link>
      </p>
    </form>
  );
}

export function LoginPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-[76px] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="font-epilogue font-bold text-4xl text-edunity-dark mb-3">Welcome Back</h1>
            <p className="font-sora text-[15px] text-edunity-body">Sign in to access your courses</p>
          </div>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}

export function SignupPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-[76px] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="font-epilogue font-bold text-4xl text-edunity-dark mb-3">Create Account</h1>
            <p className="font-sora text-[15px] text-edunity-body">Join us and start learning today</p>
          </div>
          <SignupForm />
        </div>
      </main>
    </div>
  );
}
