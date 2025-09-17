'use client';

import Link from "next/link";
import Image from "next/image";
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs';

export default function Header() {
  return (
    <header style={{ 
      position: 'absolute', top: 0, zIndex: 10, 
      backgroundColor: 'white', width: "100%",
      textAlign: "center", 
    }}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Image
            src="/logo.png"
            alt="Pickle Platform Logo"
            width={100}
            height={100}
            className="w-10 h-10"
          />
          <span className="text-2xl font-bold text-green-600">Pickle Platform</span>
        </div>
        <nav className="flex items-center space-x-8">
          <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
            Features
          </Link>
          <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
            Pricing
          </Link>
          <SignedIn>
            <Link 
              href="/dashboard" 
              className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors font-medium"
            >
              Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <SignUpButton mode="modal">
              <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors font-medium">
                Get Started
              </button>
            </SignUpButton>
            <SignInButton mode="modal">
              <button className="text-gray-700 hover:text-green-600 transition-colors">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
        </nav>
      </div>
    </header>
  );
}
