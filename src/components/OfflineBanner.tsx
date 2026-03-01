import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { motion, AnimatePresence } from "framer-motion";

const OfflineBanner = () => {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          className="fixed top-0 left-0 right-0 z-50 bg-destructive text-destructive-foreground py-3 px-4 flex items-center justify-center gap-2 font-body font-bold text-sm shadow-lg"
        >
          <WifiOff className="w-4 h-4" />
          You're offline — Some features like live weather & maps may not work. Your saved trips are safe!
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfflineBanner;
