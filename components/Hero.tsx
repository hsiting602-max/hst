import React from 'react';
import { Plane, MountainSnow, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image - Representative of Meili Snow Mountains */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2670&auto=format&fit=crop" 
          alt="Meili Snow Mountains" 
          className="w-full h-full object-cover"
        />
        {/* Warm Overlay to harmonize with yellow theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-amber-900/20 to-yellow-50/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-50 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
        <div className="flex justify-center gap-4 mb-6 opacity-80">
          <Plane className="w-8 h-8 text-white animate-pulse" />
          <MountainSnow className="w-8 h-8 text-white" />
          <MapPin className="w-8 h-8 text-white" />
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
          出发，遇见未知
        </h1>
        
        <div className="h-1 w-24 bg-amber-400 mx-auto mb-6 rounded-full shadow-lg"></div>

        <p className="text-xl md:text-2xl text-yellow-50 font-light tracking-widest drop-shadow-md bg-black/20 backdrop-blur-sm inline-block px-6 py-2 rounded-full border border-white/20">
          你的全能旅行助手
        </p>
      </div>
    </div>
  );
};

export default Hero;