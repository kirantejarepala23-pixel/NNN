import { WifiOff, AlertTriangle } from "lucide-react";

interface ConnectivityWarningProps {
  hasInternet: boolean;
  connectivityNote: string;
}

const ConnectivityWarning = ({ hasInternet, connectivityNote }: ConnectivityWarningProps) => {
  if (hasInternet && !connectivityNote) return null;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border ${
      !hasInternet 
        ? "bg-destructive/10 border-destructive/20 text-destructive" 
        : "bg-accent/10 border-accent/20 text-accent"
    }`}>
      {!hasInternet ? <WifiOff className="w-5 h-5 mt-0.5 flex-shrink-0" /> : <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />}
      <div>
        <p className="font-body font-bold text-sm">
          {!hasInternet ? "Limited Internet Access" : "Connectivity Note"}
        </p>
        <p className="text-xs font-body mt-1 opacity-80">
          {connectivityNote || "This destination may have limited or no internet connectivity. Download offline maps and essential info before traveling."}
        </p>
      </div>
    </div>
  );
};

export default ConnectivityWarning;
