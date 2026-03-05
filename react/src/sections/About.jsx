import AnimatedSection from '../components/AnimatedSection';

const About = () => {
  return (
    <AnimatedSection>
      <div id="about" className="max-w-4xl mx-auto text-center section-anchor">
        <h2 className="text-3xl font-bold sm:text-4xl text-brand-dark">Our Mission</h2>
        <div className="w-24 h-1 bg-brand-red mx-auto mt-4 mb-6"></div>
        <p className="mt-4 text-lg text-gray-700 leading-relaxed">
          The Vietnamese Student Association (VSA) is dedicated to fostering a supportive network for students of Vietnamese heritage and all those interested in Vietnamese culture. We aim to promote cultural awareness, provide professional development opportunities, and engage in community service, creating a vibrant and inclusive environment for all members.
        </p>
      </div>
    </AnimatedSection>
  );
};

export default About;