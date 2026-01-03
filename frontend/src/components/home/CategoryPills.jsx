import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories } from '@/data/mock';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CategoryPills() {
  const scrollRef = React.useRef(null);
  const [showLeft, setShowLeft] = React.useState(false);
  const [showRight, setShowRight] = React.useState(true);
  const [selected, setSelected] = React.useState("All");

  const scroll = (direction) => {
    if (scrollRef.current) {
        const { current } = scrollRef;
        const scrollAmount = 200;
        current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setShowLeft(scrollLeft > 0);
        setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="sticky top-14 bg-background/95 backdrop-blur z-30 py-3 px-4 flex items-center gap-2 border-b w-full overflow-hidden">
        {showLeft && (
            <div className="absolute left-0 top-0 bottom-0 flex items-center justify-center w-16 bg-gradient-to-r from-background via-background to-transparent z-10 pl-2">
                 <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 bg-secondary hover:bg-secondary/80" onClick={() => scroll('left')}>
                    <ChevronLeft className="h-4 w-4" />
                 </Button>
            </div>
        )}
        
        <div 
            ref={scrollRef} 
            onScroll={handleScroll}
            className="flex gap-3 overflow-x-auto scrollbar-hide w-full px-2 snap-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setSelected(cat)}
                    className={`
                        whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors snap-start
                        ${selected === cat 
                            ? 'bg-foreground text-background' 
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        }
                    `}
                >
                    {cat}
                </button>
            ))}
        </div>

        {showRight && (
            <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center w-16 bg-gradient-to-l from-background via-background to-transparent z-10 pr-2">
                 <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 bg-secondary hover:bg-secondary/80" onClick={() => scroll('right')}>
                    <ChevronRight className="h-4 w-4" />
                 </Button>
            </div>
        )}
    </div>
  );
}
