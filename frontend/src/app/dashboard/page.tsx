'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, User } from '@/lib/api';
import Cookies from 'js-cookie';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = Cookies.get('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const { user } = await authAPI.getMe();
        setUser(user);
      } catch (err) {
        setError('Failed to fetch user data');
        authAPI.logout();
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleLogout = () => {
    authAPI.logout();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl text-gray-700">Loading...</div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600">{error || 'User not found'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Auth App</h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Header */}
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome, {user.name} ({user.role})
            </h2>
            <p className="mt-2 text-gray-600">
              You are logged in as a <span className="font-semibold">{user.role.toLowerCase()}</span> user.
            </p>
          </div>

          {/* User Information Card */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Profile</h3>
            <div className="space-y-3">
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-700 w-32">Name:</span>
                <span className="text-gray-900">{user.name}</span>
              </div>
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-700 w-32">Email:</span>
                <span className="text-gray-900">{user.email}</span>
              </div>
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-700 w-32">Role:</span>
                <span className={`font-semibold ${user.role === 'ADMIN' ? 'text-purple-600' : 'text-blue-600'}`}>
                  {user.role}
                </span>
              </div>
              <div className="flex border-b pb-2">
                <span className="font-medium text-gray-700 w-32">User ID:</span>
                <span className="text-gray-900 font-mono text-sm">{user.id}</span>
              </div>
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Member Since:</span>
                <span className="text-gray-900">
                  {new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Role-specific content */}
          {user.role === 'ADMIN' && (
            <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-purple-900 mb-2">
                Admin Dashboard
              </h3>
              <p className="text-purple-700">
                You have administrator privileges. This section would typically contain admin-specific features
                like user management, analytics, and system settings.
              </p>
            </div>
          )}

          {user.role === 'USER' && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                User Dashboard
              </h3>
              <p className="text-blue-700">
                Welcome to your personal dashboard. This section would typically contain user-specific features
                like profile settings, personal data, and preferences.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
