import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, FileText, GraduationCap, MapPin, Send,
  ChevronRight, ChevronLeft, CheckCircle, AlertCircle,
  Upload, Calendar, Mail, Phone, Home, Globe
} from 'lucide-react';

type FormData = {
  // Step 1: Personal
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  dni: string;
  address: string;
  city: string;
  postalCode: string;
  
  // Step 2: Academic
  currentCourse: string;
  averageGrade: string;
  languages: string[];
  languageLevel: string;
  
  // Step 3: Preferences
  destination1: string;
  destination2: string;
  destination3: string;
  preferredDuration: string;
  startDate: string;
  
  // Step 4: Motivation
  motivation: string;
  experience: string;
  expectations: string;
  
  // Step 5: Documents
  photo: File | null;
  grades: File | null;
  parentAuth: File | null;
  terms: boolean;
  privacy: boolean;
};

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: '',
  dni: '',
  address: '',
  city: '',
  postalCode: '',
  currentCourse: '',
  averageGrade: '',
  languages: [],
  languageLevel: '',
  destination1: '',
  destination2: '',
  destination3: '',
  preferredDuration: '',
  startDate: '',
  motivation: '',
  experience: '',
  expectations: '',
  photo: null,
  grades: null,
  parentAuth: null,
  terms: false,
  privacy: false
};

const steps = [
  { id: 1, title: 'Datos Personales', icon: User },
  { id: 2, title: 'Información Académica', icon: GraduationCap },
  { id: 3, title: 'Preferencias', icon: MapPin },
  { id: 4, title: 'Motivación', icon: FileText },
  { id: 5, title: 'Documentos', icon: Upload }
];

const destinations = [
  'Roma, Italia', 'París, Francia', 'Berlín, Alemania', 
  'Ámsterdam, Países Bajos', 'Lisboa, Portugal', 'Estocolmo, Suecia',
  'Praga, República Checa', 'Viena, Austria', 'Dublín, Irlanda'
];

const courses = [
  '3º ESO', '4º ESO', '1º Bachillerato', '2º Bachillerato',
  '1º FP Básica', '2º FP Básica', '1º Grado Medio', '2º Grado Medio'
];

const Application = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (step === 1) {
      if (!formData.firstName) newErrors.firstName = 'Requerido';
      if (!formData.lastName) newErrors.lastName = 'Requerido';
      if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
      if (!formData.phone) newErrors.phone = 'Requerido';
      if (!formData.birthDate) newErrors.birthDate = 'Requerido';
      if (!formData.dni) newErrors.dni = 'Requerido';
    }
    
    if (step === 2) {
      if (!formData.currentCourse) newErrors.currentCourse = 'Requerido';
      if (!formData.averageGrade) newErrors.averageGrade = 'Requerido';
      if (!formData.languageLevel) newErrors.languageLevel = 'Requerido';
    }
    
    if (step === 3) {
      if (!formData.destination1) newErrors.destination1 = 'Selecciona al menos un destino';
      if (!formData.preferredDuration) newErrors.preferredDuration = 'Requerido';
    }
    
    if (step === 4) {
      if (!formData.motivation || formData.motivation.length < 100) {
        newErrors.motivation = 'Mínimo 100 caracteres';
      }
    }
    
    if (step === 5) {
      if (!formData.terms) newErrors.terms = 'Debes aceptar los términos';
      if (!formData.privacy) newErrors.privacy = 'Debes aceptar la política de privacidad';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (validateStep(5)) {
      // Simulate submission
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="pt-24 min-h-screen flex items-center justify-center"
      >
        <div className="text-center max-w-md mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 mx-auto mb-8 bg-neon-green rounded-full flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black mb-4">
            ¡Solicitud <span className="text-neon-green">Enviada</span>!
          </h1>
          <p className="text-text-secondary dark:text-gray-400 mb-8">
            Hemos recibido tu solicitud correctamente. Te enviaremos un email de confirmación 
            a <strong>{formData.email}</strong> con los próximos pasos.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 mb-8">
            <p className="text-sm text-text-secondary">
              Número de referencia:
            </p>
            <p className="text-2xl font-mono font-bold text-eu-blue">
              ERA-2024-{Math.random().toString(36).substring(2, 8).toUpperCase()}
            </p>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-eu-blue text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow"
          >
            Volver al inicio
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen pb-16"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
            <span className="gradient-text">Solicitud</span> Erasmus+
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            Completa todos los pasos para enviar tu solicitud. Tiempo estimado: 10-15 minutos.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: currentStep === step.id ? 1.1 : 1,
                      backgroundColor: currentStep >= step.id ? '#003399' : '#e5e7eb'
                    }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      currentStep >= step.id ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </motion.div>
                  <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap ${
                    currentStep >= step.id ? 'text-eu-blue' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-full h-1 mx-2 rounded ${
                    currentStep > step.id ? 'bg-eu-blue' : 'bg-gray-200 dark:bg-gray-700'
                  }`} style={{ width: '60px' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento"
            >
              {/* Step 1: Personal Data */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <User className="w-6 h-6 text-eu-blue" />
                    Datos Personales
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nombre *</label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={e => updateField('firstName', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.firstName ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        placeholder="Tu nombre"
                      />
                      {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Apellidos *</label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={e => updateField('lastName', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.lastName ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        placeholder="Tus apellidos"
                      />
                      {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Mail className="w-4 h-4 inline mr-1" />
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => updateField('email', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        placeholder="tu@email.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Phone className="w-4 h-4 inline mr-1" />
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => updateField('phone', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        placeholder="+34 612 345 678"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        Fecha de nacimiento *
                      </label>
                      <input
                        type="date"
                        value={formData.birthDate}
                        onChange={e => updateField('birthDate', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.birthDate ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                      />
                      {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">DNI/NIE *</label>
                      <input
                        type="text"
                        value={formData.dni}
                        onChange={e => updateField('dni', e.target.value)}
                        className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                          errors.dni ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                        }`}
                        placeholder="12345678A"
                      />
                      {errors.dni && <p className="text-red-500 text-xs mt-1">{errors.dni}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Home className="w-4 h-4 inline mr-1" />
                      Dirección
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={e => updateField('address', e.target.value)}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                      placeholder="Calle, número, piso..."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Ciudad</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={e => updateField('city', e.target.value)}
                        className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                        placeholder="Tu ciudad"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Código Postal</label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={e => updateField('postalCode', e.target.value)}
                        className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                        placeholder="28001"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Academic Info */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <GraduationCap className="w-6 h-6 text-eu-blue" />
                    Información Académica
                  </h2>

                  <div>
                    <label className="block text-sm font-medium mb-2">Curso actual *</label>
                    <select
                      value={formData.currentCourse}
                      onChange={e => updateField('currentCourse', e.target.value)}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                        errors.currentCourse ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <option value="">Selecciona tu curso</option>
                      {courses.map(course => (
                        <option key={course} value={course}>{course}</option>
                      ))}
                    </select>
                    {errors.currentCourse && <p className="text-red-500 text-xs mt-1">{errors.currentCourse}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Nota media actual *</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={formData.averageGrade}
                      onChange={e => updateField('averageGrade', e.target.value)}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                        errors.averageGrade ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                      placeholder="7.5"
                    />
                    {errors.averageGrade && <p className="text-red-500 text-xs mt-1">{errors.averageGrade}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Globe className="w-4 h-4 inline mr-1" />
                      Nivel de idiomas (inglés o idioma del destino) *
                    </label>
                    <select
                      value={formData.languageLevel}
                      onChange={e => updateField('languageLevel', e.target.value)}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                        errors.languageLevel ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <option value="">Selecciona tu nivel</option>
                      <option value="A1">A1 - Principiante</option>
                      <option value="A2">A2 - Elemental</option>
                      <option value="B1">B1 - Intermedio</option>
                      <option value="B2">B2 - Intermedio alto</option>
                      <option value="C1">C1 - Avanzado</option>
                      <option value="C2">C2 - Nativo/Bilingüe</option>
                    </select>
                    {errors.languageLevel && <p className="text-red-500 text-xs mt-1">{errors.languageLevel}</p>}
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                    <p className="text-sm text-eu-blue flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      Recuerda que el programa incluye cursos de preparación lingüística online gratuitos (OLS) 
                      para mejorar tu nivel antes y durante la estancia.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Preferences */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <MapPin className="w-6 h-6 text-eu-blue" />
                    Preferencias de Destino
                  </h2>

                  <div>
                    <label className="block text-sm font-medium mb-2">Primera opción *</label>
                    <select
                      value={formData.destination1}
                      onChange={e => updateField('destination1', e.target.value)}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                        errors.destination1 ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <option value="">Selecciona tu destino favorito</option>
                      {destinations.map(dest => (
                        <option key={dest} value={dest}>{dest}</option>
                      ))}
                    </select>
                    {errors.destination1 && <p className="text-red-500 text-xs mt-1">{errors.destination1}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Segunda opción</label>
                    <select
                      value={formData.destination2}
                      onChange={e => updateField('destination2', e.target.value)}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                    >
                      <option value="">Selecciona segunda opción</option>
                      {destinations.filter(d => d !== formData.destination1).map(dest => (
                        <option key={dest} value={dest}>{dest}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tercera opción</label>
                    <select
                      value={formData.destination3}
                      onChange={e => updateField('destination3', e.target.value)}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                    >
                      <option value="">Selecciona tercera opción</option>
                      {destinations.filter(d => d !== formData.destination1 && d !== formData.destination2).map(dest => (
                        <option key={dest} value={dest}>{dest}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Duración preferida *</label>
                    <select
                      value={formData.preferredDuration}
                      onChange={e => updateField('preferredDuration', e.target.value)}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue ${
                        errors.preferredDuration ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <option value="">Selecciona duración</option>
                      <option value="2">2 meses</option>
                      <option value="3">3 meses</option>
                      <option value="4">4 meses</option>
                      <option value="6">6 meses (un semestre)</option>
                    </select>
                    {errors.preferredDuration && <p className="text-red-500 text-xs mt-1">{errors.preferredDuration}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Fecha de inicio preferida</label>
                    <select
                      value={formData.startDate}
                      onChange={e => updateField('startDate', e.target.value)}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue"
                    >
                      <option value="">Selecciona periodo</option>
                      <option value="sep-2024">Septiembre 2024</option>
                      <option value="feb-2025">Febrero 2025</option>
                      <option value="sep-2025">Septiembre 2025</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 4: Motivation */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <FileText className="w-6 h-6 text-eu-blue" />
                    Carta de Motivación
                  </h2>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ¿Por qué quieres participar en Erasmus+? * (mínimo 100 caracteres)
                    </label>
                    <textarea
                      value={formData.motivation}
                      onChange={e => updateField('motivation', e.target.value)}
                      rows={5}
                      className={`w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue resize-none ${
                        errors.motivation ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      }`}
                      placeholder="Cuéntanos qué te motiva a vivir esta experiencia..."
                    />
                    <div className="flex justify-between mt-1">
                      {errors.motivation && <p className="text-red-500 text-xs">{errors.motivation}</p>}
                      <p className={`text-xs ml-auto ${formData.motivation.length < 100 ? 'text-amber-500' : 'text-neon-green'}`}>
                        {formData.motivation.length}/100 caracteres mínimos
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ¿Tienes experiencia previa en viajes o intercambios?
                    </label>
                    <textarea
                      value={formData.experience}
                      onChange={e => updateField('experience', e.target.value)}
                      rows={3}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue resize-none"
                      placeholder="Cuéntanos si has viajado al extranjero, participado en campamentos, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ¿Qué esperas conseguir de esta experiencia?
                    </label>
                    <textarea
                      value={formData.expectations}
                      onChange={e => updateField('expectations', e.target.value)}
                      rows={3}
                      className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue resize-none"
                      placeholder="Objetivos personales, académicos o profesionales..."
                    />
                  </div>
                </div>
              )}

              {/* Step 5: Documents */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <Upload className="w-6 h-6 text-eu-blue" />
                    Documentación
                  </h2>

                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center hover:border-eu-blue transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-text-secondary" />
                      <p className="font-medium">Foto de carnet</p>
                      <p className="text-sm text-text-secondary">JPG o PNG, máximo 2MB</p>
                      <input type="file" accept="image/*" className="hidden" />
                    </div>

                    <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center hover:border-eu-blue transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-text-secondary" />
                      <p className="font-medium">Boletín de notas</p>
                      <p className="text-sm text-text-secondary">PDF, máximo 5MB</p>
                      <input type="file" accept=".pdf" className="hidden" />
                    </div>

                    <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center hover:border-eu-blue transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-text-secondary" />
                      <p className="font-medium">Autorización parental firmada</p>
                      <p className="text-sm text-text-secondary">PDF, máximo 5MB</p>
                      <input type="file" accept=".pdf" className="hidden" />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <label className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors ${
                      errors.terms ? 'bg-red-50 dark:bg-red-900/20' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}>
                      <input
                        type="checkbox"
                        checked={formData.terms}
                        onChange={e => updateField('terms', e.target.checked)}
                        className="w-5 h-5 mt-0.5 accent-eu-blue"
                      />
                      <div>
                        <p className="font-medium">Acepto los términos y condiciones *</p>
                        <p className="text-sm text-text-secondary">
                          He leído y acepto las bases de la convocatoria Erasmus+
                        </p>
                      </div>
                    </label>

                    <label className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors ${
                      errors.privacy ? 'bg-red-50 dark:bg-red-900/20' : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}>
                      <input
                        type="checkbox"
                        checked={formData.privacy}
                        onChange={e => updateField('privacy', e.target.checked)}
                        className="w-5 h-5 mt-0.5 accent-eu-blue"
                      />
                      <div>
                        <p className="font-medium">Acepto la política de privacidad *</p>
                        <p className="text-sm text-text-secondary">
                          Consiento el tratamiento de mis datos según el RGPD
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                    currentStep === 1
                      ? 'opacity-50 cursor-not-allowed'
                      : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  Anterior
                </button>

                {currentStep < 5 ? (
                  <button
                    onClick={nextStep}
                    className="flex items-center gap-2 px-6 py-3 bg-eu-blue text-white rounded-xl font-bold hover:shadow-glow-blue transition-shadow"
                  >
                    Siguiente
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-neon-pink to-neon-magenta text-white rounded-xl font-bold hover:shadow-glow-pink transition-shadow"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Solicitud
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default Application;
