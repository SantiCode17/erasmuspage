import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Lock, User, FileText, Users, Calendar, BarChart3, 
  Download, Upload, CheckCircle, Clock, AlertCircle,
  Settings, Bell, Mail
} from 'lucide-react';

const TeacherCorner = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mock data for dashboard
  const stats = {
    totalApplications: 45,
    pending: 12,
    approved: 28,
    rejected: 5
  };

  const recentApplications = [
    { id: 1, name: 'María García', destination: 'Roma', status: 'pending', date: '2024-01-15' },
    { id: 2, name: 'Carlos López', destination: 'París', status: 'approved', date: '2024-01-14' },
    { id: 3, name: 'Ana Martínez', destination: 'Berlín', status: 'pending', date: '2024-01-13' },
    { id: 4, name: 'Pedro Sánchez', destination: 'Lisboa', status: 'rejected', date: '2024-01-12' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-24 min-h-screen flex items-center justify-center"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-md mx-auto"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-eu-blue to-eu-blue-dark rounded-2xl flex items-center justify-center shadow-glow-blue">
                <Lock className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-black mb-2">
                <span className="gradient-text">Rincón del Profesor</span>
              </h1>
              <p className="text-text-secondary dark:text-gray-400">
                Acceso exclusivo para coordinadores Erasmus+
              </p>
            </div>

            <form onSubmit={handleLogin} className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento">
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email institucional
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="profesor@instituto.edu"
                  className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue focus:border-transparent"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  <Lock className="w-4 h-4 inline mr-1" />
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue focus:border-transparent"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-eu-blue to-eu-blue-light text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow"
              >
                Acceder al Panel
              </button>

              <p className="text-center text-sm text-text-secondary mt-4">
                ¿Olvidaste tu contraseña?{' '}
                <a href="#" className="text-eu-blue hover:underline">Recuperar acceso</a>
              </p>
            </form>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen bg-gray-50 dark:bg-gray-950"
    >
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Panel de Coordinación</h1>
            <p className="text-text-secondary">Bienvenido/a, Coordinador Erasmus+</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-3 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Solicitudes', value: stats.totalApplications, icon: FileText, color: 'bg-eu-blue' },
            { label: 'Pendientes', value: stats.pending, icon: Clock, color: 'bg-amber-500' },
            { label: 'Aprobadas', value: stats.approved, icon: CheckCircle, color: 'bg-neon-green' },
            { label: 'Rechazadas', value: stats.rejected, icon: AlertCircle, color: 'bg-red-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-3xl font-black">{stat.value}</p>
              <p className="text-text-secondary text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-eu-blue" />
                Solicitudes Recientes
              </h2>
              <button className="text-sm text-eu-blue hover:underline">Ver todas</button>
            </div>

            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-eu-blue/10 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-eu-blue" />
                    </div>
                    <div>
                      <p className="font-medium">{app.name}</p>
                      <p className="text-sm text-text-secondary">{app.destination}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-text-secondary">{app.date}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      app.status === 'approved' ? 'bg-neon-green/10 text-neon-green' :
                      app.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {app.status === 'approved' ? 'Aprobada' :
                       app.status === 'pending' ? 'Pendiente' : 'Rechazada'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-eu-blue" />
              Acciones Rápidas
            </h2>

            <div className="space-y-3">
              <button className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left flex items-center gap-3">
                <Download className="w-5 h-5 text-eu-blue" />
                <span>Exportar solicitudes (CSV)</span>
              </button>
              <button className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left flex items-center gap-3">
                <Upload className="w-5 h-5 text-neon-green" />
                <span>Subir documentos</span>
              </button>
              <button className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left flex items-center gap-3">
                <Calendar className="w-5 h-5 text-neon-pink" />
                <span>Programar reunión</span>
              </button>
              <button className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left flex items-center gap-3">
                <Mail className="w-5 h-5 text-neon-cyan" />
                <span>Enviar notificaciones</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeacherCorner;
