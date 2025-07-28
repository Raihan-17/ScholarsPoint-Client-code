import React from 'react';
import { Fade, Zoom } from 'react-awesome-reveal';
import { Tooltip as ReactTooltip } from 'react-tooltip'; 

const PrepHub = () => {
  const resources = [
    {
      title: "Essay Masterclass",
      icon: "📝",
      tip: "Learn to write winning scholarship essays"
    },
    {
      title: "Interview Simulator",
      icon: "🎤",
      tip: "Practice with AI-powered mock interviews"
    },
    {
      title: "Document Checklist",
      icon: "✅",
      tip: "Never miss required documents again"
    },
    {
      title: "Deadline Tracker",
      icon: "⏰",
      tip: "Get personalized deadline reminders"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <Fade direction="up" triggerOnce>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Your Application Success Toolkit
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Everything you need to prepare winning applications in one place
          </p>
        </Fade>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {resources.map((resource, index) => (
            <Zoom key={index} delay={index * 100} triggerOnce>
              <div 
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center cursor-pointer"
                data-tip={resource.tip}
              >
                <div className="text-4xl mb-3">{resource.icon}</div>
                <h3 className="font-semibold text-lg">{resource.title}</h3>
                <ReactTooltip effect="solid" place="bottom"/>
              </div>
            </Zoom>
          ))}
        </div>

   <Fade delay={500} triggerOnce>
  <div className="mt-16 rounded-xl p-8 text-white text-center 
      bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800
      shadow-lg hover:shadow-xl transition-shadow duration-300">
    <h3 className="text-2xl font-bold mb-3">Need Personalized Help?</h3>
    <p className="mb-6 max-w-2xl mx-auto">
      Our admission experts can review your materials and provide 1-on-1 guidance
    </p>
    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold 
        hover:bg-gray-100 transition-all duration-300 hover:scale-105
        shadow-md hover:shadow-lg">
      Connect With an Advisor
    </button>
  </div>
</Fade>
      </div>
    </section>
  );
};

export default PrepHub;