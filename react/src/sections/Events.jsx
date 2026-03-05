import AnimatedSection from '../components/AnimatedSection';
import SignupForm from '../components/SignupForm';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Gala Night 2025: Lăng Kính',
    date: 'April 5, 2025',
    time: '6:00 PM - 11:00 PM',
    location: 'Shaw Centre, Ottawa',
    description: 'Join us for our biggest annual formal Gala! Celebrate Vietnamese culture with formal attire, a full-course authentic meal, and incredible performances.',
    color: 'from-brand-green to-teal-400'
  },
  {
    title: 'Phở Night',
    date: 'March 15, 2025',
    time: '5:00 PM - 8:00 PM',
    location: 'uOttawa UCU Terminus',
    description: 'Nothing beats a warm bowl of Phở in the Ottawa winter. Come grab a bowl, socialize with friends, and enjoy the cozy atmosphere.',
    color: 'from-brand-red to-orange-500'
  },
  {
    title: 'Halloween Pub Night',
    date: 'October 27, 2024',
    time: '9:00 PM - 2:00 AM',
    location: 'The Show, Ottawa',
    description: 'Dress up in your best costumes and vibe out all night! Expect special drink deals, contests, and amazing music.',
    color: 'from-brand-gold to-yellow-400'
  },
];

const Events = () => {
  return (
    <AnimatedSection>
      <div id="events" className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1 bg-brand-green/10 text-brand-green font-bold rounded-full">
            What's Happening
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark">Upcoming Events</h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Join us for cultural celebrations, social gatherings, workshops, and more. There's always something exciting going on!
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-24">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, type: "spring" }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl p-8 border-playful flex flex-col h-full z-10"
            >
              {/* Decorative gradient blur on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300 -z-10`}></div>

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${event.color} flex items-center justify-center text-white mb-6 shadow-md transform group-hover:rotate-12 transition-transform duration-300`}>
                <Calendar size={28} />
              </div>

              <h3 className="text-2xl font-black text-brand-dark mb-2 leading-tight">{event.title}</h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm font-bold text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-brand-red mr-2"></span>
                  {event.date} • {event.time}
                </div>
                <div className="flex items-center text-sm text-gray-500 font-medium">
                  <MapPin size={16} className="mr-2 text-brand-dark" />
                  {event.location}
                </div>
              </div>

              <p className="text-gray-600 mb-8 flex-grow">{event.description}</p>

              <button className="mt-auto flex items-center justify-between w-full bg-gray-50 hover:bg-brand-dark hover:text-white text-brand-dark font-bold py-3 px-6 rounded-xl border border-gray-200 transition-all duration-300 group/btn">
                <span>Save a Spot</span>
                <ArrowRight size={20} className="transform group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Dedicated Registration Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-brand-gold/10 rounded-[3rem] p-8 md:p-12 relative overflow-hidden border-2 border-brand-gold/20"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h3 className="text-3xl font-black text-brand-dark mb-4">Ready to join the fun?</h3>
              <p className="text-gray-700 mb-6">
                RSVP for our upcoming flagship events now. Spots fill up fast, so make sure you secure your ticket early!
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center font-bold text-brand-dark">
                  <span className="w-6 h-6 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center mr-3">✓</span>
                  Priority Access
                </li>
                <li className="flex items-center font-bold text-brand-dark">
                  <span className="w-6 h-6 rounded-full bg-brand-red/20 text-brand-red flex items-center justify-center mr-3">✓</span>
                  Exclusive Merch
                </li>
              </ul>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-2xl transform translate-x-2 translate-y-2 border-playful bg-zinc-100"></div>
              <div className="relative bg-white rounded-2xl border-playful shadow-playful overflow-hidden">
                <SignupForm />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default Events;