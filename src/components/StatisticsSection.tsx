import { TRUST_STATS } from '../data/prizmaData';
import { useAnimatedCounter, useScrollAnimation } from '../hooks/useScrollAnimation';

interface StatCardProps {
  value: number;
  suffix: string;
  decimals: number;
  label: string;
  detail: string;
  isVisible: boolean;
}

function StatCounter({ value, suffix, decimals, label, detail, isVisible }: StatCardProps) {
  const animated = useAnimatedCounter(value, isVisible, 1400, decimals);
  const formatted =
    decimals > 0 ? animated.toFixed(decimals) : animated.toLocaleString('en-US');

  return (
    <div className="px-4 py-6 sm:py-8 text-center lg:text-left">
      <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#FDA4AF] tracking-tight tabular-nums">
        {formatted}
        {suffix}
      </p>
      <p className="mt-2 font-display text-base sm:text-lg font-bold text-white">
        {label}
      </p>
      <p className="mt-1 text-xs sm:text-sm text-white/70">{detail}</p>
    </div>
  );
}

export function StatisticsSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref}
      aria-label="Prizma Academy Track Record and Credibility"
      className="bg-[#14213D] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {TRUST_STATS.map((stat) => (
            <StatCounter
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              decimals={stat.decimals}
              label={stat.label}
              detail={stat.detail}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
