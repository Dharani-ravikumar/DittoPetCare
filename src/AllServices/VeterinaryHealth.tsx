
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Syringe,
  Stethoscope,
  Activity,
  PawPrint,
  Sparkles,
  Heart,
  Eye,
  Scissors,
  Home,
  Salad,
  CheckCircle2,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const veterinaryServices = [
  {
    title: "General Health Checkups",
    description:
      "Regular physical examinations to monitor your pet's overall health, identify concerns and support a healthy lifestyle.",
    icon: Stethoscope,
    image: "/images/services/veterinary/2.jpeg",
  },
  {
    title: "Vaccination Services",
    description:
      "Essential vaccinations to help protect dogs and cats against common infectious diseases based on veterinary recommendations.",
    icon: Syringe,
    image: "/images/services/veterinary/3.jpeg",
  },
  {
    title: "Dental Health Checkups",
    description:
      "Oral examinations to check teeth and gums, identify dental concerns and maintain your pet's oral health.",
    icon: HeartPulse,
    image: "/images/services/veterinary/4.jpeg",
  },
  {
    title: "Eye & Ear Checkups",
    description:
      "Routine examinations to identify signs of eye irritation, ear infections and other common health concerns.",
    icon: Eye,
    image: "/images/services/veterinary/5.jpeg",
  },
  {
    title: "Health Monitoring",
    description:
      "Regular monitoring of weight, temperature, activity and other important health indicators.",
    icon: Activity,
    image: "/images/services/veterinary/6.jpeg",
  },
  {
    title: "Emergency Veterinary Support",
    description:
      "Guidance to help you find appropriate veterinary assistance when your pet needs urgent medical attention.",
    icon: Heart,
    image: "/images/services/veterinary/7.jpeg",
  },
];

const categories = [
  {
    title: "Grooming & Styling",
    href: "/service/grooming-hygiene",
    icon: Scissors,
  },
  {
    title: "Nutrition & Pet Spa",
    href: "/service/nutrition-pet-spa",
    icon: Salad,
  },
  {
    title: "Boarding & Training",
    href: "/service/BoardingTraining",
    icon: Home,
  },
  {
    title: "Veterinary & Health",
    href: "/service/veterinary-health",
    icon: Stethoscope,
    active: true,
  },
];

export default function VeterinaryHealthPage() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#FAF7EE] text-[#244B49]">

        {/* HERO SECTION */}
        <section className="px-4 pb-7 pt-4 sm:px-7 sm:pb-9 sm:pt-5 lg:px-12">
          <div className="ml-0 grid max-w-6xl items-center gap-5 lg:grid-cols-[1.05fr_0.75fr] lg:gap-10">

            {/* HERO TEXT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-2 mt-5 inline-flex items-center gap-2 rounded-full border border-[#DCE9E5] bg-white px-3 py-1">
                <PawPrint size={12} className="text-[#287C78]" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#287C78]">
                  Veterinary & Health
                </span>
              </div>

              <h1 className="max-w-xl text-[20px] font-bold leading-[1.12] tracking-tight sm:text-3xl lg:text-[43px]">
                Healthy Pets,
                <span className="block text-[#287C78]">
                  Happier Lives.
                </span>
              </h1>

              <p className="mt-2 max-w-md text-[11px] leading-5 text-[#526D68] sm:text-xs sm:leading-6">
                Your pet's health means everything. From regular health
                checkups to vaccinations and preventive care, we are here
                to support your furry friend's wellbeing at every stage.
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="#veterinary-services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B8D9D1] px-4 py-2 text-[10px] font-semibold text-[#287C78] transition hover:bg-[#DDEFEA] sm:text-xs"
                >
                  Explore Services
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[9px] font-medium text-[#526D68] sm:text-[10px]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-[#287C78]" />
                  Expert Attention
                </span>

                <span className="flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-[#287C78]" />
                  Preventive Care
                </span>

                <span className="flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-[#287C78]" />
                  Loving Support
                </span>
              </div>
            </motion.div>

            {/* HERO IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="mx-auto w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[340px]"
            >
              <div className="relative">
                <div className="overflow-hidden rounded-[22px] border-4 border-white shadow-lg">
                  <img
                    src="/images/services/veterinary/1.jpeg"
                    alt="Veterinarian caring for a dog"
                    className="h-[155px] w-full object-cover sm:h-[195px] lg:h-[220px]"
                  />
                </div>

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-3 -left-3 flex items-center gap-2 rounded-xl border border-[#DCE9E5] bg-white px-3 py-2 shadow-md"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DDEFEA] text-[#287C78]">
                    <Heart size={13} fill="currentColor" />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold text-[#244B49]">
                      Healthy & Happy
                    </p>
                    <p className="text-[8px] text-[#526D68]">
                      Every paw matters
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CATEGORY CARDS */}
        <section className="px-4 pb-6 sm:px-7 lg:px-12">
          <div className="ml-0 grid max-w-6xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    href={category.href}
                    className={`flex min-h-[43px] items-center justify-center gap-1.5 rounded-lg border px-2 py-2 transition duration-300 sm:min-h-[48px] sm:rounded-xl ${
                      category.active
                        ? "border-[#287C78] bg-[#287C78] text-white shadow-sm"
                        : "border-[#DCE9E5] bg-white text-[#244B49] hover:border-[#287C78] hover:bg-[#DDEFEA]"
                    }`}
                  >
                    <Icon
                      size={13}
                      className={
                        category.active
                          ? "shrink-0 text-white"
                          : "shrink-0 text-[#287C78]"
                      }
                    />

                    <span className="text-[9px] font-semibold leading-3 sm:text-[10px]">
                      {category.title}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* VETERINARY SERVICES */}
        <section
          id="veterinary-services"
          className="scroll-mt-24 px-4 pb-12 sm:px-7 lg:px-12 lg:pb-16"
        >
          <div className="ml-0 max-w-6xl">

            {/* SECTION HEADING */}
            <div className="mb-5">
              <div className="mb-1.5 flex items-center gap-1.5 text-[#287C78]">
                <Sparkles size={13} />

                <span className="text-[9px] font-bold uppercase tracking-[0.16em] sm:text-[10px]">
                  Our Veterinary Services
                </span>
              </div>

              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                Complete Care for Your Pet's Health.
              </h2>

              <p className="mt-1 max-w-lg text-[10px] leading-5 text-[#526D68] sm:text-xs">
                From routine health checkups to preventive treatments,
                explore our services designed to support your pet's
                health and happiness.
              </p>
            </div>

            {/* SERVICE CARDS */}
            <motion.div
              layout
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {veterinaryServices.map((service, index) => {
                  const ServiceIcon = service.icon;
                  const isActive = activeCard === service.title;

                  return (
                    <motion.div
                      layout
                      key={service.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.03,
                      }}
                    >
                      <Link
                        href={`/booking?service=${encodeURIComponent(
                          `Veterinary & Health - ${service.title}`
                        )}`}
                        onClick={(event) => {
                          if (!isActive) {
                            event.preventDefault();
                            setActiveCard(service.title);
                          }
                        }}
                        className="group relative block min-h-[205px] overflow-hidden rounded-[17px] border border-[#DCE9E5] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[215px]"
                      >
                        <div className="relative z-10 flex h-full flex-col">

                          {/* ICON AND CATEGORY */}
                          <div className="mb-3 flex items-center justify-between">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DDEFEA] text-[#287C78] transition group-hover:bg-white/20 group-hover:text-white">
                              <ServiceIcon size={15} />
                            </div>

                            <span className="rounded-full bg-[#DDEFEA] px-2.5 py-1 text-[8px] font-semibold text-[#287C78] transition group-hover:bg-white/20 group-hover:text-white">
                              Veterinary Care
                            </span>
                          </div>

                          {/* TITLE */}
                          <h3 className="text-sm font-bold text-[#244B49] transition group-hover:text-white">
                            {service.title}
                          </h3>

                          {/* DESCRIPTION */}
                          <p className="mt-1.5 text-[10px] leading-5 text-[#526D68] transition group-hover:text-white/90">
                            {service.description}
                          </p>

                          {/* ACTION */}
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[9px] font-bold text-[#287C78] transition group-hover:text-white">
                              {isActive
                                ? "Book this service"
                                : "Explore service"}
                            </span>

                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DDEFEA] text-[#287C78] transition group-hover:bg-white">
                              <ArrowUpRight size={13} />
                            </span>
                          </div>
                        </div>

                        {/* IMAGE OVERLAY */}
                        <div
                          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ${
                            isActive
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#163F3C]/95 via-[#163F3C]/65 to-[#163F3C]/25" />
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="px-4 pb-10 sm:px-7 lg:px-12 lg:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="ml-0 flex max-w-6xl flex-col items-center justify-between gap-3 rounded-[20px] bg-[#244B49] px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left"
          >
            <div>
              <div className="mb-1 flex items-center justify-center gap-1.5 text-[#B8D9D1] sm:justify-start">
                <PawPrint size={13} />

                <span className="text-[9px] font-bold uppercase tracking-[0.15em]">
                  A Little Extra Love
                </span>
              </div>

              <h2 className="text-lg font-bold text-white sm:text-xl">
                Your Pet's Health Comes First.
              </h2>

              <p className="mt-1 text-[10px] leading-5 text-white/70 sm:text-xs">
                Give your furry friend the attention and healthcare they deserve.
              </p>
            </div>

            <Link
              href="/booking?service=Veterinary%20%26%20Health"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#B8D9D1] px-4 py-2.5 text-[10px] font-bold text-[#244B49] transition hover:bg-white sm:text-xs"
            >
              Book Your Visit
              <ArrowRight size={13} />
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
