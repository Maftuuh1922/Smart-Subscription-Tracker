'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabaseClient';
import { User } from '@supabase/supabase-js';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function AddSubscriptionPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    cycle: 'monthly' as 'monthly' | 'yearly',
    next_due_date: '',
  });
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) {
        router.push('/');
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth');
        return;
      }
      setUser(user);
    };

    checkUser();

    // Set default due date to next month
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setFormData(prev => ({
      ...prev,
      next_due_date: nextMonth.toISOString().split('T')[0]
    }));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !supabase) return;

    setLoading(true);

    try {
      const { error } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          name: formData.name,
          price: parseFloat(formData.price),
          cycle: formData.cycle, // new schema
          billing_cycle: formData.cycle, // legacy / existing column in db
          next_due_date: formData.next_due_date,
        });

      if (error) throw error;

      router.push('/subscriptions');
    } catch (error: any) {
      console.error('Error adding subscription:', error);
      alert('Failed to add subscription: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-update due date when cycle changes
    if (name === 'cycle') {
      const today = new Date();
      const dueDate = new Date(today);
      
      if (value === 'monthly') {
        dueDate.setMonth(dueDate.getMonth() + 1);
      } else {
        dueDate.setFullYear(dueDate.getFullYear() + 1);
      }
      
      setFormData(prev => ({
        ...prev,
        next_due_date: dueDate.toISOString().split('T')[0]
      }));
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link
          href="/subscriptions"
          className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Add New Subscription
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track a new service or subscription
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Service Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="e.g., Netflix, Spotify, BPJS"
              required
            />
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Enter the name of the service or subscription
            </p>
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Price (IDR) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="0"
              min="0"
              step="0.01"
              required
            />
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Enter the subscription cost in Indonesian Rupiah
            </p>
          </div>

          {/* Billing Cycle */}
          <div>
            <label htmlFor="cycle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Billing Cycle *
            </label>
            <select
              id="cycle"
              name="cycle"
              value={formData.cycle}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            >
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              How often are you billed for this subscription?
            </p>
          </div>

          {/* Next Due Date */}
          <div>
            <label htmlFor="next_due_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Next Due Date *
            </label>
            <input
              type="date"
              id="next_due_date"
              name="next_due_date"
              value={formData.next_due_date}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            />
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              When is your next payment due?
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Link
              href="/subscriptions"
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {loading ? 'Adding...' : 'Add Subscription'}
            </button>
          </div>
        </form>
      </div>

      {/* Popular Services (Optional Enhancement) */}
      <div className="mt-8 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Popular Services
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            'Netflix', 'Spotify', 'Disney+', 'YouTube Premium',
            'Adobe Creative', 'Microsoft 365', 'BPJS Kesehatan', 'BPJS Ketenagakerjaan'
          ].map((service) => (
            <button
              key={service}
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, name: service }))}
              className="p-3 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors text-left"
            >
              {service}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
