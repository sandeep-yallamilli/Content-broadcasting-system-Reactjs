import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './app/login/page';
import TeacherDashboard from './app/teacher/dashboard/page';
import TeacherUpload from './app/teacher/upload/page';
import TeacherMyContent from './app/teacher/my-content/page';
import PrincipalDashboard from './app/principal/dashboard/page';
import PrincipalPending from './app/principal/pending/page';
import PrincipalContent from './app/principal/content/page';
import LivePage from './app/live/[teacherId]/page';
import NotFound from './app/not-found';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/upload" element={<TeacherUpload />} />
        <Route path="/teacher/my-content" element={<TeacherMyContent />} />
        
        <Route path="/principal/dashboard" element={<PrincipalDashboard />} />
        <Route path="/principal/pending" element={<PrincipalPending />} />
        <Route path="/principal/content" element={<PrincipalContent />} />
        
        <Route path="/live/:teacherId" element={<LivePage />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
