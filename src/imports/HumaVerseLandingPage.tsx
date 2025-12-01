import svgPaths from "./svg-ks8snuf7wi";

const imgImageWithFallback = "/assets/ba9f50340bb2c9f95e58a90d3ff66704aeabdca0.png";
const imgImageWithFallback1 = "/assets/2247c9ae3906a0bc33f06c137c57bbbc9d5a24ab.png";


interface HumaVerseLandingPageProps {
  onNavigate: (page: 'landing' | 'login' | 'register' | 'dashboard') => void;
}

export default function HumaVerseLandingPage({ onNavigate }: HumaVerseLandingPageProps) {
  return (
    <div className="min-h-screen w-full bg-white" data-name="HumaVerse Landing Page">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-[1920px] mx-auto px-16 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 rounded-lg w-8 h-8 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                <path d={svgPaths.p27d33f80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.67" />
              </svg>
            </div>
            <span className="font-['Arimo:Bold',sans-serif] font-bold text-xl">HumaVerse</span>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 text-sm rounded-lg hover:bg-gray-100 transition-colors"
            >
              Login
            </button>
            <button 
              onClick={() => onNavigate('register')}
              className="px-4 py-2 text-sm bg-[#030213] text-white rounded-lg hover:bg-[#030213]/90 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1920px] mx-auto px-16 py-16">
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-3 py-1.5 bg-gray-100 rounded-lg">
              <p className="text-xs text-[#030213]">Advanced Simulation Platform</p>
            </div>
            <h1 className="font-['Arimo:Bold',sans-serif] font-bold text-5xl leading-tight tracking-tight">
              Explore the Human Body Like Never Before
            </h1>
            <p className="text-xl text-[#717182] leading-relaxed">
              HumaVerse replicates full physiological systems in real-time, enabling groundbreaking research, 
              education, and medical discoveries through advanced digital simulation.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 text-sm bg-[#030213] text-white rounded-lg hover:bg-[#030213]/90 transition-colors">
                Start Exploring
              </button>
              <button className="px-6 py-3 text-sm bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                Watch Demo
              </button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p38159f00} stroke="#717182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  <path d={svgPaths.p1f40d5c0} stroke="#717182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  <path d={svgPaths.p29b9d448} stroke="#717182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  <path d={svgPaths.p1627bfb0} stroke="#717182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                </svg>
                <span className="text-sm text-[#717182]">10,000+ Researchers</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p39101600} stroke="#717182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                </svg>
                <span className="text-sm text-[#717182]">ISO Certified</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={imgImageWithFallback1} 
              alt="Human body simulation"
              className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50/30 py-16">
        <div className="max-w-[1920px] mx-auto px-16">
          <div className="text-center mb-16">
            <h2 className="font-['Arimo:Bold',sans-serif] font-bold text-4xl mb-4">
              Comprehensive Human Body Simulation
            </h2>
            <p className="text-xl text-[#717182] max-w-3xl mx-auto">
              From cellular interactions to organ systems, HumaVerse provides unparalleled accuracy in modeling human physiology.
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-8">
            {/* Card 1 - Cardiovascular */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path d={svgPaths.pa53d9c0} stroke="#155DFC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="font-['Arimo:Regular',sans-serif] text-base mb-3">Cardiovascular System</h3>
              <p className="text-[#717182] text-base leading-relaxed mb-6">
                Real-time blood flow simulation with precise hemodynamic modeling
              </p>
              <ul className="space-y-2 text-sm text-[#717182]">
                <li>• Heart rate variability</li>
                <li>• Blood pressure dynamics</li>
                <li>• Vascular resistance modeling</li>
              </ul>
            </div>

            {/* Card 2 - Nervous System */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path d="M11.9929 17.9893V4.99703" stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p992b100} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p11494460} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p20259a40} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p1567a340} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p1cba0200} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p3bec2100} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <path d={svgPaths.p398f5b98} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="font-['Arimo:Regular',sans-serif] text-base mb-3">Nervous System</h3>
              <p className="text-[#717182] text-base leading-relaxed mb-6">
                Neural network simulation with synaptic transmission modeling
              </p>
              <ul className="space-y-2 text-sm text-[#717182]">
                <li>• Neuronal firing patterns</li>
                <li>• Neurotransmitter dynamics</li>
                <li>• Brain wave simulation</li>
              </ul>
            </div>

            {/* Card 3 - Metabolic Pathways */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p1a893200} stroke="#00A63E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="font-['Arimo:Regular',sans-serif] text-base mb-3">Metabolic Pathways</h3>
              <p className="text-[#717182] text-base leading-relaxed mb-6">
                Biochemical reactions and cellular metabolism in real-time
              </p>
              <ul className="space-y-2 text-sm text-[#717182]">
                <li>• Enzyme kinetics</li>
                <li>• ATP synthesis</li>
                <li>• Metabolite tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Research Section */}
      <section className="max-w-[1920px] mx-auto px-16 py-16">
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src={imgImageWithFallback} 
              alt="Medical research"
              className="w-full h-[400px] object-cover rounded-lg shadow-xl"
            />
          </div>
          <div className="space-y-8">
            <h2 className="font-['Arimo:Bold',sans-serif] font-bold text-4xl">
              Transforming Medical Research & Education
            </h2>
            <p className="text-lg text-[#717182] leading-relaxed">
              HumaVerse enables researchers, educators, and healthcare professionals to explore human physiology 
              without ethical constraints or safety concerns.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p396b5800} stroke="#155DFC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                    <path d={svgPaths.p537f900} stroke="#155DFC" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Arimo:Bold',sans-serif] text-lg mb-2">Drug Testing & Development</h3>
                  <p className="text-base text-[#717182]">
                    Simulate drug interactions and effects before clinical trials, reducing time and costs.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p38159f00} stroke="#00A63E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                    <path d={svgPaths.pd3ca900} stroke="#00A63E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                    <path d={svgPaths.p29b9d448} stroke="#00A63E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                    <path d={svgPaths.p1627bfb0} stroke="#00A63E" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Arimo:Bold',sans-serif] text-lg mb-2">Medical Education</h3>
                  <p className="text-base text-[#717182]">
                    Interactive learning experiences for students and professionals with unlimited practice scenarios.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p3cc45200} stroke="#9810FA" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Arimo:Bold',sans-serif] text-lg mb-2">Disease Modeling</h3>
                  <p className="text-base text-[#717182]">
                    Study disease progression and treatment effects in controlled virtual environments.
                  </p>
                </div>
              </div>
            </div>

            <button className="px-6 py-3 bg-[#030213] text-white text-sm rounded-lg hover:bg-[#030213]/90 transition-colors">
              Start Your Research Today
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#030213] py-24">
        <div className="max-w-[1920px] mx-auto px-16 text-center">
          <h2 className="font-['Arimo:Bold',sans-serif] font-bold text-4xl text-white mb-6 max-w-3xl mx-auto">
            Ready to Explore the Future of Human Biology?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of researchers and educators already using HumaVerse to advance human understanding.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-6 py-3 bg-gray-100 text-[#030213] text-sm rounded-lg hover:bg-white transition-colors">
              Get Started Free
            </button>
            <button className="px-6 py-3 bg-transparent text-white text-sm border border-white rounded-lg hover:bg-white/10 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50/30 border-t border-gray-200">
        <div className="max-w-[1920px] mx-auto px-16 py-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-[#030213] rounded w-6 h-6 flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p307ede00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                </svg>
              </div>
              <span className="font-['Arimo:Bold',sans-serif] font-bold text-base">HumaVerse</span>
            </div>
            <p className="text-sm text-[#717182]">© 2024 HumaVerse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}