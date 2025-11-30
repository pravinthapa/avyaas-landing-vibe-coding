import { useState } from "react";
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  setOpen: (v: boolean) => void;

  onSwitchToRegister: () => void;
}

const LoginModal = ({
  isOpen,
  setOpen,
  onClose,
  onSwitchToRegister,
}: LoginModalProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Login:", { email, password });
      setIsLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {" "}
      <Button
        onClick={() => setOpen(true)}
        // variant="ghost
        size="lg"
        className="text-[16px] bg-[#2f3152] text-white cursor-pointer  hover:text-white"
      >
        Login
      </Button>
      <DialogContent className="sm:max-w-[480px] z-50 p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-secondary/10 via-secondary/5 to-transparent p-8 pb-6">
          <DialogHeader>
           
            <DialogTitle className="text-h2 font-bold text-center text-foreground">
              Welcome Back
            </DialogTitle>
            <p className="text-body text-muted-foreground text-center mt-2">
              Sign in to continue your learning journey
            </p>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-6">
          <div className="space-y-4">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 text-body border-1 transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-body font-medium text-foreground mb-2 block">
                Password
              </label>
              <div className="relative">
                <LockIcon
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-12 text-body border-1 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOffIcon size={20} />
                  ) : (
                    <EyeIcon size={20} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-body">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-2 border-border checked:bg-secondary checked:border-secondary cursor-pointer"
              />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                Remember me
              </span>
            </label>
            <button
              type="button"
              className="text-secondary hover:text-secondary/80 font-medium transition-colors"
            >
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-secondary text-white cursor-pointer hover:bg-[#08bf82] h-12  font-semibold shadow-lg shadow-secondary/20 transition-all hover:shadow-xl hover:shadow-secondary/30"
          >
            {isLoading ? (
              <div className="flex items-center  gap-2">
                <div className="w-5 h-5 border-2 border-white/30 cursor-pointer border-t-white rounded-full animate-spin" />
                Logging in...
              </div>
            ) : (
              "Login"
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
              Don't have an account?{" "}
            </span>
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="text-secondary hover:text-secondary/80 cursor-pointer font-semibold transition-colors"
            >
              Sign up for free
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;
