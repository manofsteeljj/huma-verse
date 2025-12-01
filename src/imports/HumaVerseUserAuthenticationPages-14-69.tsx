import svgPaths from "./svg-0ih1321t91";

function Icon() {
  return (
    <div className="absolute left-[9.99px] size-[15.985px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p21930440} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
          <path d="M12.6546 7.99239H3.33016" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute h-[31.987px] left-[154.43px] rounded-[8px] top-0 w-[139.117px]" data-name="Button">
      <Icon />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[39.95px] text-[14px] text-neutral-950 text-nowrap top-[4px] whitespace-pre">Back to Home</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_13_183)" id="Icon">
          <path d={svgPaths.p363df2c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_13_183">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#155dfc] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[32px]">
        <Icon1 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[32.004px] relative shrink-0 w-[128.427px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[32.004px] items-start relative w-[128.427px]">
        <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-center text-neutral-950 text-nowrap whitespace-pre">HumaVerse</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex gap-[7.984px] h-[39.988px] items-center justify-center left-0 top-[47.97px] w-[447.985px]" data-name="Container">
      <Container />
      <Text />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex h-[32.004px] items-start relative shrink-0 w-full" data-name="Heading 1">
      <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[32px] min-h-px min-w-px relative shrink-0 text-[24px] text-center text-neutral-950">Welcome back</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex h-[24.003px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#717182] text-[16px] text-center">Sign in to your account to continue exploring</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[63.991px] items-start left-0 top-[103.94px] w-[447.985px]" data-name="Container">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[167.934px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Container1 />
      <Container2 />
    </div>
  );
}

function CardTitle() {
  return (
    <div className="absolute h-[16.002px] left-[23.99px] top-[23.99px] w-[397.821px]" data-name="CardTitle">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[16px] text-neutral-950 text-nowrap top-[-2.29px] whitespace-pre">Sign in</p>
    </div>
  );
}

function CardDescription() {
  return (
    <div className="absolute h-[48.006px] left-[23.99px] top-[45.98px] w-[397.821px]" data-name="CardDescription">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#717182] text-[16px] top-[-3px] w-[343px]">Enter your credentials to access your HumaVerse account</p>
    </div>
  );
}

function CardHeader() {
  return (
    <div className="h-[93.99px] relative shrink-0 w-[445.792px]" data-name="CardHeader">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[93.99px] relative w-[445.792px]">
        <CardTitle />
        <CardDescription />
      </div>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex gap-[8px] h-[13.997px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Email</p>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f3f3f5] h-[35.996px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex h-[35.996px] items-center px-[12px] py-[4px] relative w-full">
          <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px] text-nowrap whitespace-pre">Enter your email</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[57.977px] items-start left-0 top-0 w-[397.821px]" data-name="Container">
      <PrimitiveLabel />
      <Input />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[13.997px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[14px] text-neutral-950 text-nowrap whitespace-pre">Password</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="absolute bg-[#f3f3f5] h-[35.996px] left-0 rounded-[8px] top-0 w-[397.821px]" data-name="Input">
      <div className="box-border content-stretch flex h-[35.996px] items-center overflow-clip px-[12px] py-[4px] relative rounded-[inherit] w-[397.821px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#717182] text-[14px] text-nowrap whitespace-pre">Enter your password</p>
      </div>
      <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[15.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_14_76)" id="Icon">
          <path d={svgPaths.p396b5800} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
          <path d={svgPaths.p537f900} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33207" />
        </g>
        <defs>
          <clipPath id="clip0_14_76">
            <rect fill="white" height="15.9848" width="15.9848" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex h-[35.996px] items-center justify-center left-[361.86px] rounded-[8px] top-0 w-[35.961px]" data-name="Button">
      <Icon2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[35.996px] relative shrink-0 w-full" data-name="Container">
      <Input1 />
      <Button1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.984px] h-[57.977px] items-start left-0 top-[73.96px] w-[397.821px]" data-name="Container">
      <PrimitiveLabel1 />
      <Container5 />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute box-border content-stretch flex gap-[8px] h-[35.961px] items-center justify-center left-0 px-0 py-[8px] rounded-[8px] top-[147.92px] w-[112.356px]" data-name="Button">
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#030213] text-[14px] text-nowrap whitespace-pre">Forgot password?</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[#030213] h-[35.996px] left-0 rounded-[8px] top-[199.87px] w-[397.821px]" data-name="Button">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[177.13px] text-[14px] text-nowrap text-white top-[6px] whitespace-pre">Sign in</p>
    </div>
  );
}

function LoginPage() {
  return (
    <div className="absolute h-[235.866px] left-[23.99px] top-0 w-[397.821px]" data-name="LoginPage">
      <Container4 />
      <Container6 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function PrimitiveDiv() {
  return <div className="absolute bg-[rgba(0,0,0,0.1)] h-[0.994px] left-[23.99px] top-[259.85px] w-[397.821px]" data-name="Primitive.div" />;
}

function LoginPage1() {
  return (
    <div className="absolute left-[113.54px] size-[15.985px] top-[10.01px]" data-name="LoginPage">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_14_80)" id="LoginPage">
          <path d={svgPaths.p32e40300} fill="var(--fill-0, #0A0A0A)" id="Vector" />
          <path d={svgPaths.p6710700} fill="var(--fill-0, #0A0A0A)" id="Vector_2" />
          <path d={svgPaths.p1116a80} fill="var(--fill-0, #0A0A0A)" id="Vector_3" />
          <path d={svgPaths.p3e4aac00} fill="var(--fill-0, #0A0A0A)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_14_80">
            <rect fill="white" height="15.9848" width="15.9848" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-white h-[35.996px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <LoginPage1 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[145.49px] text-[14px] text-neutral-950 text-nowrap top-[6px] whitespace-pre">Continue with Google</p>
    </div>
  );
}

function LoginPage2() {
  return (
    <div className="absolute left-[113.85px] size-[15.985px] top-[10.01px]" data-name="LoginPage">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_14_73)" id="LoginPage">
          <path d={svgPaths.p13785a00} fill="var(--fill-0, #0A0A0A)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_14_73">
            <rect fill="white" height="15.9848" width="15.9848" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-white h-[35.996px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <LoginPage2 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[145.8px] text-[14px] text-neutral-950 text-nowrap top-[6px] whitespace-pre">Continue with GitHub</p>
    </div>
  );
}

function LoginPage3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.985px] h-[87.976px] items-start left-[23.99px] top-[284.83px] w-[397.821px]" data-name="LoginPage">
      <Button4 />
      <Button5 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute h-[35.961px] left-[248.95px] rounded-[8px] top-0 w-[48.314px]" data-name="Button">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#030213] text-[14px] text-nowrap top-[5.98px] whitespace-pre">Sign up</p>
    </div>
  );
}

function LoginPage4() {
  return (
    <div className="absolute h-[35.961px] left-[23.99px] top-[396.79px] w-[397.821px]" data-name="LoginPage">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[175.05px] text-[#717182] text-[14px] text-center top-[5.98px] translate-x-[-50%] w-[149px]">{`Don't have an account?`}</p>
      <Button6 />
    </div>
  );
}

function CardContent() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[445.792px]" data-name="CardContent">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[445.792px]">
        <LoginPage />
        <PrimitiveDiv />
        <LoginPage3 />
        <LoginPage4 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white h-[576.909px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[1.096px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[23.986px] h-[576.909px] items-start p-[1.096px] relative w-full">
          <CardHeader />
          <CardContent />
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[15.985px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[224.12px] text-[#717182] text-[12px] text-center text-nowrap top-[-2.1px] translate-x-[-50%] whitespace-pre">Your data is protected with enterprise-grade security</p>
    </div>
  );
}

export default function HumaVerseUserAuthenticationPages() {
  return (
    <div className="bg-white relative size-full" data-name="HumaVerse User Authentication Pages">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[23.986px] items-start pb-0 pt-[280.907px] px-[995.854px] relative size-full">
          <Container3 />
          <Card />
          <Paragraph1 />
        </div>
      </div>
    </div>
  );
}