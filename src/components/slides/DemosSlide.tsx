import { Play } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';

export function DemosSlide() {
  const [videoError, setVideoError] = useState(false);
  
  const handleDemoClick = () => {
    window.open('https://dc1r5vh54v66w.cloudfront.net/', '_blank');
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-6xl font-black tracking-tight mb-4 codewrx-text-gradient drop-shadow-lg">
          Conversion Demo
        </h1>
        <p className="text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed font-medium">
          See CodeWRX AI conversion in action - ~5x efficiency gains vs manual coding
        </p>
      </div>
      
      {/* Demo Grid */}
      <div className="flex gap-6 flex-1">
        {/* Demo 1: Converted Game */}
        <div 
          className="flex-1 rounded-xl p-6 codewrx-card shadow-lg border border-chart-1/20 group cursor-pointer transition-all hover:shadow-xl hover:scale-[1.02] duration-300"
          onClick={handleDemoClick}
        >
          <div className="relative mb-4 rounded-lg overflow-hidden shadow-md">
            <ImageWithFallback 
              src="https://codewrx-images.s3.us-west-1.amazonaws.com/TanksCapture.JPG"
              alt="Tanks Game Demo - Unity Converted to BabylonJS Web Game" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/50 flex items-center justify-center group-hover:from-black/40 group-hover:via-black/30 group-hover:to-black/40 transition-all duration-300">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center codewrx-gradient shadow-2xl group-hover:scale-110 transition-transform duration-300"
              >
                <Play className="w-10 h-10 text-white fill-white ml-1" />
              </div>
            </div>
            {/* Click to play hint */}
            <div className="absolute top-3 right-3 bg-chart-1/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
              Click to Play
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-foreground">Converted Game on Web</h3>
          <p className="text-muted-foreground leading-relaxed">
            Unity game converted to BabylonJS to play in PC web browser at 60+ fps
          </p>
        </div>

        {/* Demo 2: Original Unity Game */}
        <div 
          className="flex-1 rounded-xl p-6 codewrx-card shadow-lg border border-chart-4/20"
        >
          <div className="mb-4 rounded-lg overflow-hidden shadow-md">
            {!videoError ? (
              <video 
                className="w-full h-auto rounded-lg"
                controls
                poster="https://codewrx-images.s3.us-west-1.amazonaws.com/TanksUnityCapture.JPG"
                onError={() => setVideoError(true)}
              >
                <source src="https://codewrx-images.s3.us-west-1.amazonaws.com/TankUnity-Game-2025-11-10+21-07-37.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="relative aspect-video bg-gradient-to-br from-chart-4/10 to-chart-1/5 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-12 h-12 text-chart-4 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Video unavailable</p>
                </div>
              </div>
            )}
          </div>
          <h3 className="text-2xl font-bold mb-2 text-foreground">Original Unity Game</h3>
          <p className="text-muted-foreground leading-relaxed">
            Gameplay video of the original Tanks game running in Unity
          </p>
        </div>
      </div>
    </div>
  );
}