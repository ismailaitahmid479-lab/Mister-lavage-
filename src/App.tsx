/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileVanSection } from './components/MobileVanSection';
import { RouenZoneSection } from './components/RouenZoneSection';
import { ServicesSection, type ClientType } from './components/ServicesSection';
import { VideoShowcase } from './components/VideoShowcase';
import type { VehicleSizeId } from './data/misterLavageData';

export default function App() {
  const [clientType, setClientType] = useState<ClientType>('particulier');
  const [selectedSize, setSelectedSize] = useState<VehicleSizeId>('berline');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('integral');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [city, setCity] = useState<string>('Rouen (76000)');

  const handleToggleOption = (optionId: string) => {
    setSelectedOptions((prev) =>
      prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#061B3A]">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection
          clientType={clientType}
          onClientTypeChange={setClientType}
          selectedSize={selectedSize}
          onSizeChange={setSelectedSize}
          selectedPackageId={selectedPackageId}
          selectedOptions={selectedOptions}
          onSelectPackage={setSelectedPackageId}
          onToggleOption={handleToggleOption}
        />
        <VideoShowcase />
        <MobileVanSection />
        <RouenZoneSection selectedCity={city} onSelectCity={setCity} />
        <BookingSection
          clientType={clientType}
          onClientTypeChange={setClientType}
          selectedSize={selectedSize}
          onSizeChange={setSelectedSize}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          selectedOptions={selectedOptions}
          onToggleOption={handleToggleOption}
          city={city}
          onCityChange={setCity}
        />
      </main>
      <FaqAndFooter />
    </div>
  );
}
