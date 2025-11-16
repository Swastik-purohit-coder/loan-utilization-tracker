import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Camera, Play, Heart, Share2, Plus, Video, Mic, MicOff, Users, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ImpactStory {
  id: string;
  beneficiaryName: string;
  loanId: string;
  title: string;
  description: string;
  mediaType: 'video' | 'photo';
  mediaUrl: string;
  uploadDate: string;
  likes: number;
  views: number;
  approved: boolean;
  tags: string[];
}

interface ImpactStoriesProps {
  userType: 'beneficiary' | 'officer' | 'agency';
  currentUser?: any;
}

export function ImpactStories({ userType, currentUser }: ImpactStoriesProps) {
  const [stories, setStories] = useState<ImpactStory[]>([
    {
      id: 'ST001',
      beneficiaryName: 'Rajesh Kumar',
      loanId: 'LN001',
      title: 'New Tractor Transformed My Farm',
      description: 'The loan helped me buy a modern tractor that doubled my farming efficiency. Now I can help neighboring farmers too!',
      mediaType: 'video',
      mediaUrl: 'https://images.unsplash.com/photo-1714466630463-877cef3f8a28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB0cmFjdG9yJTIwaW5kaWF8ZW58MXx8fHwxNzU5NzM3OTc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      uploadDate: '2024-09-15',
      likes: 24,
      views: 156,
      approved: true,
      tags: ['agriculture', 'success', 'community']
    },
    {
      id: 'ST002',
      beneficiaryName: 'Priya Sharma',
      loanId: 'LN002',
      title: 'Dairy Business Empowering Women',
      description: 'My dairy equipment loan helped me start a cooperative with 5 other women in my village.',
      mediaType: 'photo',
      mediaUrl: 'https://images.unsplash.com/photo-1680730045395-6d836ba2773d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRhaXJ5JTIwZmFybWluZ3xlbnwxfHx8fDE3NTk3Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      uploadDate: '2024-09-20',
      likes: 18,
      views: 89,
      approved: true,
      tags: ['dairy', 'women-empowerment', 'cooperative']
    },
    {
      id: 'ST003',
      beneficiaryName: 'Amit Patel',
      loanId: 'LN003',
      title: 'From Small Shop to Thriving Business',
      description: 'The equipment loan enabled me to expand my retail shop and now I employ 3 people from my village.',
      mediaType: 'photo',
      mediaUrl: 'https://images.unsplash.com/photo-1753185234794-e3b41b94a352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwb3duZXIlMjBpbmRpYXxlbnwxfHx8fDE3NTk3Mzc5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      uploadDate: '2024-09-25',
      likes: 32,
      views: 210,
      approved: true,
      tags: ['business', 'employment', 'growth']
    },
    {
      id: 'ST004',
      beneficiaryName: 'Sunita Devi',
      loanId: 'LN004',
      title: 'Organic Farming Changed Everything',
      description: 'With new irrigation equipment, I switched to organic farming and my income tripled in one year.',
      mediaType: 'video',
      mediaUrl: 'https://images.unsplash.com/photo-1665580956519-6e0e9f7cb695?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGFncmljdWx0dXJlJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NTk3Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      uploadDate: '2024-09-28',
      likes: 45,
      views: 312,
      approved: true,
      tags: ['organic', 'agriculture', 'sustainability']
    }
  ]);

  const [isRecording, setIsRecording] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newStory, setNewStory] = useState({
    title: '',
    description: '',
    tags: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreateStory = () => {
    const story: ImpactStory = {
      id: `ST${String(stories.length + 1).padStart(3, '0')}`,
      beneficiaryName: currentUser?.name || 'Current User',
      loanId: 'LN001', // This would come from user's actual loan
      title: newStory.title,
      description: newStory.description,
      mediaType: 'video',
      mediaUrl: '/api/placeholder/400/300',
      uploadDate: new Date().toISOString().split('T')[0],
      likes: 0,
      views: 0,
      approved: false,
      tags: newStory.tags.split(',').map(tag => tag.trim())
    };

    setStories(prev => [story, ...prev]);
    setNewStory({ title: '', description: '', tags: '' });
    setIsCreateDialogOpen(false);
    toast.success('Impact story submitted for review!');
  };

  const handleLike = (storyId: string) => {
    setStories(prev => prev.map(story => 
      story.id === storyId 
        ? { ...story, likes: story.likes + 1 }
        : story
    ));
  };

  const handleApprove = (storyId: string) => {
    setStories(prev => prev.map(story => 
      story.id === storyId 
        ? { ...story, approved: true }
        : story
    ));
    toast.success('Story approved for public viewing');
  };

  const approvedStories = stories.filter(story => story.approved);
  const pendingStories = stories.filter(story => !story.approved);

  // Helper function to get initials from name
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (userType === 'beneficiary') {
    return (
      <div className="space-y-6">
        {/* Create Story Section - Enhanced CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="rounded-2xl border-2 bg-gradient-to-r from-orange-50 to-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="text-2xl">🎬</div>
                <span>Share Your Success Story</span>
              </CardTitle>
              <CardDescription>
                Show how the loan has impacted your life and community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button className="w-full h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl">
                      <Plus className="h-5 w-5 mr-2" />
                      Create Impact Story
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </motion.div>
                </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Your Impact Story</DialogTitle>
                  <DialogDescription>
                    Share how the loan has helped you and your community
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Story Title</Label>
                    <Input
                      id="title"
                      value={newStory.title}
                      onChange={(e) => setNewStory(prev => ({...prev, title: e.target.value}))}
                      placeholder="How the loan changed my life..."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Your Story</Label>
                    <Textarea
                      id="description"
                      value={newStory.description}
                      onChange={(e) => setNewStory(prev => ({...prev, description: e.target.value}))}
                      placeholder="Tell us about your journey, challenges overcome, and impact on your community..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma separated)</Label>
                    <Input
                      id="tags"
                      value={newStory.tags}
                      onChange={(e) => setNewStory(prev => ({...prev, tags: e.target.value}))}
                      placeholder="agriculture, success, community"
                    />
                  </div>

                  {/* Media Recording Options */}
                  <div className="space-y-2">
                    <Label>Add Media</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        Photo
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setIsRecording(!isRecording)}
                      >
                        {isRecording ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
                        {isRecording ? 'Stop' : 'Record'}
                      </Button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleCreateStory} className="flex-1">
                      Submit Story
                    </Button>
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
        </motion.div>

        {/* User's Stories - Visual First Cards */}
        <Card className="rounded-2xl border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="text-2xl">📖</div>
              <span>My Stories</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stories.filter(story => story.beneficiaryName === currentUser?.name).map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-2 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow"
              >
                {/* Full-width image banner at top */}
                <div className="relative w-full h-48 bg-gray-200">
                  <ImageWithFallback
                    src={story.mediaUrl}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                  {story.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
                        <Play className="h-8 w-8 text-white ml-1" />
                      </div>
                    </div>
                  )}
                  <Badge 
                    className={`absolute top-3 right-3 ${story.approved ? 'bg-green-600' : 'bg-yellow-600'}`}
                  >
                    {story.approved ? '✅ Published' : '⏳ Under Review'}
                  </Badge>
                </div>

                {/* Content area */}
                <div className="p-4">
                  {/* Author info with avatar */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                      {getInitials(story.beneficiaryName)}
                    </div>
                    <span className="text-sm text-gray-600">by {story.beneficiaryName}</span>
                  </div>

                  <h3 className="font-semibold text-lg mb-2">{story.title}</h3>
                  <p className="text-gray-600 mb-3">{story.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {story.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {story.approved && (
                    <div className="flex items-center gap-4 text-sm text-gray-500 pt-3 border-t">
                      <span className="flex items-center gap-1">
                        👁️ {story.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        ❤️ {story.likes} likes
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        {/* Community Stories - Two Column Masonry Grid */}
        <Card className="rounded-2xl border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="text-2xl">🌟</div>
              <span>Community Success Stories</span>
            </CardTitle>
            <CardDescription>Inspiring stories from fellow beneficiaries</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Two-column masonry grid layout */}
            <div className="grid grid-cols-2 gap-4">
              {approvedStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-2 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-all"
                  whileHover={{ y: -4 }}
                >
                  {/* Full-width image banner at top */}
                  <div className="relative w-full h-40 bg-gray-200">
                    <ImageWithFallback
                      src={story.mediaUrl}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                    {story.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                          <Play className="h-6 w-6 text-white ml-1" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content area */}
                  <div className="p-3">
                    {/* Author info with circular avatar */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs">
                        {getInitials(story.beneficiaryName)}
                      </div>
                      <span className="text-xs text-gray-600">by {story.beneficiaryName}</span>
                    </div>

                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{story.title}</h3>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-3">{story.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-2">
                      {story.tags.slice(0, 2).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs px-1.5 py-0">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-3 pt-2 border-t text-xs">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2"
                        onClick={() => handleLike(story.id)}
                      >
                        <Heart className="h-3 w-3 mr-1" />
                        {story.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 px-2">
                        <Share2 className="h-3 w-3 mr-1" />
                      </Button>
                      <span className="text-gray-500 ml-auto">👁️ {story.views}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (userType === 'officer' || userType === 'agency') {
    return (
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-lg font-bold">{stories.length}</p>
                  <p className="text-xs text-muted-foreground">Total Stories</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-green-600" />
                <div>
                  <p className="text-lg font-bold">{approvedStories.length}</p>
                  <p className="text-xs text-muted-foreground">Published</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-600" />
                <div>
                  <p className="text-lg font-bold">{stories.reduce((sum, story) => sum + story.likes, 0)}</p>
                  <p className="text-xs text-muted-foreground">Total Likes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 text-purple-600" />
                <div>
                  <p className="text-lg font-bold">{stories.reduce((sum, story) => sum + story.views, 0)}</p>
                  <p className="text-xs text-muted-foreground">Total Views</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Stories for Review - Visual First Cards */}
        {pendingStories.length > 0 && (
          <Card className="rounded-2xl border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="text-2xl">⏳</div>
                <span>Stories Pending Review</span>
              </CardTitle>
              <CardDescription>Review and approve beneficiary impact stories</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-2 rounded-2xl overflow-hidden bg-white"
                >
                  {/* Full-width image banner at top */}
                  <div className="relative w-full h-48 bg-gray-200">
                    <ImageWithFallback
                      src={story.mediaUrl}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                    {story.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
                          <Play className="h-8 w-8 text-white ml-1" />
                        </div>
                      </div>
                    )}
                    <Badge className="absolute top-3 right-3 bg-yellow-600">
                      ⏳ Pending Review
                    </Badge>
                  </div>

                  <div className="p-4">
                    {/* Author info with avatar */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm">
                        {getInitials(story.beneficiaryName)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">by {story.beneficiaryName}</p>
                        <p className="text-xs text-gray-500">{story.loanId}</p>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg mb-2">{story.title}</h3>
                    <p className="text-gray-600 mb-3">{story.description}</p>
                    
                    <div className="flex gap-2 mb-4">
                      {story.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex gap-2 pt-3 border-t">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApprove(story.id)}
                      >
                        ✅ Approve & Publish
                      </Button>
                      <Button variant="outline" size="sm">
                        Request Changes
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Published Stories - Two Column Grid */}
        <Card className="rounded-2xl border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="text-2xl">✅</div>
              <span>Published Impact Stories</span>
            </CardTitle>
            <CardDescription>Stories available for scheme promotion and transparency reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {approvedStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-2 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-all"
                  whileHover={{ y: -4 }}
                >
                  {/* Full-width image banner at top */}
                  <div className="relative w-full h-40 bg-gray-200">
                    <ImageWithFallback
                      src={story.mediaUrl}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                    {story.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                          <Play className="h-6 w-6 text-white ml-1" />
                        </div>
                      </div>
                    )}
                    <Badge className="absolute top-3 right-3 bg-green-600">
                      ✅ Published
                    </Badge>
                  </div>

                  <div className="p-3">
                    {/* Author info with circular avatar */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs">
                        {getInitials(story.beneficiaryName)}
                      </div>
                      <div>
                        <p className="text-xs font-medium">by {story.beneficiaryName}</p>
                        <p className="text-xs text-gray-500">{story.loanId}</p>
                      </div>
                    </div>

                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{story.title}</h3>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-3">{story.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-2">
                      {story.tags.slice(0, 2).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs px-1.5 py-0">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t mb-2">
                      <span>👁️ {story.views} views</span>
                      <span>❤️ {story.likes} likes</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 h-8 text-xs">
                        <Share2 className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 px-2">
                        📥
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}