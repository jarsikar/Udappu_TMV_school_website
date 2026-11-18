import React from 'react';
import { HeroBanner } from '@/components/HeroBanner';
import { StatsBar } from '@/components/StatsBar';
import { PrincipalsWelcome } from '@/components/PrincipalsWelcome';
import { NoticeAndEventsFeed } from '@/components/NoticeAndEventsFeed';
import { AchievementsSection } from '@/components/AchievementsSection';
import { CtaBanner } from '@/components/CtaBanner';

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Quick Stats Floating Bar */}
      <StatsBar />

      {/* 3. Principal's Welcome Message */}
      <PrincipalsWelcome />

      {/* 4. Split Feed: Notice Board & Upcoming Events */}
      <NoticeAndEventsFeed />

      {/* 5. Hall of Achievements (Recent Student Awards) */}
      <AchievementsSection />

      {/* 6. Call To Action Banner */}
      <CtaBanner />
    </div>
  );
}
