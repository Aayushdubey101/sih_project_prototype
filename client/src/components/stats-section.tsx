import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

interface StatItem {
  target: number;
  label: string;
}

const stats: StatItem[] = [
  { target: 50, label: "Tourist Destinations" },
  { target: 15, label: "Spectacular Waterfalls" },
  { target: 8, label: "Wildlife Sanctuaries" },
  { target: 32, label: "Tribal Communities" },
];

function StatCounter({ target, label, isVisible }: { target: number; label: string; isVisible: boolean }) {
  const count = useCounterAnimation(target, isVisible);
  
  return (
    <div className="fade-in">
      <div className="text-4xl md:text-5xl font-bold counter" data-testid={`counter-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {count}
      </div>
      <div className="text-lg opacity-90 mt-2">{label}</div>
    </div>
  );
}

export function StatsSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver({ threshold: 0.5 });

  return (
    <section 
      className="py-16 gradient-forest text-white"
      ref={targetRef}
      data-testid="stats-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <StatCounter 
              key={index}
              target={stat.target}
              label={stat.label}
              isVisible={isIntersecting}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
