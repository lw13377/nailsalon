'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { ScrollReveal } from '@/components/ScrollReveal';
import { BookingCalendar } from '@/components/BookingCalendar';
import { CATEGORY_LABELS, TIME_SLOTS, type Service, type Technician, type Appointment } from '@/lib/types';
import { format, addMinutes, parse } from 'date-fns';

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service');

  const [step, setStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedTechnician, setSelectedTechnician] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [bookedSlots, setBookedSlots] = useState<Appointment[]>([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');

  const supabase = createClient();

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        setUserEmail(user.email || '');
      }

      const [servicesRes, techRes] = await Promise.all([
        supabase.from('services').select('*').eq('is_active', true).order('category').order('price'),
        supabase.from('technicians').select('*').eq('is_active', true),
      ]);
      setServices(servicesRes.data || []);
      setTechnicians(techRes.data || []);

      if (preselectedService) {
        setSelectedService(preselectedService);
        setStep(2);
      }

      setLoading(false);
    }
    init();
  }, []);

  // Fetch booked slots when technician + date are selected
  useEffect(() => {
    async function fetchBookedSlots() {
      if (!selectedTechnician || !selectedDate) return;

      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const { data } = await supabase
        .from('appointments')
        .select('*')
        .eq('technician_id', selectedTechnician)
        .eq('appointment_date', dateStr)
        .neq('status', 'cancelled');

      setBookedSlots(data || []);
    }
    fetchBookedSlots();
  }, [selectedTechnician, selectedDate]);

  const selectedServiceData = services.find((s) => s.id === selectedService);
  const selectedTechnicianData = technicians.find((t) => t.id === selectedTechnician);

  // Check if a time slot conflicts with existing bookings
  function isSlotBooked(timeSlot: string): boolean {
    if (!selectedServiceData) return false;

    const slotStart = parse(timeSlot, 'HH:mm', new Date());
    const slotEnd = addMinutes(slotStart, selectedServiceData.duration_minutes);

    return bookedSlots.some((appt) => {
      const apptStart = parse(appt.start_time.substring(0, 5), 'HH:mm', new Date());
      const apptEnd = parse(appt.end_time.substring(0, 5), 'HH:mm', new Date());

      return (
        (slotStart >= apptStart && slotStart < apptEnd) ||
        (slotEnd > apptStart && slotEnd <= apptEnd) ||
        (slotStart <= apptStart && slotEnd >= apptEnd)
      );
    });
  }

  // Check if slot end time exceeds business hours
  function isSlotPastClosing(timeSlot: string): boolean {
    if (!selectedServiceData) return false;
    const slotStart = parse(timeSlot, 'HH:mm', new Date());
    const slotEnd = addMinutes(slotStart, selectedServiceData.duration_minutes);
    const closing = parse('18:00', 'HH:mm', new Date());
    return slotEnd > closing;
  }

  const handleBooking = async () => {
    if (!selectedServiceData || !selectedDate || !selectedTime || !userId) return;

    setBooking(true);
    setError('');

    const startTime = selectedTime;
    const endDate = addMinutes(
      parse(selectedTime, 'HH:mm', new Date()),
      selectedServiceData.duration_minutes
    );
    const endTime = format(endDate, 'HH:mm');

    const { error: bookingError } = await supabase.from('appointments').insert([
      {
        user_id: userId,
        service_id: selectedService,
        technician_id: selectedTechnician,
        appointment_date: format(selectedDate, 'yyyy-MM-dd'),
        start_time: startTime,
        end_time: endTime,
        status: 'confirmed',
        notes: notes || null,
        customer_email: userEmail,
      },
    ]);

    if (bookingError) {
      setError(bookingError.message);
      setBooking(false);
    } else {
      setBookingComplete(true);
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  if (bookingComplete) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <ScrollReveal>
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="heading-2 text-gray-900 mb-4">Booking Confirmed!</h1>
            <div className="card p-6 text-left mb-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Service</span>
                  <span className="text-sm font-medium">{selectedServiceData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Technician</span>
                  <span className="text-sm font-medium">{selectedTechnicianData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Date</span>
                  <span className="text-sm font-medium">
                    {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Time</span>
                  <span className="text-sm font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Duration</span>
                  <span className="text-sm font-medium">{selectedServiceData?.duration_minutes} min</span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">Total</span>
                  <span className="text-lg font-bold text-rose-500">${selectedServiceData?.price}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-6">
              A confirmation has been sent to {userEmail}. We look forward to seeing you!
            </p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => router.push('/')} className="btn-secondary">
                Back to Home
              </button>
              <button
                onClick={() => {
                  setBookingComplete(false);
                  setStep(1);
                  setSelectedService('');
                  setSelectedTechnician('');
                  setSelectedDate(null);
                  setSelectedTime('');
                  setNotes('');
                }}
                className="btn-primary"
              >
                Book Another
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-b from-rose-50 to-white !pb-8">
        <div className="container-custom mx-auto text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium mb-4">
              Book Online
            </span>
            <h1 className="heading-1 text-gray-900 mb-4">
              Book Your Appointment
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Select your service, choose your technician, and pick your
              preferred time.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Progress steps */}
      <section className="px-4 sm:px-6 lg:px-8 pb-4">
        <div className="container-custom mx-auto">
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            {[
              { num: 1, label: 'Service' },
              { num: 2, label: 'Technician' },
              { num: 3, label: 'Date & Time' },
              { num: 4, label: 'Confirm' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <button
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                    step === s.num
                      ? 'bg-rose-500 text-white'
                      : step > s.num
                      ? 'bg-rose-100 text-rose-600 cursor-pointer hover:bg-rose-200'
                      : 'bg-gray-100 text-gray-400 cursor-default'
                  }`}
                  disabled={s.num > step}
                >
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">
                    {step > s.num ? (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    ) : (
                      s.num
                    )}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < 3 && (
                  <div className={`w-8 sm:w-12 h-0.5 mx-1 ${step > s.num ? 'bg-rose-300' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step content */}
      <section className="section-padding !pt-6">
        <div className="container-custom mx-auto max-w-4xl">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div>
              <h2 className="heading-3 text-gray-900 mb-6">Choose a Service</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setSelectedService(service.id);
                      setStep(2);
                    }}
                    className={`card p-0 overflow-hidden text-left transition-all hover:border-rose-200 group ${
                      selectedService === service.id
                        ? 'ring-2 ring-rose-500 border-rose-200'
                        : ''
                    }`}
                  >
                    <div className="relative h-36 overflow-hidden">
                      <Image
                        src={service.image_url || 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600'}
                        alt={service.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="px-2 py-0.5 rounded-full bg-white/90 text-xs font-medium text-gray-600 backdrop-blur-sm">
                          {CATEGORY_LABELS[service.category]}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{service.name}</h3>
                        <span className="text-lg font-bold text-rose-500">
                          ${service.price}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{service.description}</p>
                      <span className="text-xs text-gray-400">
                        {service.duration_minutes} minutes
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Technician */}
          {step === 2 && (
            <div>
              <h2 className="heading-3 text-gray-900 mb-6">Choose Your Technician</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {technicians.map((tech) => (
                  <button
                    key={tech.id}
                    onClick={() => {
                      setSelectedTechnician(tech.id);
                      setStep(3);
                    }}
                    className={`card p-5 text-left transition-all hover:border-rose-200 ${
                      selectedTechnician === tech.id
                        ? 'ring-2 ring-rose-500 border-rose-200'
                        : ''
                    }`}
                  >
                    <h3 className="font-semibold text-gray-900 mb-1">{tech.name}</h3>
                    <p className="text-sm text-rose-500 font-medium mb-2">{tech.specialty}</p>
                    <p className="text-sm text-gray-500">{tech.bio}</p>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(1)}
                className="btn-ghost mt-6"
              >
                &larr; Back to Services
              </button>
            </div>
          )}

          {/* Step 3: Select Date & Time */}
          {step === 3 && (
            <div>
              <h2 className="heading-3 text-gray-900 mb-6">Select Date & Time</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Calendar */}
                <div>
                  <BookingCalendar
                    selectedDate={selectedDate}
                    onSelectDate={(date) => {
                      setSelectedDate(date);
                      setSelectedTime('');
                    }}
                  />
                </div>

                {/* Time slots */}
                <div>
                  {selectedDate ? (
                    <>
                      <h3 className="font-semibold text-gray-900 mb-3">
                        Available times for{' '}
                        {format(selectedDate, 'EEEE, MMMM d')}
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const booked = isSlotBooked(slot);
                          const pastClosing = isSlotPastClosing(slot);
                          const disabled = booked || pastClosing;

                          return (
                            <button
                              key={slot}
                              onClick={() => {
                                if (!disabled) {
                                  setSelectedTime(slot);
                                  setStep(4);
                                }
                              }}
                              disabled={disabled}
                              className={`py-3 rounded-xl text-sm font-medium transition-all ${
                                selectedTime === slot
                                  ? 'bg-rose-500 text-white'
                                  : disabled
                                  ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                  : 'bg-gray-50 text-gray-700 hover:bg-rose-50 hover:text-rose-600'
                              }`}
                            >
                              {slot}
                              {booked && (
                                <span className="block text-xs mt-0.5">Booked</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <p>Select a date to see available times</p>
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                className="btn-ghost mt-6"
              >
                &larr; Back to Technician
              </button>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div className="max-w-lg mx-auto">
              <h2 className="heading-3 text-gray-900 mb-6">Confirm Your Booking</h2>

              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
                  {error}
                </div>
              )}

              <div className="card p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-sm text-gray-500">Service</span>
                      <p className="font-semibold text-gray-900">{selectedServiceData?.name}</p>
                    </div>
                    <span className="text-lg font-bold text-rose-500">
                      ${selectedServiceData?.price}
                    </span>
                  </div>
                  <hr className="border-gray-100" />
                  <div>
                    <span className="text-sm text-gray-500">Technician</span>
                    <p className="font-semibold text-gray-900">{selectedTechnicianData?.name}</p>
                  </div>
                  <hr className="border-gray-100" />
                  <div>
                    <span className="text-sm text-gray-500">Date & Time</span>
                    <p className="font-semibold text-gray-900">
                      {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedTime} ({selectedServiceData?.duration_minutes} minutes)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                  Special Requests (optional)
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="input-field resize-none"
                  placeholder="Any specific design ideas or preferences..."
                />
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(3)} className="btn-secondary flex-1">
                  Back
                </button>
                <button
                  onClick={handleBooking}
                  disabled={booking}
                  className="btn-primary flex-1 disabled:opacity-50"
                >
                  {booking ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-gray-400">Loading booking system...</div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
