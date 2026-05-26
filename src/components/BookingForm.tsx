'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../context/BookingContext';
import servicesData from '../data/services.json';
import CalendarPlaceholder from './CalendarPlaceholder';
import { User, Calendar, MapPin, Sparkles, CheckCircle2, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/branding';

export default function BookingForm() {
  const {
    booking,
    updateBooking,
    submitBooking,
    isSubmitting,
    submitSuccess,
    resetBooking,
  } = useBooking();

  const [step, setStep] = useState(1);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const errors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!booking.name.trim()) errors.name = 'Name is required';
      if (!booking.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(booking.email)) {
        errors.email = 'Please enter a valid email address';
      }
      if (!booking.phone.trim()) errors.phone = 'Phone number is required';
    } else if (currentStep === 2) {
      if (!booking.date) errors.date = 'Please select a date from the calendar';
      if (!booking.selectedPackage) errors.selectedPackage = 'Please select a base service package';
    } else if (currentStep === 3) {
      if (!booking.location.trim()) errors.location = 'Event location is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleAddonClick = (addonName: string) => {
    const exists = booking.selectedAddons.includes(addonName);
    const updated = exists
      ? booking.selectedAddons.filter((name) => name !== addonName)
      : [...booking.selectedAddons, addonName];
    updateBooking({ selectedAddons: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(3)) {
      const success = await submitBooking();
      if (success) {
        setStep(5); // Success step
      }
    }
  };

  const getPackagePrice = (pkgId: string) => {
    const pkg = servicesData.packages.find((p) => p.id === pkgId);
    return pkg ? pkg.price : '$0';
  };

  const getAddonsTotal = () => {
    // Estimator helper (mock pricing calculations)
    let total = 0;
    booking.selectedAddons.forEach((addonName) => {
      const addon = servicesData.addons.find((a) => a.name === addonName);
      if (addon) {
        if (addon.price.includes('$175')) {
          total += 175 * Math.max(1, booking.guestsCount - 1);
        } else if (addon.price.includes('$75')) {
          total += 75;
        } else if (addon.price.includes('$150')) {
          total += 150; // assuming 1 hr baseline
        } else if (addon.price.includes('$50')) {
          total += 50;
        }
      }
    });
    return total;
  };

  const getPackageNumericPrice = (pkgId: string) => {
    const priceStr = getPackagePrice(pkgId).replace('$', '');
    return parseInt(priceStr) || 0;
  };

  const getEstimatedTotal = () => {
    const base = getPackageNumericPrice(booking.selectedPackage);
    const addons = getAddonsTotal();
    return base + addons;
  };

  // Step Slide Animation Variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  if (submitSuccess) {
    return (
      <div className="bg-cream border border-charcoal/10 p-8 md:p-12 text-center max-w-2xl mx-auto flex flex-col items-center space-y-6 shadow-sm">
        <CheckCircle2 className="w-16 h-16 text-rosegold" />
        <h2 className="font-serif text-3xl text-charcoal">Consultation Requested</h2>
        <p className="text-sm text-muted-grey font-sans max-w-md leading-relaxed">
          Thank you for requesting a session, <span className="font-semibold text-charcoal">{booking.name}</span>. A detailed estimate and confirmation draft has been sent to <span className="font-semibold text-charcoal">{booking.email}</span>. {BRAND_CONFIG.artistName.split(' ')[0]} will review your details for <span className="font-semibold text-charcoal">{booking.date}</span> and contact you shortly.
        </p>
        <button
          onClick={() => {
            resetBooking();
            setStep(1);
          }}
          className="bg-charcoal text-cream px-8 py-3 text-xs tracking-widest uppercase hover:bg-rosegold hover:text-charcoal transition-colors rounded-none"
        >
          Book Another Date
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-cream border border-charcoal/10 p-6 md:p-10 shadow-sm relative">
      {/* Progress Bar */}
      <div className="w-full h-[1.5px] bg-charcoal/10 absolute top-0 left-0">
        <div
          className="h-full bg-rosegold transition-all duration-500 ease-out"
          style={{ width: `${(step / 4) * 100}%` }}
        />
      </div>

      {/* Step Numbers Indicator */}
      <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-muted-grey mb-8 font-medium">
        <span className={step === 1 ? 'text-rosegold font-bold' : ''}>01. Artist & Details</span>
        <span className={step === 2 ? 'text-rosegold font-bold' : ''}>02. Vibe & Service</span>
        <span className={step === 3 ? 'text-rosegold font-bold' : ''}>03. Event Venue</span>
        <span className={step === 4 ? 'text-rosegold font-bold' : ''}>04. Review & Confirm</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 min-h-[380px] flex flex-col justify-between">
        <AnimatePresence mode="wait" custom={step}>
          {step === 1 && (
            <motion.div
              key="step1"
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-charcoal/10 pb-2">
                <User className="w-4 h-4 text-rosegold" />
                <h3 className="font-serif text-lg text-charcoal">Who shall we prepare for?</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="name" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    FULL NAME *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={booking.name}
                    onChange={(e) => updateBooking({ name: e.target.value })}
                    className="bg-transparent border-b border-charcoal/20 focus:border-rosegold focus:outline-none py-1.5 text-sm tracking-wide"
                    placeholder="Evelyn Thorne"
                  />
                  {formErrors.name && (
                    <span className="text-[10px] text-red-500 font-semibold">{formErrors.name}</span>
                  )}
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="email" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={booking.email}
                    onChange={(e) => updateBooking({ email: e.target.value })}
                    className="bg-transparent border-b border-charcoal/20 focus:border-rosegold focus:outline-none py-1.5 text-sm tracking-wide"
                    placeholder="evelyn@example.com"
                  />
                  {formErrors.email && (
                    <span className="text-[10px] text-red-500 font-semibold">{formErrors.email}</span>
                  )}
                </div>

                <div className="flex flex-col space-y-1.5 md:col-span-2">
                  <label htmlFor="phone" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    PHONE NUMBER *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={booking.phone}
                    onChange={(e) => updateBooking({ phone: e.target.value })}
                    className="bg-transparent border-b border-charcoal/20 focus:border-rosegold focus:outline-none py-1.5 text-sm tracking-wide"
                    placeholder="+1 (555) 234-5678"
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] text-red-500 font-semibold">{formErrors.phone}</span>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-charcoal/10 pb-2">
                <Calendar className="w-4 h-4 text-rosegold" />
                <h3 className="font-serif text-lg text-charcoal">Select Service & Event Date</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Package Select */}
                <div className="flex flex-col space-y-4">
                  <label className="text-[10px] tracking-widest uppercase text-muted-grey">
                    SELECT SERVICE *
                  </label>
                  <div className="space-y-3">
                    {servicesData.packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        onClick={() => updateBooking({ selectedPackage: pkg.id })}
                        className={`border p-4 cursor-pointer transition-all duration-300 rounded-none flex justify-between items-center ${
                          booking.selectedPackage === pkg.id
                            ? 'border-rosegold bg-rosegold/5'
                            : 'border-charcoal/10 hover:border-rosegold'
                        }`}
                      >
                        <div className="flex flex-col space-y-0.5">
                          <span className="font-serif text-sm font-semibold text-charcoal">
                            {pkg.name}
                          </span>
                          <span className="text-[10px] text-muted-grey">{pkg.tagline}</span>
                        </div>
                        <span className="font-serif text-sm font-bold text-rosegold">
                          {pkg.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  {formErrors.selectedPackage && (
                    <span className="text-[10px] text-red-500 font-semibold">
                      {formErrors.selectedPackage}
                    </span>
                  )}

                  <div className="flex flex-col space-y-2 pt-2">
                    <label htmlFor="eventType" className="text-[10px] tracking-widest uppercase text-muted-grey">
                      EVENT TYPE
                    </label>
                    <select
                      id="eventType"
                      value={booking.eventType}
                      onChange={(e) => updateBooking({ eventType: e.target.value })}
                      className="bg-transparent border border-charcoal/20 py-2 px-3 focus:border-rosegold focus:outline-none text-xs rounded-none"
                    >
                      <option value="Bridal">Bridal / Wedding</option>
                      <option value="Glam">Red Carpet Glam</option>
                      <option value="Editorial">Editorial / Photo Shoot</option>
                      <option value="SFX/Creative">SFX / Creative Makeup</option>
                      <option value="Other">Other Event</option>
                    </select>
                  </div>
                </div>

                {/* Calendar Selector */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-muted-grey">
                    SELECT DATE FROM THE CALENDAR *
                  </label>
                  <CalendarPlaceholder
                    selectedDate={booking.date}
                    onSelectDate={(dateStr) => updateBooking({ date: dateStr })}
                  />
                  {booking.date ? (
                    <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">
                      Selected Date: {booking.date}
                    </span>
                  ) : (
                    formErrors.date && (
                      <span className="text-[10px] text-red-500 font-semibold">{formErrors.date}</span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-charcoal/10 pb-2">
                <MapPin className="w-4 h-4 text-rosegold" />
                <h3 className="font-serif text-lg text-charcoal">Event Location & Guests</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-1.5 md:col-span-2">
                  <label htmlFor="location" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    VENUE LOCATION ADDRESS *
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={booking.location}
                    onChange={(e) => updateBooking({ location: e.target.value })}
                    className="bg-transparent border-b border-charcoal/20 focus:border-rosegold focus:outline-none py-1.5 text-sm tracking-wide"
                    placeholder="E.g., Near Asian Inn, Dhatkidhi, Jamshedpur"
                  />
                  {formErrors.location && (
                    <span className="text-[10px] text-red-500 font-semibold">{formErrors.location}</span>
                  )}
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="guests" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    NUMBER OF PEOPLE FOR MAKEUP (INCL. YOU)
                  </label>
                  <input
                    id="guests"
                    type="number"
                    min="1"
                    max="20"
                    value={booking.guestsCount}
                    onChange={(e) => updateBooking({ guestsCount: parseInt(e.target.value) || 1 })}
                    className="bg-transparent border-b border-charcoal/20 focus:border-rosegold focus:outline-none py-1.5 text-sm tracking-wide"
                  />
                </div>

                <div className="flex flex-col space-y-1.5 md:col-span-2">
                  <label htmlFor="notes" className="text-[10px] tracking-widest uppercase text-muted-grey">
                    STYLE PREFERENCES & SPECIAL INSTRUCTIONS
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={booking.notes}
                    onChange={(e) => updateBooking({ notes: e.target.value })}
                    className="bg-transparent border border-charcoal/20 p-3 focus:border-rosegold focus:outline-none text-xs rounded-none leading-relaxed"
                    placeholder="E.g., I'd love a high-gloss lip, dewy skin finish, and soft brown smoky wings. Also, mention any known skin allergies."
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-charcoal/10 pb-2">
                <Sparkles className="w-4 h-4 text-rosegold" />
                <h3 className="font-serif text-lg text-charcoal">Select Add-ons & Review</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Add-ons Select */}
                <div className="flex flex-col space-y-4">
                  <label className="text-[10px] tracking-widest uppercase text-muted-grey">
                    RECOMMENDED ADD-ONS
                  </label>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {servicesData.addons.map((addon) => {
                      const isSelected = booking.selectedAddons.includes(addon.name);
                      return (
                        <div
                          key={addon.name}
                          onClick={() => handleAddonClick(addon.name)}
                          className={`border p-3 cursor-pointer transition-all duration-300 rounded-none flex justify-between items-start gap-4 ${
                            isSelected
                              ? 'border-rosegold bg-rosegold/5'
                              : 'border-charcoal/5 hover:border-rosegold/50'
                          }`}
                        >
                          <div className="flex flex-col space-y-0.5">
                            <span className="text-xs font-semibold text-charcoal">{addon.name}</span>
                            <span className="text-[9px] text-muted-grey leading-tight">
                              {addon.description}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-rosegold shrink-0">
                            {addon.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Estimate Summary */}
                <div className="bg-charcoal text-cream p-5 md:p-6 flex flex-col justify-between border border-cream/10">
                  <div className="space-y-4">
                    <h4 className="font-serif text-base text-rosegold tracking-wider border-b border-cream/10 pb-2">
                      Request Summary
                    </h4>
                    <ul className="space-y-2 text-xs font-sans text-cream/70">
                      <li className="flex justify-between">
                        <span className="uppercase tracking-wider">Client:</span>
                        <span className="text-cream font-medium">{booking.name}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="uppercase tracking-wider">Session Date:</span>
                        <span className="text-cream font-medium">{booking.date}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="uppercase tracking-wider">Style Choice:</span>
                        <span className="text-cream font-medium">{booking.eventType}</span>
                      </li>
                      <li className="flex justify-between border-t border-cream/10 pt-2 text-[10px]">
                        <span className="uppercase text-muted-grey tracking-wider">Package Base:</span>
                        <span className="text-cream font-semibold">
                          {getPackagePrice(booking.selectedPackage)}
                        </span>
                      </li>
                      {booking.selectedAddons.length > 0 && (
                        <li className="flex justify-between text-[10px]">
                          <span className="uppercase text-muted-grey tracking-wider">
                            Add-ons Count:
                          </span>
                          <span className="text-cream font-semibold">
                            +{booking.selectedAddons.length} selected
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="border-t border-cream/20 pt-4 mt-6 flex justify-between items-baseline">
                    <span className="font-serif text-xs text-rosegold uppercase tracking-widest">
                      Estimated Total:
                    </span>
                    <span className="font-serif text-2xl text-cream font-bold">
                      ${getEstimatedTotal()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons Controls */}
        <div className="flex justify-between items-center pt-8 border-t border-charcoal/10 mt-6">
          {step > 1 && step < 5 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="text-xs uppercase tracking-widest text-charcoal hover:text-rosegold transition-colors flex items-center gap-1 focus:outline-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="bg-charcoal text-cream hover:bg-rosegold hover:text-charcoal px-8 py-3 text-xs tracking-widest uppercase transition-all duration-300 rounded-none flex items-center gap-1 ml-auto"
            >
              <span>Continue</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            step === 4 && (
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-rosegold text-charcoal hover:bg-charcoal hover:text-cream px-10 py-3 text-xs tracking-widest uppercase font-bold transition-all duration-300 rounded-none flex items-center justify-center gap-2 ml-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Booking Consultation...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Consultation Request</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )
          )}
        </div>
      </form>
    </div>
  );
}
