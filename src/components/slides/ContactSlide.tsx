import { Mail, Globe, Rocket } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ContactSlide() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-12 py-8">
      {/* Main heading */}
      <div className="mb-12" style={{ transform: 'translateY(-50px)' }}>
        <h1 className="font-black tracking-tight text-center text-white drop-shadow-2xl" style={{ fontSize: '2rem', lineHeight: '1.1' }}>
          Transform your game development workflow with CodeWRX AI
        </h1>
      </div>
      
      {/* Call-to-action card with enhanced styling */}
      <div 
        className="rounded-2xl p-12 max-w-4xl w-full bg-gradient-to-br from-chart-1/20 via-chart-4/15 to-chart-2/10 shadow-2xl border-2 border-chart-1/30 backdrop-blur-sm relative overflow-hidden"
        style={{
          boxShadow: '0 20px 60px rgba(93, 94, 207, 0.5), 0 0 40px rgba(111, 249, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}
      >
        {/* Animated glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-chart-1/10 via-transparent to-chart-2/10 animate-pulse"></div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <ImageWithFallback
              src="https://codewrx-images.s3.us-west-1.amazonaws.com/Artboard+1%400.5x-logo-text.png"
              alt="CODEWRX Logo"
              className="h-16 w-auto object-contain drop-shadow-lg"
            />
          </div>
          
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full flex items-center justify-center codewrx-gradient shadow-lg">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-4xl font-black text-white text-center">
              Schedule a Demo
            </h3>
          </div>
          
          <div className="space-y-6">
            <a 
              href="mailto:codewrxai@gmail.com"
              className="flex items-center justify-start gap-6 transition-all hover:scale-[1.03] text-white hover:text-chart-2 group px-6 py-4 rounded-xl hover:bg-white/5"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center codewrx-gradient-purple shadow-xl group-hover:shadow-2xl transition-all flex-shrink-0 group-hover:scale-110"
              >
                <Mail className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold">codewrxai@gmail.com</span>
            </a>
            
            <a 
              href="https://www.codewrxai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-start gap-6 transition-all hover:scale-[1.03] text-white hover:text-chart-2 group px-6 py-4 rounded-xl hover:bg-white/5"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center codewrx-gradient shadow-xl group-hover:shadow-2xl transition-all flex-shrink-0 group-hover:scale-110"
              >
                <Globe className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold">www.codewrxai.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}