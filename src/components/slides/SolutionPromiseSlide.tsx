import { Rocket, Zap } from 'lucide-react';

export function SolutionPromiseSlide() {
  return (
    <div className="text-center w-full h-full flex flex-col justify-start pt-16 space-y-8">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          CodeWRX Agentic AI
        </h1>
      </div>

      {/* Main Stat Card */}
      <div className="space-y-6">
        <div 
          className="rounded-2xl p-10 text-center bg-gradient-to-br from-chart-1/20 via-chart-4/15 to-chart-2/10 shadow-2xl border-2 border-chart-1/30 backdrop-blur-sm relative overflow-hidden"
          style={{
            boxShadow: '0 20px 60px rgba(93, 94, 207, 0.4), 0 0 40px rgba(111, 249, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
          }}
        >
          {/* Animated glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-chart-1/10 via-transparent to-chart-2/10 animate-pulse"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <div 
              className="text-6xl mb-3 font-black tracking-tight"
              style={{ 
                fontSize: '5.5rem', 
                lineHeight: '1', 
                letterSpacing: '-0.02em',
                color: '#8BF9FD',
                filter: 'drop-shadow(0 0 20px rgba(139, 249, 253, 0.5))'
              }}
            >
              &gt;8.5X
            </div>
            <h3 className="text-2xl mb-3 font-bold text-white drop-shadow-lg">
              Projected efficiency gains vs manual coding
            </h3>
            <p className="max-w-2xl mx-auto text-white/90 text-base leading-relaxed font-medium">
              CODEWRX Agentic AI dramatically reduces time, labor and cost in game conversion, development, and remastering.
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="flex gap-6">
          <div 
            className="flex-1 rounded-2xl p-8 text-center codewrx-card shadow-lg border border-border/50 hover:shadow-xl transition-shadow"
          >
            <div 
              className="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center codewrx-gradient shadow-md"
            >
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-xl mb-2 font-semibold text-foreground">
              Instant Deployment
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Games play at 60+ fps immediately in browsers without downloads
            </p>
          </div>

          <div 
            className="flex-1 rounded-2xl p-8 text-center codewrx-card shadow-lg border border-border/50 hover:shadow-xl transition-shadow"
          >
            <div 
              className="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center codewrx-gradient-purple shadow-md"
            >
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-xl mb-2 font-semibold text-foreground">
              AI-Powered Conversion
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              Unity to BabylonJS conversion powered by specialized AI agent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
