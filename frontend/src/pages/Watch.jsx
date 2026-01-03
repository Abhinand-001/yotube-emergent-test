import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player/youtube';
import { videos, comments, relatedVideos } from '@/data/mock';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { VideoCard } from '@/components/home/VideoCard';
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, Bell, Check } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export function Watch() {
  const { id } = useParams();
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  
  // Find video or default to first if not found (for robustness)
  const video = videos.find(v => v.id === id) || videos.find(v => v.id.replace('r-', '') === id) || videos[0];

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 lg:px-12 lg:py-6 max-w-[1800px] mx-auto w-full">
      {/* Primary Column */}
      <div className="flex-1 min-w-0">
        {/* Video Player Container */}
        <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-lg">
           <ReactPlayer 
                url={`https://www.youtube.com/watch?v=${video.videoId}`} 
                width="100%" 
                height="100%" 
                controls
                playing
           />
        </div>

        {/* Video Info */}
        <div className="mt-4">
            <h1 className="text-xl md:text-2xl font-bold line-clamp-2">{video.title}</h1>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-3 gap-4">
                <div className="flex items-center gap-4">
                     <Avatar className="h-10 w-10 cursor-pointer">
                        <AvatarImage src={video.channel.avatar} />
                        <AvatarFallback>{video.channel.name[0]}</AvatarFallback>
                     </Avatar>
                     <div className="flex flex-col mr-4">
                        <span className="font-semibold text-base cursor-pointer hover:text-foreground/80">{video.channel.name}</span>
                        <span className="text-xs text-muted-foreground">{video.channel.subscribers} subscribers</span>
                     </div>
                     <Button 
                        onClick={() => setSubscribed(!subscribed)}
                        className={`rounded-full px-4 h-9 font-medium transition-all ${subscribed ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-foreground text-background hover:bg-foreground/90'}`}
                     >
                        {subscribed ? (
                            <>
                                <Bell className="mr-2 h-4 w-4" /> Subscribed
                            </>
                        ) : "Subscribe"}
                     </Button>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                     <div className="flex items-center bg-secondary rounded-full h-9">
                        <Button variant="ghost" className="rounded-l-full px-4 h-full gap-2 border-r border-background/20 hover:bg-secondary/80">
                            <ThumbsUp className="h-4 w-4" />
                            <span className="text-sm font-medium">12K</span>
                        </Button>
                         <Button variant="ghost" className="rounded-r-full px-4 h-full hover:bg-secondary/80">
                            <ThumbsDown className="h-4 w-4" />
                        </Button>
                     </div>
                     
                     <Button variant="secondary" className="rounded-full h-9 px-4 gap-2">
                        <Share2 className="h-4 w-4" />
                        Share
                     </Button>
                     <Button variant="secondary" className="rounded-full h-9 px-4 gap-2 hidden md:flex">
                        <Download className="h-4 w-4" />
                        Download
                     </Button>
                      <Button variant="secondary" size="icon" className="rounded-full h-9 w-9">
                        <MoreHorizontal className="h-4 w-4" />
                     </Button>
                </div>
            </div>
            
            {/* Description Box */}
            <div className="mt-4 bg-secondary/50 rounded-xl p-3 text-sm hover:bg-secondary/70 transition-colors cursor-pointer" onClick={() => setShowFullDesc(!showFullDesc)}>
                <div className="font-semibold mb-1">
                    {video.views} views &nbsp;•&nbsp; {video.uploadedAt}
                </div>
                <div className={`whitespace-pre-line ${!showFullDesc && 'line-clamp-2'}`}>
                    {video.description}
                    <br/><br/>
                    This is a clone UI built to demonstrate frontend capabilities. 
                    It uses React Player to embed real YouTube videos.
                </div>
                <button className="font-semibold mt-1 text-foreground/80 hover:text-foreground">
                    {showFullDesc ? 'Show less' : '...more'}
                </button>
            </div>
        </div>

        {/* Comments Section */}
        <div className="mt-6 hidden lg:block">
            <div className="flex items-center gap-8 mb-6">
                <span className="text-xl font-bold">248 Comments</span>
                <div className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                    Sort by
                </div>
            </div>
            
            <div className="flex gap-4 mb-8">
                <Avatar className="h-10 w-10">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>ME</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <Input placeholder="Add a comment..." className="border-0 border-b border-muted-foreground/30 rounded-none focus-visible:ring-0 focus-visible:border-foreground px-0 bg-transparent" />
                    <div className="flex justify-end gap-2 mt-2">
                         <Button variant="ghost" className="rounded-full h-9">Cancel</Button>
                         <Button className="rounded-full h-9 bg-muted-foreground/30 text-muted-foreground hover:bg-muted-foreground/50" disabled>Comment</Button>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {comments.map(comment => (
                    <div key={comment.id} className="flex gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={comment.avatar} />
                            <AvatarFallback>{comment.user[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 gap-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-semibold text-foreground">{comment.user}</span>
                                <span className="text-xs text-muted-foreground">{comment.time}</span>
                            </div>
                            <p className="text-sm text-foreground mb-2">{comment.text}</p>
                            <div className="flex items-center gap-4">
                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                    <ThumbsUp className="h-4 w-4" />
                                </Button>
                                <span className="text-xs text-muted-foreground">{comment.likes}</span>
                                 <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                    <ThumbsDown className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" className="h-8 rounded-full text-xs font-semibold">Reply</Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Secondary Column (Recommendations) */}
      <div className="lg:w-[400px] flex-shrink-0">
         <div className="flex gap-2 overflow-x-auto pb-4 lg:pb-0 lg:flex-wrap lg:mb-4">
             {['All', 'From ' + video.channel.name, 'Related'].map(tag => (
                 <Badge key={tag} variant="secondary" className="whitespace-nowrap px-3 py-1.5 cursor-pointer hover:bg-secondary/80">
                    {tag}
                 </Badge>
             ))}
         </div>
         
         <div className="flex flex-col gap-2">
            {relatedVideos.map((v, i) => (
                <VideoCard key={`rel-${i}`} video={v} compact />
            ))}
             {videos.map((v, i) => (
                <VideoCard key={`more-${i}`} video={v} compact />
            ))}
         </div>
      </div>
    </div>
  );
}
