import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Image, Phone, Mail } from "lucide-react";

export default function PhotographyWebsite() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-black text-white p-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Camera /> Nayan Photography
        </h1>
        <nav className="space-x-4">
          <a href="#home" className="hover:text-gray-300">হোম</a>
          <a href="#portfolio" className="hover:text-gray-300">পোর্টফোলিও</a>
          <a href="#services" className="hover:text-gray-300">সার্ভিস</a>
          <a href="#contact" className="hover:text-gray-300">যোগাযোগ</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="text-center py-20 bg-white">
        <h2 className="text-4xl font-bold mb-4">আপনার বিশেষ মুহূর্ত ধরে রাখি</h2>
        <p className="text-lg mb-6">Wedding | Event | Portrait | Outdoor Shoot</p>
        <Button className="text-lg">বুকিং করুন</Button>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="p-10">
        <h2 className="text-3xl font-bold text-center mb-8">আমার কাজ</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Card key={item} className="rounded-2xl shadow-lg overflow-hidden">
              <img
                src={`https://source.unsplash.com/400x300/?photography,${item}`}
                alt="portfolio"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-4">
                <p className="text-center">ফটোগ্রাফি নমুনা {item}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white p-10">
        <h2 className="text-3xl font-bold text-center mb-8">আমার সার্ভিস</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <Card className="p-6">
            <Image className="mx-auto mb-3" />
            <h3 className="font-bold text-xl">বিয়ে ফটোগ্রাফি</h3>
            <p>Wedding এবং রিসেপশন কভারেজ</p>
          </Card>

          <Card className="p-6">
            <Camera className="mx-auto mb-3" />
            <h3 className="font-bold text-xl">ইভেন্ট কভারেজ</h3>
            <p>Birthday, Party এবং অন্যান্য অনুষ্ঠান</p>
          </Card>

          <Card className="p-6">
            <Image className="mx-auto mb-3" />
            <h3 className="font-bold text-xl">পোর্ট্রেট শুট</h3>
            <p>স্টুডিও ও আউটডোর শুট</p>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-10">
        <h2 className="text-3xl font-bold text-center mb-8">যোগাযোগ করুন</h2>
        <div className="max-w-xl mx-auto text-center space-y-4">
          <p className="flex justify-center gap-2 items-center">
            <Phone /> +91 00000 00000
          </p>
          <p className="flex justify-center gap-2 items-center">
            <Mail /> example@email.com
          </p>
          <Button>কল করুন</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-4">
        <p>© 2026 Nayan Photography. All rights reserved.</p>
      </footer>
    </div>
  );
}
