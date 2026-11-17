'use client';

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import './studio.css';

export default function AdminStudioPage() {
  return (
    <div className="fixed inset-0 z-50 bg-white">
      <NextStudio config={config} />
    </div>
  );
}
 
