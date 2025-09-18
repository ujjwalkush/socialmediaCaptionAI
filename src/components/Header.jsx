import React from 'react';
import './CaptionGenerator.css';

// src/components/Header.jsx

export default function Header() {
  return (
    <header className="text-center mb-16">
      <div className="inline-flex items-center gap-3 justify-center">

       <h1 className="inline-block text-5xl md:text-7xl font-extrabold
               bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500
               bg-clip-text text-transparent tracking-tight">
  Marketeer
</h1>

<div aria-hidden="true"
     className="h-1 w-28 mx-auto rounded-full mt-3
                bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500" />

      <p className="mt-6 text-xl md:text-2xl text-slate-300">
        AI-Powered Social Media Caption Generator
      </p>
      <p className="text-sm text-slate-400 mt-2 max-w-2xl mx-auto">
        Transform your social media presence with AI-generated captions that engage, inspire, and convert.
      </p>
      </div>
    </header>
  );
}
