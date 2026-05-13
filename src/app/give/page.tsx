'use client';

import { motion } from 'motion/react';
import { Heart, Landmark, Smartphone, Globe, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Give() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">GIVE / SOW</h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Your generosity enables us to reach more people with the message of hope and to serve our community in meaningful ways.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: 'Online Giving',
            description: 'Fast and secure giving through our online portal.',
            icon: Globe,
            action: 'Give Online',
          },
          {
            title: 'Bank Transfer',
            description: 'Direct deposit into our ministry bank accounts.',
            icon: Landmark,
            action: 'View Details',
          },
          {
            title: 'Mobile Money',
            description: 'Give conveniently using your mobile wallet.',
            icon: Smartphone,
            action: 'Pay via Mobile',
          },
        ].map((method, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.3 }}
          >
            <Card className="h-full border-2 border-gray-50 hover:border-black transition-all duration-300 group">
              <CardContent className="p-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-3xl bg-gray-50 flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-colors">
                  <method.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{method.title}</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">{method.description}</p>
                <Button className="w-full py-6 rounded-xl text-lg group-hover:scale-[1.02] transition-transform">
                  {method.action} <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto mt-24 p-12 bg-black text-white rounded-[3rem] text-center">
        <Heart className="w-12 h-12 text-primary mx-auto mb-6 fill-current" />
        <h2 className="text-3xl font-bold mb-6">"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."</h2>
        <p className="text-gray-400">2 Corinthians 9:7</p>
      </div>
    </div>
  );
}
