'use client';

import Image from "next/image";
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-start">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_image.png"
          alt="Pickleball players in action"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight">
            <span className="block">MANAGE YOUR</span>
            <span className="block">PICKLEBALL</span>
            <span className="block">TOURNAMENT</span>
            <span className="block text-green-400">LIKE NEVER BEFORE</span>
          </h1>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg">
                  CREATE TOURNAMENT
                </button>
              </SignUpButton>
              <SignUpButton mode="modal">
                <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg">
                  JOIN TOURNAMENT
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link 
                href="/dashboard"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg text-center"
              >
                CREATE TOURNAMENT
              </Link>
              <Link 
                href="/dashboard"
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg text-center"
              >
                JOIN TOURNAMENT
              </Link>
            </SignedIn>
          </div>
        </div>
      </div>
    </section>
  );
}
