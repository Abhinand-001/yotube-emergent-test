import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from 'react-router-dom';
import { MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VideoCard({ video, compact = false }) {
  if (compact) {
    return (
      <Link to={`/watch/${video.id}`} className="flex gap-2 group cursor-pointer mb-2">
        <div className="relative w-40 flex-shrink-0 aspect-video rounded-lg overflow-hidden">
          <img 
            src={video.thumbnail} 
            alt={video.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 rounded font-medium">
            {video.duration}
          </span>
        </div>
        <div className="flex flex-col flex-1 gap-1 min-w-0 pr-6 relative">
          <h3 className="text-sm font-medium leading-tight line-clamp-2 text-foreground group-hover:text-primary">
            {video.title}
          </h3>
          <div className="text-xs text-muted-foreground">
             <div className="flex items-center hover:text-foreground">{video.channel.name}</div>
             <div>{video.views} views • {video.uploadedAt}</div>
          </div>
          <button className="absolute right-0 top-0 p-1 opacity-0 group-hover:opacity-100">
             <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </Link>
    );
  }

  return (
    <div className="flex flex-col gap-3 group cursor-pointer">
      <Link to={`/watch/${video.id}`} className="relative aspect-video rounded-xl overflow-hidden bg-secondary">
        <img 
            src={video.thumbnail} 
            alt={video.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
            {video.duration}
        </span>
      </Link>
      
      <div className="flex gap-3 px-1">
        <Link to={`/channel/${video.channel.name}`} className="flex-shrink-0">
             <Avatar className="h-9 w-9">
                <AvatarImage src={video.channel.avatar} />
                <AvatarFallback>{video.channel.name[0]}</AvatarFallback>
             </Avatar>
        </Link>
        
        <div className="flex flex-col gap-1 min-w-0 flex-1 relative">
            <Link to={`/watch/${video.id}`}>
                <h3 className="text-base font-semibold leading-tight line-clamp-2 text-foreground group-hover:text-primary pr-6">
                    {video.title}
                </h3>
            </Link>
            <Link to={`/channel/${video.channel.name}`} className="text-sm text-muted-foreground hover:text-foreground w-fit">
                {video.channel.name}
            </Link>
            <div className="text-sm text-muted-foreground">
                {video.views} views • {video.uploadedAt}
            </div>
             <button className="absolute right-[-10px] top-0 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-5 w-5" />
             </button>
        </div>
      </div>
    </div>
  );
}
