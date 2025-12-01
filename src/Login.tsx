import { useState } from "react";
import svgPaths from "./imports/svg-9czocxzrvc";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./components/ui/alert-dialog";

interface LoginProps {
  onNavigate: (page: 'landing' | 'register' | 'dashboard') => void;
  onLogin: (email: string, password: string) => void;
}

export default function Login({ onNavigate, onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorDialogOpen, setErrorDialogOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address");
      setErrorDialogOpen(true);
      setIsLoading(false);
      return;
    }

    // Validate password length
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long");
      setErrorDialogOpen(true);
      setIsLoading(false);
      return;
    }

    // Simulate API call with validation
    setTimeout(() => {
      // Simulate authentication failure for demo purposes
      // In a real app, this would check against actual credentials
      const isValidCredentials = email === "demo@humaverse.com" && password === "demo123";
      
      if (!isValidCredentials) {
        setErrorMessage("Invalid email or password. Please try again.");
        setErrorDialogOpen(true);
        setIsLoading(false);
      } else {
        onLogin(email, password);
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}`);
    // Social login functionality would go here
  };

  return (
    <div className="bg-white relative size-full" data-name="HumaVerse User Authentication Pages">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[23.986px] items-start pb-0 pt-[280.907px] px-[995.854px] relative size-full">
          {/* Header Container */}
          <div className="h-[167.934px] relative shrink-0 w-full" data-name="Container">
            {/* Back to Home Button */}
            <button
              onClick={() => onNavigate('landing')}
              className="absolute h-[31.987px] left-[154.43px] rounded-[8px] top-0 w-[139.117px] hover:bg-gray-100 transition-colors"
              data-name="Button"
            >
              <div className="absolute left-[9.99px] size-[15.985px] top-[8px]" data-name="Icon">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <g id="Icon">
                    <path d={svgPaths.p21930440} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
                    <path d="M12.6546 7.99239H3.33016" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
                  </g>
                </svg>
              </div>
              <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[39.95px] text-[14px] text-neutral-950 text-nowrap top-[4px] whitespace-pre">Back to Home</p>
            </button>

            {/* Logo Container */}
            <div className="absolute content-stretch flex gap-[7.984px] h-[39.988px] items-center justify-center left-0 top-[47.97px] w-[447.985px]" data-name="Container">
              <div className="bg-[#155dfc] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[32px]">
                  <div className="relative shrink-0 size-[20px]" data-name="Icon">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <g clipPath="url(#clip0_11_85)" id="Icon">
                        <path d={svgPaths.p363df2c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      </g>
                      <defs>
                        <clipPath id="clip0_11_85">
                          <rect fill="white" height="20" width="20" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="h-[32.004px] relative shrink-0 w-[128.427px]" data-name="Text">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[32.004px] items-start relative w-[128.427px]">
                  <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-center text-neutral-950 text-nowrap whitespace-pre">HumaVerse</p>
                </div>
              </div>
            </div>

            {/* Welcome Text */}
            <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[63.991px] items-start left-0 top-[103.94px] w-[447.985px]" data-name="Container">
              <div className="content-stretch flex h-[32.004px] items-start relative shrink-0 w-full" data-name="Heading 1">
                <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[32px] min-h-px min-w-px relative shrink-0 text-[24px] text-center text-neutral-950">Welcome back</p>
              </div>
              <div className="content-stretch flex h-[24.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
                <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#717182] text-[16px] text-center">Sign in to your account to continue exploring</p>
              </div>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white h-[576.909px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
            <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col gap-[23.986px] h-[576.909px] items-start p-[1.096px] relative w-full">
                {/* Card Header */}
                <div className="h-[93.99px] relative shrink-0 w-[445.792px]" data-name="CardHeader">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[93.99px] relative w-[445.792px]">
                    <div className="absolute h-[16.002px] left-[23.99px] top-[23.99px] w-[397.821px]" data-name="CardTitle">
                      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[16px] text-neutral-950 text-nowrap top-[-2.29px] whitespace-pre">Sign in</p>
                    </div>
                    <div className="absolute h-[48.006px] left-[23.99px] top-[45.98px] w-[397.821px]" data-name="CardDescription">
                      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#717182] text-[16px] top-[-3px] w-[343px]">Enter your credentials to access your HumaVerse account</p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[445.792px]" data-name="CardContent">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[445.792px]">
                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="absolute h-[235.866px] left-[23.99px] top-0 w-[397.821px]" data-name="LoginPage">
                      {/* Email Field */}
                      <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[57.977px] items-start left-0 top-0 w-[397.821px]" data-name="Container">
                        <div className="content-stretch flex gap-[8px] h-[13.997px] items-center relative shrink-0 w-full" data-name="Primitive.label">
                          <label htmlFor="email" className="font-['Arimo:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Email</label>
                        </div>
                        <div className="bg-[#f3f3f5] h-[35.996px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
                          <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="box-border flex h-[35.996px] items-center px-[12px] py-[4px] w-full bg-transparent font-['Arimo:Regular',sans-serif] font-normal text-[14px] text-neutral-950 placeholder:text-[#717182] outline-none rounded-[8px]"
                          />
                          <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        </div>
                      </div>

                      {/* Password Field */}
                      <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[57.977px] items-start left-0 top-[73.96px] w-[397.821px]" data-name="Container">
                        <div className="content-stretch flex gap-[8px] h-[13.997px] items-center relative shrink-0 w-full" data-name="Primitive.label">
                          <label htmlFor="password" className="font-['Arimo:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Password</label>
                        </div>
                        <div className="h-[35.996px] relative shrink-0 w-full" data-name="Container">
                          <div className="absolute bg-[#f3f3f5] h-[35.996px] left-0 rounded-[8px] top-0 w-[397.821px]" data-name="Input">
                            <input
                              id="password"
                              type={showPassword ? "text" : "password"}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Enter your password"
                              required
                              className="box-border flex h-[35.996px] items-center px-[12px] py-[4px] w-full bg-transparent font-['Arimo:Regular',sans-serif] font-normal text-[14px] text-neutral-950 placeholder:text-[#717182] outline-none rounded-[8px]"
                            />
                            <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute content-stretch flex h-[35.996px] items-center justify-center left-[361.86px] rounded-[8px] top-0 w-[35.961px] hover:bg-gray-100 transition-colors"
                            data-name="Button"
                          >
                            <div className="relative shrink-0 size-[15.985px]" data-name="Icon">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                <g clipPath="url(#clip0_11_81)" id="Icon">
                                  <path d={svgPaths.p396b5800} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
                                  <path d={svgPaths.p537f900} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
                                </g>
                                <defs>
                                  <clipPath id="clip0_11_81">
                                    <rect fill="white" height="15.9848" width="15.9848" />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Forgot Password Button */}
                      <button
                        type="button"
                        className="absolute box-border content-stretch flex gap-[8px] h-[35.961px] items-center justify-center left-0 px-0 py-[8px] rounded-[8px] top-[147.92px] w-[112.356px] hover:bg-gray-100 transition-colors"
                        data-name="Button"
                      >
                        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#030213] text-[14px] text-nowrap whitespace-pre">Forgot password?</p>
                      </button>

                      {/* Sign In Button */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="absolute bg-[#030213] h-[35.996px] left-0 rounded-[8px] top-[199.87px] w-[397.821px] hover:bg-[#1a1a2e] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        data-name="Button"
                      >
                        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[177.13px] text-[14px] text-nowrap text-white top-[6px] whitespace-pre">
                          {isLoading ? "Signing in..." : "Sign in"}
                        </p>
                      </button>
                    </form>

                    {/* Divider */}
                    <div className="absolute bg-[rgba(0,0,0,0.1)] h-[0.994px] left-[23.99px] top-[259.85px] w-[397.821px]" data-name="Primitive.div" />

                    {/* Social Login Buttons */}
                    <div className="absolute content-stretch flex flex-col gap-[15.985px] h-[87.976px] items-start left-[23.99px] top-[284.83px] w-[397.821px]" data-name="LoginPage">
                      {/* Google Button */}
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('Google')}
                        className="bg-white h-[35.996px] relative rounded-[8px] shrink-0 w-full hover:bg-gray-50 transition-colors"
                        data-name="Button"
                      >
                        <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <div className="absolute left-[113.54px] size-[15.985px] top-[10.01px]" data-name="LoginPage">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g clipPath="url(#clip0_11_88)" id="LoginPage">
                              <path d={svgPaths.p32e40300} fill="var(--fill-0, #0A0A0A)" id="Vector" />
                              <path d={svgPaths.p6710700} fill="var(--fill-0, #0A0A0A)" id="Vector_2" />
                              <path d={svgPaths.p1116a80} fill="var(--fill-0, #0A0A0A)" id="Vector_3" />
                              <path d={svgPaths.p3e4aac00} fill="var(--fill-0, #0A0A0A)" id="Vector_4" />
                            </g>
                            <defs>
                              <clipPath id="clip0_11_88">
                                <rect fill="white" height="15.9848" width="15.9848" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[145.49px] text-[14px] text-neutral-950 text-nowrap top-[6px] whitespace-pre">Continue with Google</p>
                      </button>

                      {/* GitHub Button */}
                      <button
                        type="button"
                        onClick={() => handleSocialLogin('GitHub')}
                        className="bg-white h-[35.996px] relative rounded-[8px] shrink-0 w-full hover:bg-gray-50 transition-colors"
                        data-name="Button"
                      >
                        <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
                        <div className="absolute left-[113.85px] size-[15.985px] top-[10.01px]" data-name="LoginPage">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g clipPath="url(#clip0_11_78)" id="LoginPage">
                              <path d={svgPaths.p13785a00} fill="var(--fill-0, #0A0A0A)" id="Vector" />
                            </g>
                            <defs>
                              <clipPath id="clip0_11_78">
                                <rect fill="white" height="15.9848" width="15.9848" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[145.8px] text-[14px] text-neutral-950 text-nowrap top-[6px] whitespace-pre">Continue with GitHub</p>
                      </button>
                    </div>

                    {/* Sign Up Link */}
                    <div className="absolute h-[35.961px] left-[23.99px] top-[396.79px] w-[397.821px]" data-name="LoginPage">
                      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[175.05px] text-[#717182] text-[14px] text-center top-[5.98px] translate-x-[-50%] w-[149px]">{`Don't have an account?`}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('register')}
                        className="absolute h-[35.961px] left-[248.95px] rounded-[8px] top-0 w-[48.314px] hover:bg-gray-100 transition-colors"
                        data-name="Button"
                      >
                        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#030213] text-[14px] text-nowrap top-[5.98px] whitespace-pre">Sign up</p>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="h-[15.985px] relative shrink-0 w-full" data-name="Paragraph">
            <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[224.12px] text-[#717182] text-[12px] text-center text-nowrap top-[-2.1px] translate-x-[-50%] whitespace-pre">Your data is protected with enterprise-grade security</p>
          </div>
        </div>
      </div>

      {/* Error Dialog */}
      <AlertDialog open={errorDialogOpen} onOpenChange={setErrorDialogOpen}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <svg className="size-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Login Error
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              {errorMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
              onClick={() => setErrorDialogOpen(false)}
              className="bg-[#030213] hover:bg-[#1a1a2e] text-white"
            >
              Try Again
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
