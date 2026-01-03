import React from 'react';
import { Menu, Search, Mic, Video, Bell, User, LayoutGrid } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSidebar } from '@/contexts/SidebarContext';
import { Link, useNavigate } from 'react-router-dom';
import { currentUser } from '@/data/mock';

export function Header() {
  const { toggle, toggleMobile } = useSidebar();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if(searchQuery.trim()) {
      // For MVP just log or navigate to same page
      console.log("Searching for:", searchQuery);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-background border-b z-50 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Button 
            variant="ghost" 
            size="icon" 
            className="hidden md:flex shrink-0"
            onClick={toggle}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden shrink-0"
            onClick={toggleMobile}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Link to="/" className="flex items-center gap-1" onClick={() => window.scrollTo(0,0)}>
          <div className="relative flex items-center justify-center bg-red-600 rounded-lg w-8 h-6">
            <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[6px] border-l-white border-b-[3px] border-b-transparent ml-0.5"></div>
          </div>
          <span className="text-xl font-bold tracking-tighter hidden min-[400px]:block">YouTube</span>
          <span className="text-xs text-muted-foreground relative -top-2 ml-0.5 hidden min-[400px]:block">IN</span>
        </Link>
      </div>

      <div className="hidden sm:flex items-center flex-1 max-w-2xl ml-8 mr-4 gap-4">
        <form onSubmit={handleSearch} className="flex flex-1 items-center">
            <div className="flex flex-1 items-center">
                <Input 
                    placeholder="Search" 
                    className="rounded-r-none rounded-l-full border-r-0 focus-visible:ring-0 focus-visible:border-blue-500 pl-6 h-10 shadow-inner bg-background"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button 
                    type="submit" 
                    className="rounded-l-none rounded-r-full h-10 px-6 border border-l-0 bg-secondary hover:bg-secondary/80 text-secondary-foreground shadow-none"
                    variant="secondary"
                >
                    <Search className="h-5 w-5 text-muted-foreground" />
                </Button>
            </div>
            <Button size="icon" variant="secondary" type="button" className="ml-4 rounded-full h-10 w-10 shrink-0">
                <Mic className="h-5 w-5" />
            </Button>
        </form>
      </div>

      <div className="flex items-center gap-1 md:gap-2">
         <Button variant="ghost" size="icon" className="hidden sm:flex rounded-full">
            <Search className="h-5 w-5 sm:hidden" /> {/* Mobile search trigger if needed, but keeping simple */}
            <Video className="h-6 w-6" />
         </Button>
         <Button variant="ghost" size="icon" className="relative rounded-full">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-4 w-4 text-[10px] bg-red-600 text-white flex items-center justify-center rounded-full border-2 border-background">9+</span>
         </Button>
         <div className="ml-2">
             <Avatar className="h-8 w-8 cursor-pointer">
                <AvatarImage src={currentUser.avatar} />
                <AvatarFallback>U</AvatarFallback>
             </Avatar>
         </div>
      </div>
    </header>
  );
}
