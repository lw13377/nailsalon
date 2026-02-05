export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: 'customer' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  duration_minutes: number;
  price: number;
  category: 'manicure' | 'pedicure' | 'gel' | 'acrylic' | 'nail_art' | 'combo';
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Technician {
  id: string;
  name: string;
  bio: string | null;
  specialty: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Appointment {
  id: string;
  user_id: string | null;
  service_id: string | null;
  technician_id: string | null;
  appointment_date: string;
  start_time: string;
  end_time: string;
  status: 'confirmed' | 'cancelled' | 'completed' | 'no_show';
  notes: string | null;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  created_at: string;
  updated_at: string;
  // Joined data
  service?: Service;
  technician?: Technician;
  profile?: Profile;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export const CATEGORY_LABELS: Record<Service['category'], string> = {
  manicure: 'Manicure',
  pedicure: 'Pedicure',
  gel: 'Gel Nails',
  acrylic: 'Acrylic Nails',
  nail_art: 'Nail Art',
  combo: 'Combo Packages',
};

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];
