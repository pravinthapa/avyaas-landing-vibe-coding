import { useState } from "react";
import {
  MailIcon,
  PhoneIcon,
  UserIcon,
  CheckCircleIcon,
  SparklesIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { motion } from "framer-motion";
interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
  setOpen: (v: boolean) => void;
}

type Step = "details" | "otp" | "success";

const RegisterModal = ({
  setOpen,
  isOpen,
  onClose,
  onSwitchToLogin,
}: RegisterModalProps) => {
  const [step, setStep] = useState<Step>("details");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Sending OTP to:", formData.phone);
      setIsLoading(false);
      setStep("otp");
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Verifying OTP:", otp.join(""));
      setIsLoading(false);
      setStep("success");

      setTimeout(() => {
        handleClose();
      }, 2000);
    }, 1500);
  };

  const handleResendOTP = () => {
    console.log("Resending OTP to:", formData.phone);
    setOtp(["", "", "", "", "", ""]);
  };

  const handleClose = () => {
    setStep("details");
    setFormData({ name: "", email: "", phone: "" });
    setOtp(["", "", "", "", "", ""]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          onClick={() => setOpen(true)}
          size="lg"
          className="cursor-pointer from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-[16px] px-6 shadow-lg hover:shadow-primary/50"
        >
          Sign Up Free
        </Button>
      </motion.div>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden">
        {step === "details" && (
          <>
            <div className=" from-secondary/10 via-secondary/5 to-transparent p-8 pb-6">
              <DialogHeader>
                <div className="flex justify-center mb-4"></div>
                <DialogTitle className="text-h2 font-bold text-center text-foreground">
                  Join for Free
                </DialogTitle>
                <p className="text-body text-muted-foreground text-center mt-2">
                  Start your learning journey with 10M+ students
                </p>
              </DialogHeader>
            </div>

            <form onSubmit={handleSendOTP} className="px-8 pb-8 space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="text-body font-medium text-foreground mb-2 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                      size={20}
                    />
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="pl-12 h-12 text-body  transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-body font-medium text-foreground mb-2 block">
                    Email Address
                  </label>
                  <div className="relative">
                    <MailIcon
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                      size={20}
                    />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="pl-12 h-12 text-body  transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-body font-medium text-foreground mb-2 block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="flex gap-2">
                      <Input
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="flex-1 h-12 text-body  transition-colors"
                        pattern="[0-9]{10}"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
                <div className="flex gap-3">
                  <ShieldCheckIcon
                    className="text-secondary flex-shrink-0 mt-0.5"
                    size={20}
                  />
                  <p className="text-caption text-muted-foreground leading-relaxed">
                    By signing up, you agree to our{" "}
                    <a
                      href="#"
                      className="text-secondary hover:underline font-medium"
                    >
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      className="text-secondary hover:underline font-medium"
                    >
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-secondary  hover:bg-[#08bf82] h-12 text-white cursor-pointer font-semibold shadow-lg shadow-secondary/20 transition-all hover:shadow-xl hover:shadow-secondary/30"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30  border-t-white rounded-full animate-spin" />
                    Sending OTP...
                  </div>
                ) : (
                  "Continue with OTP"
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-caption">
                  <span className="bg-background px-4 text-muted-foreground">
                    or
                  </span>
                </div>
              </div>

              <div className="text-center text-body">
                <span className="text-muted-foreground">
                  Already have an account?{" "}
                </span>
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-secondary hover:text-secondary/80 cursor-pointer font-semibold transition-colors"
                >
                  Login
                </button>
              </div>
            </form>
          </>
        )}

        {step === "otp" && (
          <>
            <div className="bg-gradient-to-br from-secondary/10 via-secondary/5 to-transparent p-8 pb-6">
              <DialogHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <ShieldCheckIcon className="text-white" size={24} />
                    </div>
                  </div>
                </div>
                <DialogTitle className="text-h2 font-bold text-center text-foreground">
                  Verify OTP
                </DialogTitle>
                <p className="text-body text-muted-foreground text-center mt-2">
                  Enter the 6-digit code sent to
                  <br />
                  <span className="font-semibold text-foreground">
                    {formData.phone}
                  </span>
                </p>
              </DialogHeader>
            </div>

            <form onSubmit={handleVerifyOTP} className="px-8 pb-8 space-y-6">
              <div className="flex gap-3 justify-center">
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    className="w-14 h-14 text-center text-h3 font-bold border-2 focus:border-secondary transition-colors"
                    required
                  />
                ))}
              </div>

              <div className="text-center">
                <p className="text-body text-muted-foreground mb-2">
                  Didn't receive the code?
                </p>
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-secondary hover:text-secondary/80 font-semibold transition-colors"
                >
                  Resend OTP
                </button>
              </div>

              <Button
                type="submit"
                disabled={isLoading || otp.some((d) => !d)}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 h-12 text-h5 font-semibold shadow-lg shadow-secondary/20 transition-all hover:shadow-xl hover:shadow-secondary/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Verifying...
                  </div>
                ) : (
                  "Verify & Continue"
                )}
              </Button>

              <button
                type="button"
                onClick={() => setStep("details")}
                className="w-full text-body text-muted-foreground hover:text-foreground font-medium transition-colors"
              >
                ← Change phone number
              </button>
            </form>
          </>
        )}

        {step === "success" && (
          <div className="p-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center animate-pulse">
                  <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                    <CheckCircleIcon
                      className="text-secondary"
                      size={56}
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
                <div className="absolute -top-2 -right-2">
                  <SparklesIcon
                    className="text-secondary animate-bounce"
                    size={24}
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-h2 font-bold text-foreground mb-3">
                Welcome Aboard! 🎉
              </h3>
              <p className="text-body text-muted-foreground leading-relaxed">
                Hi{" "}
                <span className="font-semibold text-foreground">
                  {formData.name}
                </span>
                !<br />
                Your account has been created successfully.
                <br />
                Get ready to start your learning journey!
              </p>
            </div>

            <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
              <p className="text-caption text-muted-foreground">
                Redirecting you to the dashboard...
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RegisterModal;
