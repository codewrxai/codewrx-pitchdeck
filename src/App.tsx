import { useState } from 'react';
import { Button } from "./components/ui/button";
import { Separator } from "./components/ui/separator";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import cdwrxLogoSpin from "./assets/cdwrx-logo-spin.png";

// Direct imports from individual files
import { CoverSlide } from './components/slides/CoverSlide';
import { SolutionPromiseSlide } from './components/slides/SolutionPromiseSlide';
import { DemosSlide } from './components/slides/DemosSlide';
import { DevelopersSlide } from './components/slides/DevelopersSlide';
import { SolutionSlide } from './components/slides/SolutionSlide';
import { TeamSlide } from './components/slides/TeamSlide';
import { ContactSlide } from './components/slides/ContactSlide';

// Kept for reference - original slides 2 and 3
// import { SolutionSlide } from './components/slides/SolutionSlide';
// import { ProductPromiseSlide } from './components/slides/ProductPromiseSlide';

export default function CODEWRXInvestorPitch() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'cover',
      title: 'CODEWRX AI',
      subtitle: 'Revolutionizing Game Development with AI',
      component: CoverSlide,
      // You can add positioning values here:
      logoVerticalOffset: -20,   // Negative moves up, positive moves down
      headerVerticalOffset: 40  // Negative moves up, positive moves down
    },
    {
      id: 'solution-promise',
      title: 'CodeWRX Agentic AI',
      subtitle: 'Unity to BabylonJS Web Game Conversion',
      component: SolutionPromiseSlide
    },
    // Original slides 2 and 3 kept for reference:
    // {
    //   id: 'solution',
    //   title: 'Solution',
    //   subtitle: 'AI-Powered Game Development',
    //   component: SolutionSlide
    // },
    // {
    //   id: 'product-promise',
    //   title: 'Product Promise',
    //   subtitle: 'Develop, Port and Deploy Web Games with AI Speed',
    //   component: ProductPromiseSlide
    // },
    {
      id: 'demos',
      title: 'Demos',
      subtitle: 'See CODEWRX in Action',
      component: DemosSlide
    },
    {
      id: 'developers',
      title: 'Developer Resources',
      subtitle: 'Get Started Building',
      component: DevelopersSlide
    },
    {
      id: 'solution',
      title: 'Our Solution',
      subtitle: 'AI-Powered Game Conversion',
      component: SolutionSlide
    },
    {
      id: 'team-detailed',
      title: 'Team',
      subtitle: 'Experienced Leadership in AI & Gaming',
      component: TeamSlide
    },
    {
      id: 'contact',
      title: 'Contact',
      subtitle: 'Get in Touch',
      component: ContactSlide
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const getSlideBackground = (slideId: string) => {
    switch (slideId) {
      case 'cover':
        return 'relative'; // Cover slide handles its own background
      case 'solution-promise':
        return ''; // Using inline style for custom color
      case 'demos':
        return 'bg-gradient-to-br from-chart-1/7 via-chart-4/5 to-chart-2/6';
      case 'developers':
        return 'bg-gradient-to-br from-chart-4/6 via-chart-1/5 to-chart-2/6';
      case 'solution':
        return 'bg-gradient-to-br from-chart-1/6 via-chart-3/4 to-chart-4/5';
      case 'team-detailed':
        return 'bg-gradient-to-br from-chart-2/5 via-chart-5/4 to-chart-1/6';
      case 'contact':
        return 'bg-gradient-to-br from-chart-1/5 via-chart-3/4 to-chart-2/5';
      // Original backgrounds kept for reference:
      // case 'solution':
      //   return 'codewrx-bg-solution';
      // case 'product-promise':
      //   return 'bg-gradient-to-br from-chart-1/6 via-primary/4 to-chart-4/6';
      default:
        return 'bg-gradient-to-br from-secondary/8 via-primary/4 to-chart-1/5';
    }
  };

  const currentSlideData = slides[currentSlide];
  const CurrentSlideComponent = currentSlideData.component;
  
  // Pass positioning props to slides if available
  const getSlideProps = () => {
    if (currentSlideData.id === 'cover') {
      return {
        logoVerticalOffset: currentSlideData.logoVerticalOffset || 0,
        headerVerticalOffset: currentSlideData.headerVerticalOffset || 0
      };
    }
    return {};
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <ImageWithFallback
                  src={cdwrxLogoSpin}
                  alt="CODEWRX Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-xl font-bold tracking-tight">
                  <span className="codewrx-text-gradient">CODEWRX</span>
                </div>
                <span className="text-muted-foreground">•</span>
                <span className="text-lg font-medium text-foreground">Demo</span>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-background/50 backdrop-blur-sm rounded-lg border">
              <span className="text-sm font-medium text-muted-foreground">
                {currentSlide + 1} / {slides.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        {/* Slide Content - 3:2 Aspect Ratio Container */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div 
            className={`aspect-[3/2] ${currentSlideData.id === 'solution-promise' || currentSlideData.id === 'contact' ? 'p-12' : 'p-8'} rounded-2xl slide-container ${getSlideBackground(currentSlideData.id)} ${currentSlideData.id === 'solution-promise' || currentSlideData.id === 'contact' ? 'overflow-hidden' : ''}`}
            style={(currentSlideData.id === 'solution-promise' || currentSlideData.id === 'contact') ? { backgroundColor: '#2A2342' } : {}}
          >
            <CurrentSlideComponent {...getSlideProps()} />
          </div>
        </div>

        {/* Navigation Controls and Indicators */}
        <div className="max-w-6xl mx-auto px-6 pb-12 pt-0">
          <div className="navigation-controls flex items-center justify-between mb-1">
            <Button 
              variant="outline" 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 bg-background/50 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            
            <div className="flex items-center gap-3 px-4 py-2 bg-background/50 backdrop-blur-sm rounded-lg border">
              <span className="text-sm font-medium text-muted-foreground">
                {currentSlide + 1} / {slides.length}
              </span>
            </div>
            
            <Button 
              variant="outline" 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2 bg-background/50 backdrop-blur-sm"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Slide Indicators */}
          <div className="slide-indicators flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide 
                    ? 'bg-primary scale-125' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}