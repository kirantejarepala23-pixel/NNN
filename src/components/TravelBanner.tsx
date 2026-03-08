import { Luggage, Users, Camera, MapPin } from "lucide-react";

interface TravelBannerProps {
  category: string;
}

const categoryColors: Record<string, { bg: string; accent: string }> = {
  Beach: { bg: "from-cyan-400/20 via-sky-300/15 to-blue-400/10", accent: "text-cyan-600" },
  Hill: { bg: "from-emerald-400/20 via-green-300/15 to-lime-400/10", accent: "text-emerald-600" },
  Heritage: { bg: "from-amber-400/20 via-orange-300/15 to-yellow-400/10", accent: "text-amber-600" },
  Temple: { bg: "from-rose-400/20 via-pink-300/15 to-fuchsia-400/10", accent: "text-rose-600" },
  Adventure: { bg: "from-violet-400/20 via-purple-300/15 to-indigo-400/10", accent: "text-violet-600" },
  Wildlife: { bg: "from-lime-400/20 via-emerald-300/15 to-green-400/10", accent: "text-lime-600" },
  Spiritual: { bg: "from-amber-300/20 via-yellow-200/15 to-orange-300/10", accent: "text-amber-500" },
  Desert: { bg: "from-orange-400/20 via-amber-300/15 to-yellow-400/10", accent: "text-orange-600" },
  Lake: { bg: "from-sky-400/20 via-cyan-300/15 to-blue-400/10", accent: "text-sky-600" },
  General: { bg: "from-primary/15 via-accent/10 to-secondary/8", accent: "text-primary" },
};

const TravelBanner = ({ category }: TravelBannerProps) => {
  const colors = categoryColors[category] || categoryColors.General;

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${colors.bg} p-6 border border-border`}>
      {/* Floating decorative circles */}
      <div className="absolute top-2 right-8 w-16 h-16 rounded-full bg-primary/10 blur-xl" />
      <div className="absolute bottom-2 left-12 w-12 h-12 rounded-full bg-accent/10 blur-lg" />
      
      <div className="flex items-center gap-6">
        {/* Animated family figures */}
        <div className="flex items-end gap-1 flex-shrink-0">
          <div className="animate-walk flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-primary/30 border-2 border-primary/50" />
            <div className="w-4 h-8 rounded-lg bg-primary/20 mt-0.5" />
          </div>
          <div className="animate-walk-delay-1 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-secondary/30 border-2 border-secondary/50" />
            <div className="w-5 h-10 rounded-lg bg-secondary/20 mt-0.5" />
          </div>
          <div className="animate-walk-delay-2 flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-accent/30 border-2 border-accent/50" />
            <div className="w-3.5 h-7 rounded-lg bg-accent/20 mt-0.5" />
          </div>
          <Luggage className={`w-5 h-5 ${colors.accent} animate-walk-delay-1 ml-1`} />
        </div>

        <div className="flex-1 min-w-0">
          <p className={`font-display font-bold text-lg ${colors.accent}`}>
            Plan Your Family Trip! 🎒
          </p>
          <p className="text-sm font-body text-muted-foreground mt-1">
            Explore with friends & family — get directions, sub-places, live weather & packing tips
          </p>
        </div>

        <div className="hidden md:flex gap-3">
          <div className="flex flex-col items-center gap-1">
            <Users className={`w-5 h-5 ${colors.accent}`} />
            <span className="text-[10px] font-body text-muted-foreground">Group</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Camera className={`w-5 h-5 ${colors.accent}`} />
            <span className="text-[10px] font-body text-muted-foreground">Photos</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MapPin className={`w-5 h-5 ${colors.accent}`} />
            <span className="text-[10px] font-body text-muted-foreground">Navigate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelBanner;
