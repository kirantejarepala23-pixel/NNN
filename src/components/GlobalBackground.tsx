import familyDog from "@/assets/family-with-dog.png";

const GlobalBackground = () => (
  <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 bg-gradient-to-br from-amber-50/40 via-background to-rose-50/40 dark:from-background dark:via-background dark:to-background" />
    <img
      src={familyDog}
      alt=""
      aria-hidden="true"
      width={1536}
      height={1024}
      loading="lazy"
      className="absolute bottom-4 right-4 w-[260px] md:w-[360px] opacity-25 md:opacity-30 select-none"
    />
  </div>
);

export default GlobalBackground;
