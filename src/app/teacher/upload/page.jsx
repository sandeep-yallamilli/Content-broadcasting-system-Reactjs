'use client';

import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import UploadForm from '@/components/forms/UploadForm';
import Card from '@/components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function TeacherUploadPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout requiredRole="teacher">
      <motion.div 
        className="space-y-6 max-w-4xl"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">Upload Content</h1>
          <p className="text-sm text-surface-400 mt-1">Upload new educational content for broadcasting</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card>
            <UploadForm onSuccess={() => navigate('/teacher/my-content')} />
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
