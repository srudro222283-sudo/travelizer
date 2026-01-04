
import { FanStory } from "@/types/fanStory";

export const mockStories: FanStory[] = [
  {
    id: 1,
    author: {
      name: 'Emma Wilson',
      avatar: 'https://i.pravatar.cc/100?img=1',
      username: '@emmawilson'
    },
    location: 'Bali, Indonesia',
    date: 'October 15, 2023',
    title: 'Sunrise at Mount Batur',
    content: 'Waking up at 3 AM was totally worth it to witness this breathtaking sunrise from the top of Mount Batur. The hike was challenging but absolutely rewarding. Watching the sky change colors over the volcanic landscape is something I\'ll never forget.',
    images: [
      'https://images.unsplash.com/photo-1604999333679-b86d54738315?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1650&q=80'
    ],
    likes: 154,
    comments: 24,
    tags: ['adventure', 'hiking', 'nature']
  },
  {
    id: 2,
    author: {
      name: 'Michael Chen',
      avatar: 'https://i.pravatar.cc/100?img=4',
      username: '@miketravel'
    },
    location: 'Kyoto, Japan',
    date: 'September 22, 2023',
    title: 'Lost in the Bamboo Forest',
    content: 'Spending a day wandering through the Arashiyama Bamboo Grove was like stepping into another world. The sound of the bamboo swaying in the wind created a natural symphony that was both calming and mystical. If you visit Kyoto, this should definitely be on your list!',
    images: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80'
    ],
    likes: 209,
    comments: 31,
    tags: ['japan', 'nature', 'culture']
  },
  {
    id: 3,
    author: {
      name: 'Sophia Rodriguez',
      avatar: 'https://i.pravatar.cc/100?img=5',
      username: '@sophiatravels'
    },
    location: 'Santorini, Greece',
    date: 'August 5, 2023',
    title: 'Sunset Magic in Oia',
    content: 'The sunsets in Santorini are as magical as everyone says! We found this perfect spot in Oia away from the main crowds. As the sun dipped below the horizon, the white buildings turned golden, then pink, then deep blue. It was like watching the island change its mood right before our eyes. Truly unforgettable!',
    images: [
      'https://images.unsplash.com/photo-1602584386319-fa8eb4361c2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'
    ],
    likes: 342,
    comments: 47,
    tags: ['sunset', 'island', 'views']
  },
  {
    id: 4,
    author: {
      name: 'James Wilson',
      avatar: 'https://i.pravatar.cc/100?img=12',
      username: '@jwilson'
    },
    location: 'Machu Picchu, Peru',
    date: 'July 12, 2023',
    title: 'Ancient Wonder in the Clouds',
    content: 'After a challenging 4-day trek on the Inca Trail, seeing Machu Picchu emerge from the morning mist was an emotional moment. The ancient stone work and engineering is mind-blowing when you consider when it was built. Standing among these ruins, you can feel the history and spirituality of the place.',
    images: [
      'https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'
    ],
    likes: 287,
    comments: 39,
    tags: ['history', 'hiking', 'adventure']
  }
];

export const categories = ['All Stories', 'Adventure', 'Culture', 'Food', 'Nature', 'Urban'];
