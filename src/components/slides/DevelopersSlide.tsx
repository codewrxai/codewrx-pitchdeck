import { ExternalLink } from 'lucide-react';

export function DevelopersSlide() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-6xl font-black tracking-tight mb-3 codewrx-text-gradient drop-shadow-lg">
          Developer Resources
        </h1>
        <p className="text-lg max-w-3xl mx-auto text-muted-foreground leading-relaxed font-medium mb-4">
          Access CodeWRX GitHub repositories and documentation to begin building
        </p>
      </div>
      
      {/* Resources Grid */}
      <div className="space-y-6">
        {/* Top Row - GitHub Resources */}
        <div className="flex gap-6">
          {/* Original Tanks Game */}
          <a
            href="https://github.com/tomerlieber/Unity-Game-The-Survivor-Tank"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl p-6 codewrx-card shadow-lg border border-chart-1/20 hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center codewrx-gradient-dark shadow-md">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-foreground mb-1 flex items-center gap-2">
                  <img 
                    src="https://codewrx-images.s3.us-west-1.amazonaws.com/link_11895729.png"
                    alt="link"
                    className="w-8 h-8"
                  />
                  Original Tanks Game
                </h3>
                <p className="text-sm text-muted-foreground">Unity project source code</p>
              </div>
            </div>
          </a>

          {/* Converted Tanks Game */}
          <a
            href="https://github.com/codewrxai/TankGame/tree/nishan"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl p-6 codewrx-card shadow-lg border border-chart-1/20 hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center codewrx-gradient shadow-md">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-foreground mb-1 flex items-center gap-2">
                  <img 
                    src="https://codewrx-images.s3.us-west-1.amazonaws.com/link_11895729.png"
                    alt="link"
                    className="w-8 h-8"
                  />
                  Converted Tanks Game
                </h3>
                <p className="text-sm text-muted-foreground">BabylonJS converted version</p>
              </div>
            </div>
          </a>
        </div>

        {/* Middle Row - Documentation */}
        <a
          href="https://docs.google.com/document/d/14sedU6k1TsduYg-EsvFQD4qrgH23mOkIU16Y6LaYR40/edit?tab=t.0"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl p-6 codewrx-card shadow-lg border border-chart-2/20 hover:shadow-xl transition-all duration-300 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex-shrink-0 rounded-lg flex items-center justify-center codewrx-gradient-electric shadow-md">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-foreground mb-1 flex items-center gap-2">
                <img 
                  src="https://codewrx-images.s3.us-west-1.amazonaws.com/link_11895729.png"
                  alt="link"
                  className="w-8 h-8"
                />
                Developer Documentation
              </h3>
              <p className="text-sm text-muted-foreground">Tutorial and documentation</p>
            </div>
          </div>
        </a>

        {/* Bottom Row - Babylon Toolkit */}
        <div className="rounded-xl p-6 bg-gradient-to-br from-chart-3/8 via-chart-1/6 to-chart-3/8 border border-chart-3/20 shadow-lg">
          <div className="flex gap-6 items-start">
            {/* Left: Text Content */}
            <div className="flex-1">
              <h3 className="text-base font-bold text-foreground mb-2">
                Context Awareness from Babylon Toolkit
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Intelligent tooling and mechanics built for Unity to develop and convert games in BabylonJS web native language
              </p>
              
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.babylontoolkit.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-chart-1 hover:text-chart-4 transition-colors flex items-center gap-1.5"
                >
                  <img 
                    src="https://codewrx-images.s3.us-west-1.amazonaws.com/link_11895729.png"
                    alt="link"
                    className="w-8 h-8"
                  />
                  babylontoolkit.com
                </a>
                <a
                  href="https://www.babylonjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-chart-1 hover:text-chart-4 transition-colors flex items-center gap-1.5"
                >
                  <img 
                    src="https://codewrx-images.s3.us-west-1.amazonaws.com/link_11895729.png"
                    alt="link"
                    className="w-8 h-8"
                  />
                  babylonjs.com
                </a>
              </div>
            </div>

            {/* Right: Preview Image */}
            <div className="flex-shrink-0 rounded-lg overflow-hidden border border-border/30 shadow-md" style={{ width: '320px' }}>
              <img 
                src="https://codewrx-images.s3.us-west-1.amazonaws.com/BKITCapture480.jpg"
                alt="Babylon Toolkit Preview"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

