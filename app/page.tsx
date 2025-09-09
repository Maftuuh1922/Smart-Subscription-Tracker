'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { User } from '@supabase/supabase-js';
import Link from 'next/link';
import { CreditCard, BarChart3, Bell, Shield, AlertTriangle } from 'lucide-react';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      if (!supabase) {
        setSupabaseConfigured(false);
        setLoading(false);
        return;
      }

      setSupabaseConfigured(true);
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
      
      if (user) {
        router.push('/dashboard');
      }
    };

    checkUser();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (user) {
    return null; // Will redirect to dashboard
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Configuration Warning */}
      {!supabaseConfigured && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Supabase Configuration Required
              </h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                To use authentication and data features, please configure your Supabase credentials in <code className="bg-yellow-100 dark:bg-yellow-800 px-1 rounded">.env.local</code>. 
                Check the <code className="bg-yellow-100 dark:bg-yellow-800 px-1 rounded">DEPLOYMENT.md</code> file for setup instructions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Smart Subscription
          <span className="text-blue-600 block">Tracker</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Take control of your subscriptions. Track expenses, get reminders, and never miss a payment again.
        </p>
        <Link
          href="/auth"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Get Started Free
        </Link>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Track Subscriptions
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Add and manage all your subscriptions in one place
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Expense Analytics
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Get insights into your monthly and yearly spending
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-yellow-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Smart Reminders
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Never miss a payment with timely notifications
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Secure & Private
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Your data is encrypted and securely stored
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
          Ready to take control?
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Join thousands of users who are already managing their subscriptions smarter.
        </p>
        <Link
          href="/auth"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Start Tracking Now
        </Link>
      </div>
    </div>
  );
}
