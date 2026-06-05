'use client';

import { Hero } from '../components/Hero';
import { TrustCards } from '../components/TrustCards';
import { ExportGuide } from '../components/ExportGuide';
import { Analyzer } from '../components/Analyzer';
import { InstallGuide } from '../components/InstallGuide';
import { PrivacyNotice } from '../components/PrivacyNotice';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustCards />
      <ExportGuide />
      <Analyzer />
      <InstallGuide />
      <PrivacyNotice />
    </>
  );
}
