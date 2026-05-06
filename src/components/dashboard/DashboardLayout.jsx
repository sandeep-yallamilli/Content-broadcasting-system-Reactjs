'use client';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '@/components/dashboard/Sidebar';
import Loader from '@/components/ui/Loader';

/**
 * DashboardLayout – wraps all teacher/principal pages.
 * Guards authentication and role access.
 * @param {string} requiredRole – 'teacher' | 'principal'
 */
export default function DashboardLayout({ children, requiredRole }) {
  const { isAuthenticated, user, loading } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }
    if (requiredRole && user?.role !== requiredRole) {
      navigate(user?.role === 'teacher' ? '/teacher/dashboard' : '/principal/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, loading, requiredRole, navigate]);

  if (loading || !isAuthenticated || (requiredRole && user?.role !== requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-surface-950 overflow-x-hidden">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <motion.main
        initial={false}
        animate={{ marginLeft: collapsed ? 72 : 260 }}
        transition={{ type: 'spring', damping: 24, stiffness: 300 }}
        className="flex-1 min-h-screen max-lg:!ml-0 flex flex-col"
      >
        <div className="page-container pt-20 lg:pt-8 w-full max-w-full overflow-hidden">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
