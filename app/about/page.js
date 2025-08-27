import React from "react";
import { CheckCircle } from "lucide-react"; // using lucide-react for icons

const About = () => {
  return (
    <div className="container mx-auto px-6 md:px-12 py-8 text-white">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mb-4">
          About WexFord
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
          WexFord is a crowdfunding platform designed for creators to fund their
          projects with the support of their fans. It&apos;s a space where your
          audience can directly contribute to your creative journey by buying
          you a coffee ☕.
        </p>
      </div>

      {/* How It Works */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex items-center bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md hover:scale-[1.02] transition">
            <img
              className="w-20 h-20 rounded-full mr-6 border border-white/20"
              src="/group.gif"
              alt="Fans Want to Collaborate"
            />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Get Your Fans to Collaborate With You
              </h3>
              <p className="text-gray-300">
                Your fans are enthusiastic about collaborating with you on your
                projects.
              </p>
            </div>
          </div>
          <div className="flex items-center bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md hover:scale-[1.02] transition">
            <img
              className="w-20 h-20 rounded-full mr-6 border border-white/20"
              src="/coin.gif"
              alt="Support Through Coffee"
            />
            <div>
              <h3 className="text-xl font-semibold mb-2">
                Support Through Coffee
              </h3>
              <p className="text-gray-300">
                Receive direct contributions from your fans through coffee
                purchases, fueling your projects.
              </p>
            </div>
          </div>
        </div>
      </section>

   {/* Group sections in pairs side-by-side */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
  {[
    { title: "Benefits for Creators", items: [
      "Direct financial support from your fanbase",
      "Engage with your fans on a personal level",
      "Access to a platform tailored for creative projects",
    ]},
    { title: "Benefits for Fans", items: [
      "Directly contribute to the success of your favorite creators",
      "Exclusive rewards and perks for supporting creators",
      "Be part of the creative process and connect with creators",
    ]},
    { title: "Benefits of Collaboration", items: [
      "Unlock new opportunities through collaboration",
      "Expand your network and audience",
      "Combine skills and resources for innovation",
    ]},
    { title: "Community Engagement", items: [
      "Interact with a supportive community",
      "Receive feedback and encouragement from peers",
      "Join discussions and events around your interests",
    ]},
    { title: "Recognition and Exposure", items: [
      "Showcase your work globally",
      "Feature in promotional materials",
      "Build your portfolio and credibility",
    ]},
    { title: "Supportive Community", items: [
      "Join a diverse and inclusive network",
      "Find inspiration from fellow members",
      "Collaborate and share resources",
    ]},
  ].map((section, i) => (
    <section key={i} className="bg-white/5 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
        {section.title}
      </h2>
      <ul className="space-y-4">
        {section.items.map((item, idx) => (
          <li key={idx} className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
            <span className="text-gray-300">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  ))}
</div>


    </div>
  );
};

export default About;

export const metadata = {
  title: "About - WexFord",
};
