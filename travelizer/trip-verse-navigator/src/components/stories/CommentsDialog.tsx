
import React, { useState } from 'react';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Send } from 'lucide-react';
import { FanStory } from '@/types/fanStory';
import { useAuth } from '@/context/AuthContext';

interface CommentsDialogProps {
  currentStory: FanStory | null;
  onAddComment: () => void;
}

const CommentsDialog: React.FC<CommentsDialogProps> = ({ currentStory, onAddComment }) => {
  const { user } = useAuth();
  const [comment, setComment] = useState('');

  const handleComment = () => {
    if (!comment) return;
    onAddComment();
    setComment('');
  };

  return (
    <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Comments</DialogTitle>
        <DialogDescription>
          Join the conversation about {currentStory?.title}
        </DialogDescription>
      </DialogHeader>
      
      <div className="py-4">
        <div className="mb-8 max-h-[300px] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/100?img=33" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="bg-slate-50 rounded-lg p-3 flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-sm">John Doe</span>
                  <span className="text-xs text-gray-500">2 days ago</span>
                </div>
                <p className="text-sm">This place looks incredible! Did you book a guided tour or explore on your own?</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/100?img=28" />
                <AvatarFallback>AS</AvatarFallback>
              </Avatar>
              <div className="bg-slate-50 rounded-lg p-3 flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-sm">Amy Smith</span>
                  <span className="text-xs text-gray-500">1 day ago</span>
                </div>
                <p className="text-sm">I'm adding this to my bucket list right now. The photos are stunning!</p>
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.avatar || "https://i.pravatar.cc/100?img=20"} />
            <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1 flex gap-2">
            <Input 
              placeholder="Add a comment..." 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <Button size="sm" onClick={handleComment}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default CommentsDialog;
