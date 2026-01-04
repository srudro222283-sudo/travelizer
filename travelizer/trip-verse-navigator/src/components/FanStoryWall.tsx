
import React, { useState } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { FanStory, NewStoryFormData } from '@/types/fanStory';
import { mockStories } from '@/data/fanStoriesData';
import StoryCard from './stories/StoryCard';
import CommentsDialog from './stories/CommentsDialog';
import NewStoryDialog from './stories/NewStoryDialog';
import EmptyState from './stories/EmptyState';
import StoryFilters from './stories/StoryFilters';

const FanStoryWall: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [stories, setStories] = useState<FanStory[]>(mockStories);
  const [selectedCategory, setSelectedCategory] = useState('All Stories');
  const [sortOrder, setSortOrder] = useState('newest');
  const [currentStory, setCurrentStory] = useState<FanStory | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const handleLike = (storyId: number) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to like stories",
        variant: "destructive",
      });
      return;
    }
    
    setStories(prevStories => 
      prevStories.map(story => 
        story.id === storyId 
          ? { ...story, likes: story.likes + 1 } 
          : story
      )
    );
    
    toast({
      title: "Story Liked",
      description: "You've liked this travel story!",
    });
  };
  
  const handleAddComment = () => {
    if (!currentStory) return;
    
    setStories(prevStories => 
      prevStories.map(story => 
        story.id === currentStory.id 
          ? { ...story, comments: story.comments + 1 } 
          : story
      )
    );
    
    toast({
      title: "Comment Added",
      description: "Your comment has been posted!",
    });
  };
  
  const handleSubmitStory = (newStoryData: NewStoryFormData, newStoryImage: File | null) => {
    // Create a mock image URL for the demo
    const mockImageUrl = "https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80";
    
    const newStoryObj: FanStory = {
      id: stories.length + 1,
      author: {
        name: user!.name,
        avatar: 'https://i.pravatar.cc/100?img=20',
        username: '@' + user!.name.toLowerCase().replace(' ', '')
      },
      location: newStoryData.location,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      title: newStoryData.title,
      content: newStoryData.content,
      images: [mockImageUrl],
      likes: 0,
      comments: 0,
      tags: newStoryData.tags.split(',').map(tag => tag.trim())
    };
    
    setStories(prev => [newStoryObj, ...prev]);
    setIsDialogOpen(false);
    
    toast({
      title: "Story Published",
      description: "Your travel story has been shared with the community!",
    });
  };
  
  const filteredStories = stories.filter(story => {
    if (selectedCategory === 'All Stories') return true;
    return story.tags.includes(selectedCategory.toLowerCase());
  });
  
  const sortedStories = [...filteredStories].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortOrder === 'popular') {
      return b.likes - a.likes;
    }
    return 0;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Fan Story Wall</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore authentic travel stories from our global community. Get inspired, share your adventures, and connect with fellow travelers.
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <StoryFilters 
            selectedCategory={selectedCategory}
            sortOrder={sortOrder}
            onCategoryChange={setSelectedCategory}
            onSortOrderChange={setSortOrder}
          />
          
          <div className="space-y-8">
            {sortedStories.length > 0 ? (
              sortedStories.map(story => (
                <StoryCard 
                  key={story.id}
                  story={story}
                  onLike={handleLike}
                  setCurrentStory={setCurrentStory}
                />
              ))
            ) : (
              <EmptyState />
            )}
          </div>
          
          <NewStoryDialog
            onClose={() => setIsDialogOpen(false)}
            onSubmit={handleSubmitStory}
          />
        </Dialog>
        
        <Dialog>
          <CommentsDialog
            currentStory={currentStory}
            onAddComment={handleAddComment}
          />
        </Dialog>
      </div>
    </div>
  );
};

export default FanStoryWall;
