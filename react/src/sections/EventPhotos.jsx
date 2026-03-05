import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { motion } from 'framer-motion';

const photos = [
    "/images/gala.png",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop",
    "/images/pho.png",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop",
];

const EventPhotos = () => {
    return (
        <AnimatedSection>
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-4">Past Memories</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">Relieve the best moments from our past events and gatherings.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={index}
                            className="relative aspect-square overflow-hidden rounded-2xl border-playful"
                            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                            transition={{ type: "spring", bounce: 0.3 }}
                        >
                            <img
                                src={photo}
                                alt={`VSA Event ${index + 1}`}
                                className="object-cover w-full h-full hover:opacity-90 transition-opacity"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default EventPhotos;
