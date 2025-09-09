'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '../../../../lib/supabaseClient';
import { Subscription } from '../../../../types/subscription';
import { User } from '@supabase/supabase-js';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

export default function EditSubscriptionPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    cycle: 'monthly' as 'monthly' | 'yearly',
    next_due_date: '',
  });
  const router = useRouter();
  const params = useParams();
  const subscriptionId = params.id as string;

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
      await loadSubscription(user.id, subscriptionId);
    };

    checkUser();
  }, [router, subscriptionId]);

  const loadSubscription = async (userId: string, id: string) => {
    if (!supabase) return;
    
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          // Subscription not found
          router.push('/subscriptions');
          return;
        }
        throw error;
      }

      setSubscription(data);
      setFormData({
        name: data.name,
        price: data.price.toString(),
        cycle: data.cycle,
        next_due_date: data.next_due_date,
      });
    } catch (error) {
      console.error('Error loading subscription:', error);
      alert('Failed to load subscription');
      router.push('/subscriptions');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !subscription || !supabase) return;

    setLoading(true);

    try {
      const { error } = await supabase
        .from('subscriptions')
        .update({
          name: formData.name,
          price: parseFloat(formData.price),
          cycle: formData.cycle,
          next_due_date: formData.next_due_date,
          updated_at: new Date().toISOString(),
        })
        .eq('id', subscription.id)
        .eq('user_id', user.id);

      if (error) throw error;

      router.push('/subscriptions');
    } catch (error: any) {
      console.error('Error updating subscription:', error);
      alert('Failed to update subscription: ' + error.message);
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
  };

  const handleDelete = async () => {
    if (!user || !subscription || !supabase) return;
    
    const confirmed = confirm(`Are you sure you want to delete "${subscription.name}"? This action cannot be undone.`);
    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from('subscriptions')
        .delete()
        .eq('id', subscription.id)
        .eq('user_id', user.id);

      if (error) throw error;

      router.push('/subscriptions');
    } catch (error: any) {
      console.error('Error deleting subscription:', error);
      alert('Failed to delete subscription: ' + error.message);
    }
  };

  if (!user || !subscription) {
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
            Edit Subscription
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Update your subscription details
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
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Delete Subscription
            </button>
            
            <div className="flex items-center space-x-4">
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
                {loading ? 'Updating...' : 'Update Subscription'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Subscription Info */}
      <div className="mt-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Subscription History
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p>Created: {new Date(subscription.created_at).toLocaleDateString('id-ID')}</p>
          <p>Last updated: {new Date(subscription.updated_at).toLocaleDateString('id-ID')}</p>
        </div>
      </div>
    </div>
  );
}
