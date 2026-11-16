import React from 'react';
import Image from 'next/image';

export function SchoolCrest({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <Image
        src="/logo.png"
        alt="பு/உடப்பு தமிழ் மகா வித்தியாலயம் - P/Udappu Tamil Maha Vidyalayam Logo"
        width={96}
        height={96}
        priority
        className="w-full h-full object-contain drop-shadow-md"
      />
    </div>
  );
}
