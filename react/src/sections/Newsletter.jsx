import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify({ email, type: 'newsletter' }),
                headers: { 'Content-Type': 'application/json' },
            });
            const result = await response.json();
            if (result.result === 'success') {
                setStatus('success');
                setEmail('');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <AnimatedSection>
            <div className="max-w-4xl mx-auto px-4">
                <div className="glass-panel p-8 md:p-12 text-center relative overflow-hidden">
                    {/* Decorative background blob */}
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-brand-gold rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-brand-red rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black mb-4">Stay in the loop! 💌</h2>
                        <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                            Join our newsletter to get the latest updates on VSA events, cultural workshops, and student socials.
                        </p>

                        <form onSubmit={handleSubmit} className="max-w-md mx-auto relative group">
                            <div className="flex bg-white rounded-full p-2 border-playful group-hover:shadow-playful-hover transition-all duration-300">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your.email@example.com"
                                    required
                                    className="flex-1 px-4 py-2 bg-transparent outline-none text-brand-dark placeholder-gray-400"
                                    disabled={status === 'loading' || status === 'success'}
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    disabled={status === 'loading' || status === 'success'}
                                    className="bg-brand-red text-white p-3 rounded-full hover:bg-brand-red/90 transition-colors disabled:opacity-50 flex items-center justify-center"
                                >
                                    {status === 'success' ? <CheckCircle2 size={24} /> : <Send size={24} />}
                                </motion.button>
                            </div>

                            {status === 'success' && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute -bottom-8 left-0 right-0 text-brand-green font-medium text-sm"
                                >
                                    Awesome! You're on the list. 🎉
                                </motion.p>
                            )}
                            {status === 'error' && (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute -bottom-8 left-0 right-0 text-brand-red font-medium text-sm"
                                >
                                    Oops! Something went wrong. Try again.
                                </motion.p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default Newsletter;
