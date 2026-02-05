'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Appointment } from '@/lib/types';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

type DateFilter = 'today' | 'week' | 'month' | 'all';

const STATUS_COLORS: Record<string, string> = {
  confirmed: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  no_show: 'bg-yellow-100 text-yellow-700',
};

export default function AdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState<DateFilter>('today');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const supabase = createClient();

  useEffect(() => {
    fetchAppointments();
  }, [dateFilter]);

  async function fetchAppointments() {
    setLoading(true);
    let query = supabase
      .from('appointments')
      .select('*, service:services(*), technician:technicians(*), profile:profiles(*)')
      .order('appointment_date', { ascending: true })
      .order('start_time', { ascending: true });

    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');

    if (dateFilter === 'today') {
      query = query.eq('appointment_date', todayStr);
    } else if (dateFilter === 'week') {
      const weekStart = format(startOfWeek(today), 'yyyy-MM-dd');
      const weekEnd = format(endOfWeek(today), 'yyyy-MM-dd');
      query = query.gte('appointment_date', weekStart).lte('appointment_date', weekEnd);
    } else if (dateFilter === 'month') {
      const monthStart = format(startOfMonth(today), 'yyyy-MM-dd');
      const monthEnd = format(endOfMonth(today), 'yyyy-MM-dd');
      query = query.gte('appointment_date', monthStart).lte('appointment_date', monthEnd);
    }

    const { data } = await query;
    setAppointments(data || []);
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    await supabase
      .from('appointments')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);
    fetchAppointments();
  }

  const filteredAppointments =
    statusFilter === 'all'
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  // Stats
  const totalAppointments = appointments.length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const revenue = appointments
    .filter((a) => a.status !== 'cancelled')
    .reduce((sum, a) => sum + (a.service?.price || 0), 0);

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="container-custom mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading-2 text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-500">Manage appointments and view salon performance.</p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Appointments', value: totalAppointments, color: 'text-gray-900' },
            { label: 'Confirmed', value: confirmedCount, color: 'text-blue-600' },
            { label: 'Completed', value: completedCount, color: 'text-green-600' },
            { label: 'Revenue', value: `$${revenue.toFixed(2)}`, color: 'text-rose-600' },
          ].map((stat) => (
            <div key={stat.label} className="card p-5">
              <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {(['today', 'week', 'month', 'all'] as DateFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setDateFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  dateFilter === f
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
            {['all', 'confirmed', 'completed', 'cancelled', 'no_show'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === s
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {s === 'no_show' ? 'No Show' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Appointments table */}
        <div className="card overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading appointments...</div>
          ) : filteredAppointments.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              No appointments found for the selected filters.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Date & Time
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Customer
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Service
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Technician
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Status
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Price
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredAppointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          {format(new Date(appt.appointment_date + 'T00:00:00'), 'MMM d, yyyy')}
                        </p>
                        <p className="text-xs text-gray-500">
                          {appt.start_time.substring(0, 5)} - {appt.end_time.substring(0, 5)}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-900">
                          {appt.profile?.full_name || appt.customer_name || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-500">{appt.customer_email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-900">{appt.service?.name || 'N/A'}</p>
                        <p className="text-xs text-gray-500">{appt.service?.duration_minutes} min</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-900">{appt.technician?.name || 'N/A'}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[appt.status]}`}>
                          {appt.status === 'no_show' ? 'No Show' : appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          ${appt.service?.price?.toFixed(2) || '0.00'}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1">
                          {appt.status === 'confirmed' && (
                            <>
                              <button
                                onClick={() => updateStatus(appt.id, 'completed')}
                                className="px-2.5 py-1.5 rounded-lg bg-green-50 text-green-600 text-xs font-medium hover:bg-green-100 transition-colors"
                              >
                                Complete
                              </button>
                              <button
                                onClick={() => updateStatus(appt.id, 'no_show')}
                                className="px-2.5 py-1.5 rounded-lg bg-yellow-50 text-yellow-600 text-xs font-medium hover:bg-yellow-100 transition-colors"
                              >
                                No Show
                              </button>
                              <button
                                onClick={() => updateStatus(appt.id, 'cancelled')}
                                className="px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-medium hover:bg-red-100 transition-colors"
                              >
                                Cancel
                              </button>
                            </>
                          )}
                          {appt.status === 'cancelled' && (
                            <button
                              onClick={() => updateStatus(appt.id, 'confirmed')}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors"
                            >
                              Reinstate
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
