"use client";

import React from "react";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <main className="flex min-h-screen bg-purple-200 text-gray-900">
      
      {/* Sidebar Header */}
      <aside className="w-48 bg-purple-600 shadow-lg p-6 flex flex-col space-y-6">
        <div className="text-2xl font-bold mb-6">My Store</div>
        <nav className="flex flex-col space-y-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <section className="flex-1 flex flex-col items-center justify-start px-6 py-10">
        
        {/* Top Heading */}
        <h1 className="text-4xl font-bold mb-6">Welcome</h1>

        {/* Button */}
        <Link
          href="/contact"
          className="px-6 py-3 bg-yellow-700 text-white rounded-lg shadow hover:bg-blue-700 transition mb-6"
        >
          Start Chat
        </Link>

        {/* Description */}
        <p className="text-lg text-gray-700 max-w-2xl text-center leading-relaxed mb-8">
          This is a simple homepage built with Next.js 15 and Tailwind CSS.  
          You can explore our features, connect with us, and start chatting with our support team anytime you like.
        </p>

        {/* Image Section */}
        <div className="w-72 h-72 rounded-xl overflow-hidden shadow-md border bg-white">
          <img
            src="bashir.jpg"   // 👈 apni image ko public folder me rakh kar yahan path dalen
            alt="Homepage"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
