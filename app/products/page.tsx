import Container from "@/components/ui/container";
import Image from "next/image";
import { GraduationCap, Pill } from "lucide-react";
import RedirectButton from "@/components/ui/redirectButton";

export const metadata = {
  title: "Products | Cod Vista Digital Solutions",
  description:
    "Explore our internally developed digital products and platforms designed to solve real-world problems.",
  metadataBase: new URL("https://www.codvista.com/products"),
};

const ProductsPage = () => {
  return (
    <Container>
      <div className="py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">Our Products</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-16">
          Beyond our premium services, we build robust, scalable products that transform how organizations and businesses operate.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* FeeEase Card */}
          <div className="text-left bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center mb-6">
                <GraduationCap className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">FeeEase</h2>
              <p className="text-gray-400 mb-6 text-lg">
                A school fee management system for modern educational institutions. Schools generate fees and track invoices for every student, and parents receive fee receipts and reminders directly on WhatsApp. Staff and parents sign in with a secure OTP, and each student's academic and financial history is available at a glance. Each school runs on its own deployment with its own database, branding and fee structure, so school groups can manage several institutions on one platform.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm border border-blue-500/20">EdTech</span>
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm border border-green-500/20">FinTech</span>
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm border border-purple-500/20">SaaS</span>
              </div>
              <div className="rounded-xl overflow-hidden mb-8 border border-white/10">
                <Image
                  src="https://s3.feeease.com/blogs-media/blogs/uploads/1796280024815-Best-School-Fee-Management-Software-in-India.webp"
                  alt="FeeEase Preview"
                  width={600}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <RedirectButton text="Live Demo" url="https://try.feeease.com" />
              <RedirectButton text="View Details" url="/products/feeease" />
            </div>
          </div>

          {/* Kemisto Card */}
          <div className="text-left bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 rounded-xl bg-emerald-600 flex items-center justify-center mb-6">
                <Pill className="text-white" size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Kemisto</h2>
              <p className="text-gray-400 mb-6 text-lg">
                A website and business workspace for Indian medical stores. Pharmacies publish their own mobile-friendly site with live medicine availability, store details, licence and pharmacist information, and a branded QR display for the counter. Stock can be added by hand or imported from a CSV report, with separate branches and staff roles.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm border border-emerald-500/20">Healthcare</span>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm border border-blue-500/20">Retail</span>
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm border border-purple-500/20">SaaS</span>
              </div>
              <div className="rounded-xl overflow-hidden mb-8 border border-white/10">
                <Image
                  src="https://kemisto.com/pharmacy-front-review.webp"
                  alt="Kemisto Preview"
                  width={600}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <RedirectButton text="Visit Kemisto" url="https://kemisto.com" />
            </div>
          </div>

        </div>
      </div>
    </Container>
  );
};

export default ProductsPage;
