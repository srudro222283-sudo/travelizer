
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { Heart, MessageSquare, Share2, MapPin, Calendar } from 'lucide-react';
import { FanStory } from '@/types/fanStory';
import { useToast } from '@/hooks/use-toast';

interface StoryCardProps {
  story: FanStory;
  onLike: (storyId: number) => void;
  setCurrentStory: (story: FanStory) => void;
}

const StoryCard: React.FC<StoryCardProps> = ({ story, onLike, setCurrentStory }) => {
  const { toast } = useToast();

  const handleShare = () => {
    toast({
      title: "Story Shared",
      description: `You've shared "${story.title}" to your clipboard!`,
    });
  };

  return (
    <Card key={story.id} className="overflow-hidden">
      <div className="md:grid md:grid-cols-2 gap-0">
        <div className="h-64 md:h-auto">
          <img 
            src={story.images[0]} 
            alt={story.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col h-full">
          <CardHeader className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <Avatar>
                <AvatarImage src={story.author.avatar} />
                <AvatarFallback>{story.author.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{story.author.name}</p>
                <p className="text-sm text-gray-500">{story.author.username}</p>
              </div>
            </div>
            
            <CardTitle className="text-xl mb-1">{story.title}</CardTitle>
            
            <div className="flex items-center text-sm text-gray-500 mb-2">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              <span>{story.location}</span>
              <span className="mx-2">•</span>
              <Calendar className="h-3.5 w-3.5 mr-1" />
              <span>{story.date}</span>
            </div>
          </CardHeader>
          
          <CardContent className="flex-1">
            <p className="text-gray-600 line-clamp-3">
              {story.content}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {story.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="bg-slate-100">
                  #{tag}
                </Badge>
              ))}
            </div>
          </CardContent>
          
          <CardFooter className="flex justify-between pt-4 border-t">
            <div className="flex gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                className="flex items-center gap-1"
                onClick={() => onLike(story.id)}
              >
                <Heart className="h-4 w-4" />
                <span>{story.likes}</span>
              </Button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="flex items-center gap-1"
                    onClick={() => setCurrentStory(story)}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{story.comments}</span>
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4 mr-1" /> Share
            </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
};

export default StoryCard;
