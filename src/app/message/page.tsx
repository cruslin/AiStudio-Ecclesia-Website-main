'use client';

import { motion } from 'motion/react';
import { Play, Share2, Download, MessageSquare, Clock, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function LatestMessage() {
  return (
    <div className="pt-32 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <AspectRatio ratio={16 / 9} className="bg-black rounded-3xl overflow-hidden shadow-2xl mb-8">
                <img 
                  src="https://picsum.photos/seed/sermon/1200/675" 
                  alt="Sermon Thumbnail" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" className="w-20 h-20 rounded-full bg-white text-black hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </Button>
                </div>
              </AspectRatio>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge className="bg-primary text-white">Latest Message</Badge>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>October 5, 2024</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>45 mins</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">The Power of a Renewed Mind</h1>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100">
                  <img src="https://i.pravatar.cc/100?img=12" alt="Speaker" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold">Pastor John Doe</p>
                  <p className="text-sm text-gray-500">Lead Pastor, Ecclesia Embassy</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                <Button className="rounded-full px-6"><Download className="mr-2 w-4 h-4" /> Download Audio</Button>
                <Button variant="outline" className="rounded-full px-6"><Share2 className="mr-2 w-4 h-4" /> Share Message</Button>
                <Button variant="outline" className="rounded-full px-6"><MessageSquare className="mr-2 w-4 h-4" /> Study Guide</Button>
              </div>

              <Separator className="mb-8" />

              <div className="prose prose-lg max-w-none text-gray-600">
                <h3 className="text-black font-bold text-2xl mb-4">About this Message</h3>
                <p>
                  In this transformative message, we explore how aligning our thoughts with God's truth can change the trajectory of our lives. Discover the keys to mental and spiritual freedom.
                </p>
                <p>
                  We often find ourselves trapped in patterns of thinking that don't serve our higher purpose. This sermon breaks down the biblical principles of renewal and how to practically apply them every day.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-6">Recent Messages</h3>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                      <img src={`https://picsum.photos/seed/msg${i}/200/150`} alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors">Walking in Divine Purpose: Part {i}</h4>
                      <p className="text-xs text-gray-400 mt-1">Sept {20-i}, 2024</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="link" className="mt-6 p-0 h-auto text-primary font-bold">View All Messages <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </div>

            <div className="p-8 bg-gray-50 rounded-3xl">
              <h3 className="text-xl font-bold mb-4">Subscribe to Podcast</h3>
              <p className="text-gray-500 text-sm mb-6">Take the word with you wherever you go. Subscribe on your favorite platform.</p>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start rounded-xl py-6 border-gray-200">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Apple_Podcasts_Logo.svg" className="w-6 h-6 mr-3" alt="Apple" /> Apple Podcasts
                </Button>
                <Button variant="outline" className="w-full justify-start rounded-xl py-6 border-gray-200">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" className="w-6 h-6 mr-3" alt="Spotify" /> Spotify
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
