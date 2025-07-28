import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import successAnimation from '../assets/success.json';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      name: "Sarah Johnson",
      university: "Harvard University",
      achievement: "Fully Funded CS Program",
      quote: "This platform helped me secure $120,000 in funding",
      delay: 0.1
    },
    {
      id: 2,
      name: "Michael Chen",
      university: "ETH Zurich",
      achievement: "Engineering Scholarship",
      quote: "Found 5 perfect matches in under 10 minutes",
      delay: 0.3
    },
    {
      id: 3,
      name: "Amina Diallo",
      university: "Sorbonne University",
      achievement: "Humanities Grant",
      quote: "The application guidance was invaluable",
      delay: 0.5
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-900"
        >
          Transforming Dreams Into Degrees
        </motion.h2>
        
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="lg:w-1/2">
            <Lottie 
              animationData={successAnimation} 
              loop={true} 
              className="max-w-md mx-auto"
            />
          </div>
          
          <div className="lg:w-1/2 space-y-8">
            {stories.map((story) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: story.delay, duration: 0.5 }}
                className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-600"
              >
                <p className="text-gray-600 italic mb-3">"{story.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{story.name}</h4>
                    <p className="text-sm text-gray-500">{story.achievement} @ {story.university}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;