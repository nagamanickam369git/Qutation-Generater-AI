import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="py-20 px-8 flex flex-col items-center text-center">
       <h1 className="text-6xl font-black text-slate-900 tracking-tighter uppercase leading-[0.8] mb-6">
         Hardware <br/> <span className="text-teal-600 underline decoration-teal-200 underline-offset-8 font-serif lowercase italic tracking-normal">Intelligence</span>
       </h1>
       <p className="text-slate-500 max-w-2xl text-lg font-medium leading-relaxed">
         Flagship inventory with instant AI-powered quotation generation for your business requirements.
       </p>
    </header>
  );
};

export default Hero;
