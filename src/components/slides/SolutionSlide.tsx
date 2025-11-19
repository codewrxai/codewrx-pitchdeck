import { Bot, Code, Gauge, RefreshCw } from 'lucide-react';

export function SolutionSlide() {
  const features = [
    {
      icon: Bot,
      title: 'Specialized AI Agent',
      description: 'Purpose-built agent handles art asset and code conversion',
      iconBg: 'codewrx-gradient-purple',
      borderColor: 'border-chart-3/20'
    },
    {
      icon: Code,
      title: 'BabylonJS Native',
      description: 'Converts directly to optimized web-native code',
      iconBg: 'codewrx-gradient',
      borderColor: 'border-chart-1/20'
    },
    {
      icon: Gauge,
      title: 'Performance Optimized',
      description: '60+ fps gameplay with automatic optimization',
      iconBg: 'codewrx-gradient-electric',
      borderColor: 'border-chart-2/20'
    },
    {
      icon: RefreshCw,
      title: 'Continuous Learning',
      description: 'AI agent improves with each conversion',
      iconBg: 'codewrx-gradient-dark',
      borderColor: 'border-chart-4/20'
    }
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      {/* Main Background Container */}
      <div className="w-full max-w-6xl rounded-2xl p-10 bg-gradient-to-br from-chart-3/8 via-chart-1/6 to-chart-3/8 border border-chart-3/20 shadow-xl">
        {/* Header - Featured */}
        <div className="text-center mb-10">
          <h1 className="text-6xl font-black tracking-tight mb-4 codewrx-text-gradient drop-shadow-lg">
            Our Solution
          </h1>
          <p className="text-2xl max-w-3xl mx-auto leading-relaxed font-semibold text-foreground/90">
            AI-powered automation that transforms game porting and building
          </p>
        </div>
        
        {/* Features Grid - 2x2 Equal Cards */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* First row */}
          <div className="flex gap-6">
            {features.slice(0, 2).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className={`flex-1 rounded-xl p-8 codewrx-card shadow-lg border ${feature.borderColor} hover:shadow-xl transition-all duration-300`}
                >
                  <div 
                    className={`w-16 h-16 mb-4 rounded-lg flex items-center justify-center ${feature.iconBg} shadow-md`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
          
          {/* Second row */}
          <div className="flex gap-6">
            {features.slice(2).map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index} 
                  className={`flex-1 rounded-xl p-8 codewrx-card shadow-lg border ${feature.borderColor} hover:shadow-xl transition-all duration-300`}
                >
                  <div 
                    className={`w-16 h-16 mb-4 rounded-lg flex items-center justify-center ${feature.iconBg} shadow-md`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
