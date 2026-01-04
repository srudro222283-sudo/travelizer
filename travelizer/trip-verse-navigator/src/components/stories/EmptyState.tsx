
import React from 'react';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DialogTrigger } from '@/components/ui/dialog';
import { Image } from 'lucide-react';

const EmptyState: React.FC = () => {
  return (
    <Card className="p-12 text-center">
      <div className="max-w-sm mx-auto">
        <div className="rounded-full bg-slate-100 w-16 h-16 mx-auto flex items-center justify-center mb-4">
          <Image className="h-8 w-8 text-gray-400" />
        </div>
        <CardTitle className="mb-2">No stories found</CardTitle>
        <CardDescription className="mb-6">
          There are no stories in this category yet. Be the first to share your adventure!
        </CardDescription>
        <DialogTrigger asChild>
          <Button>Share Your Story</Button>
        </DialogTrigger>
      </div>
    </Card>
  );
};

export default EmptyState;
