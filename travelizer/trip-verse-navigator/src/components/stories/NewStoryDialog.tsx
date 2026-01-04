
import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Image } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';
import { NewStoryFormData } from '@/types/fanStory';
import { categories } from '@/data/fanStoriesData';

interface NewStoryDialogProps {
  onClose: () => void;
  onSubmit: (story: NewStoryFormData, image: File | null) => void;
}

const NewStoryDialog: React.FC<NewStoryDialogProps> = ({ onClose, onSubmit }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newStory, setNewStory] = useState<NewStoryFormData>({
    title: '',
    location: '',
    content: '',
    category: 'Adventure',
    tags: ''
  });
  const [newStoryImage, setNewStoryImage] = useState<File | null>(null);

  const handleNewStoryChange = (field: string, value: string) => {
    setNewStory(prev => ({ ...prev, [field]: value }));
  };
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewStoryImage(e.target.files[0]);
    }
  };

  const handleSubmitStory = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to share a story",
        variant: "destructive",
      });
      return;
    }
    
    if (!newStory.title || !newStory.content || !newStory.location) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    onSubmit(newStory, newStoryImage);
  };

  return (
    <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Share Your Travel Story</DialogTitle>
        <DialogDescription>
          Share your adventures with fellow travelers. The best stories might be featured on our homepage!
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4 py-4">
        <div className="space-y-2">
          <Label htmlFor="title">Story Title</Label>
          <Input 
            id="title" 
            value={newStory.title} 
            onChange={(e) => handleNewStoryChange('title', e.target.value)}
            placeholder="Give your story a catchy title"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input 
            id="location" 
            value={newStory.location} 
            onChange={(e) => handleNewStoryChange('location', e.target.value)}
            placeholder="Where did this adventure take place?"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="content">Your Story</Label>
          <Textarea 
            id="content" 
            value={newStory.content} 
            onChange={(e) => handleNewStoryChange('content', e.target.value)}
            placeholder="Tell us about your experience..."
            rows={6}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select 
              value={newStory.category} 
              onValueChange={(value) => handleNewStoryChange('category', value)}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.filter(c => c !== 'All Stories').map(category => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input 
              id="tags" 
              value={newStory.tags} 
              onChange={(e) => handleNewStoryChange('tags', e.target.value)}
              placeholder="hiking, nature, adventure"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="image">Upload Image</Label>
          <div className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:bg-slate-50 transition-colors">
            <Input 
              id="image" 
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <Label htmlFor="image" className="cursor-pointer w-full h-full flex flex-col items-center">
              <Image className="h-10 w-10 text-gray-400 mb-2" />
              {newStoryImage ? (
                <span className="text-sm">{newStoryImage.name}</span>
              ) : (
                <>
                  <span className="font-medium">Click to upload a photo</span>
                  <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</span>
                </>
              )}
            </Label>
          </div>
        </div>
      </div>
      
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmitStory}>Publish Story</Button>
      </DialogFooter>
    </DialogContent>
  );
};

export default NewStoryDialog;
