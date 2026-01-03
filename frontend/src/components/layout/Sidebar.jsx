import React from 'react';
import { Home, Compass, PlaySquare, Clock, ThumbsUp, Flame, ShoppingBag, Music2, Film, Radio, Gamepad2, Newspaper, Trophy, Lightbulb, Shirt } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useSidebar } from '@/contexts/SidebarContext';
import { Link, useLocation } from 'react-router-dom';
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const SidebarItem = ({ icon: Icon, label, isActive, isCollapsed, onClick, path="/" }) => {
    if (isCollapsed) {
        return (
            <Link to={path} onClick={onClick}>
                <div className={cn(
                    "flex flex-col items-center justify-center py-4 px-1 gap-1 rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors",
                    isActive && "text-primary"
                )}>
                    <Icon className={cn("h-6 w-6", isActive ? "fill-current" : "")} />
                    <span className="text-[10px] text-center truncate w-full">{label}</span>
                </div>
            </Link>
        );
    }

    return (
        <Link to={path} onClick={onClick}>
            <div className={cn(
                "flex items-center gap-5 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors mx-2",
                isActive && "bg-secondary hover:bg-secondary font-medium"
            )}>
                <Icon className={cn("h-6 w-6", isActive ? "fill-current" : "")} />
                <span className="text-sm truncate flex-1">{label}</span>
            </div>
        </Link>
    );
};

const SectionTitle = ({ title, isCollapsed }) => {
    if (isCollapsed) return null;
    return <h3 className="px-5 py-2 text-base font-semibold mt-2">{title}</h3>;
}

export function Sidebar() {
  const { isOpen, isMobileOpen, closeMobile } = useSidebar();
  const location = useLocation();

  // Desktop Sidebar
  const SidebarContent = ({ isCollapsed }) => (
    <div className="pb-4">
        <SidebarItem icon={Home} label="Home" isActive={location.pathname === '/'} isCollapsed={isCollapsed} path="/" />
        <SidebarItem icon={Compass} label="Shorts" isCollapsed={isCollapsed} />
        <SidebarItem icon={PlaySquare} label="Subscriptions" isCollapsed={isCollapsed} />
        
        {!isCollapsed && <Separator className="my-3 mx-2" />}
        {!isCollapsed && (
            <>
                <SectionTitle title="You" isCollapsed={isCollapsed} />
                <SidebarItem icon={Clock} label="History" isCollapsed={isCollapsed} />
                <SidebarItem icon={PlaySquare} label="Your videos" isCollapsed={isCollapsed} />
                <SidebarItem icon={Clock} label="Watch later" isCollapsed={isCollapsed} />
                <SidebarItem icon={ThumbsUp} label="Liked videos" isCollapsed={isCollapsed} />
                
                <Separator className="my-3 mx-2" />
                <SectionTitle title="Explore" isCollapsed={isCollapsed} />
                <SidebarItem icon={Flame} label="Trending" isCollapsed={isCollapsed} />
                <SidebarItem icon={ShoppingBag} label="Shopping" isCollapsed={isCollapsed} />
                <SidebarItem icon={Music2} label="Music" isCollapsed={isCollapsed} />
                <SidebarItem icon={Film} label="Movies" isCollapsed={isCollapsed} />
                <SidebarItem icon={Radio} label="Live" isCollapsed={isCollapsed} />
                <SidebarItem icon={Gamepad2} label="Gaming" isCollapsed={isCollapsed} />
                <SidebarItem icon={Newspaper} label="News" isCollapsed={isCollapsed} />
                <SidebarItem icon={Trophy} label="Sports" isCollapsed={isCollapsed} />
                <SidebarItem icon={Lightbulb} label="Learning" isCollapsed={isCollapsed} />
                <SidebarItem icon={Shirt} label="Fashion & Beauty" isCollapsed={isCollapsed} />
            </>
        )}
        
        {/* If collapsed, show library icon */}
        {isCollapsed && <SidebarItem icon={PlaySquare} label="Library" isCollapsed={isCollapsed} />}
    </div>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Sheet open={isMobileOpen} onOpenChange={closeMobile}>
        <SheetContent side="left" className="w-[240px] p-0 pt-14">
             <ScrollArea className="h-full">
                <SidebarContent isCollapsed={false} />
             </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <aside 
        className={cn(
            "hidden md:block fixed left-0 top-14 bottom-0 bg-background z-40 overflow-hidden transition-all duration-200 ease-in-out border-r hover:overflow-y-auto custom-scrollbar",
            isOpen ? "w-[240px]" : "w-[72px]"
        )}
      >
        <ScrollArea className="h-full w-full">
            <SidebarContent isCollapsed={!isOpen} />
        </ScrollArea>
      </aside>
    </>
  );
}
