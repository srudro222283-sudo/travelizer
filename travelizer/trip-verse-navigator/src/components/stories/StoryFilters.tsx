
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { categories } from '@/data/fanStoriesData';

interface StoryFiltersProps {
  selectedCategory: string;
  sortOrder: string;
  onCategoryChange: (category: string) => void;
  onSortOrderChange: (sortOrder: string) => void;
}

const StoryFilters: React.FC<StoryFiltersProps> = ({ 
  selectedCategory, 
  sortOrder, 
  onCategoryChange, 
  onSortOrderChange 
}) => {
  return (
    <div className="flex justify-between items-center mb-8 flex-col md:flex-row gap-4">
      <Tabs defaultValue="All Stories" value={selectedCategory} onValueChange={onCategoryChange}>
        <TabsList className="h-auto flex-wrap">
          {categories.map(category => (
            <TabsTrigger key={category} value={category}>
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      
      <div className="flex items-center gap-4">
        <Select value={sortOrder} onValueChange={onSortOrderChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
          </SelectContent>
        </Select>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" /> Share Your Story
            </Button>
          </DialogTrigger>
        </Dialog>
      </div>
    </div>
  );
};

export default StoryFilters;
