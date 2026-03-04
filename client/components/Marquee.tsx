import React from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: React.ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
  speed?: number;
}

export const Marquee: React.FC<MarqueeProps> = ({ 
  children, 
  pauseOnHover = false, 
  reverse = false, 
  className,
  speed = 40
}) => {
  return (
    <div className={cn(
      "group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row",
      className
    )}>
      <div 
        className={cn(
          "flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row",
          reverse ? "[animation-direction:reverse]" : "",
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        )}
        style={{ '--duration': `${speed}s` } as React.CSSProperties}
      >
        {children}
        {children}
        {children}
        {children}
      </div>
    </div>
  );
};
