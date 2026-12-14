import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { useLanguage } from '../../context/LanguageContext';

export default function ProtectedRoute({ children }) {
  const { isLogin, loading } = useAuth();
  const { t } = useLanguage();
  if (loading) return <div className="p-10 text-center">{t("loginChecking")}</div>;
  if (!isLogin) return <Navigate to="/login" replace />;
  return children;
}
