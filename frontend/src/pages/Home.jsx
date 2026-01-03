import React from 'react';
import { CategoryPills } from '@/components/home/CategoryPills';
import { VideoCard } from '@/components/home/VideoCard';
import { videos } from '@/data/mock';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <CategoryPills />
      <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8">
        {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
        ))}
        {/* Repeating to simulate more content */}
        {videos.map((video) => (
            <VideoCard key={`r-${video.id}`} video={{...video, id: `r-${video.id}`}} />
        ))}
      </div>
    </div>
  );
}
