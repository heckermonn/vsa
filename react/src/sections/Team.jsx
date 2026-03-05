// src/sections/Team.jsx
import AnimatedSection from '../components/AnimatedSection';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const teamMembers = [
  {
    name: 'Kathy Nguyen',
    role: 'Co-President',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
    color: 'bg-brand-red',
    bio: 'Oversees all operations across uOttawa and Carleton chapters.'
  },
  {
    name: 'Minh Tran',
    role: 'Co-President',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400',
    color: 'bg-brand-gold',
    bio: 'Passionate about connecting students through cultural events.'
  },
  {
    name: 'Jackie Pham',
    role: 'VP Internal',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400',
    color: 'bg-brand-green',
    bio: 'Ensures the exec team has what they need to succeed.'
  },
];

const Team = () => {
  return (
    <AnimatedSection>
      <div id="team" className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1 bg-brand-red/10 text-brand-red font-bold rounded-full">
            Our Core Members
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark">Meet the Execs</h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            The passionate leaders dedicating their time to building the best Vietnamese student community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, type: 'spring', bounce: 0.4 }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
              className="relative group cursor-pointer"
            >
              {/* Colorful backdrop shadow that appears on hover */}
              <div className={`absolute inset-0 ${member.color} rounded-3xl translate-y-2 translate-x-2 border-playful group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300 -z-10`}></div>

              <div className="bg-white rounded-3xl p-6 border-playful h-full flex flex-col items-center text-center">
                <div className="relative mb-6">
                  {/* Decorative dashed circle behind image */}
                  <div className={`absolute inset-0 border-2 border-dashed border-gray-300 rounded-full scale-110 group-hover:scale-125 group-hover:rotate-45 transition-all duration-500`}></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-md relative z-10"
                  />

                  {/* Floating role badge */}
                  <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 ${member.color} text-white text-sm font-bold px-4 py-1 rounded-full whitespace-nowrap z-20 shadow-sm border border-black/10`}>
                    {member.role}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-brand-dark mt-4">{member.name}</h3>

                {/* Expandable bio snippet on hover */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <p className="text-gray-500 text-sm mt-3 pt-3 border-t border-gray-100">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Team;