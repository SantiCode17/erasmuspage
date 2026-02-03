import { Link } from 'react-router-dom';
import { 
  Instagram, 
  Youtube, 
  Twitter, 
  Mail, 
  MapPin, 
  Phone,
  ExternalLink 
} from 'lucide-react';
import Logo from '../ui/Logo';

const footerLinks = {
  estudiantes: [
    { label: 'Guía del Estudiante', href: '/guia-estudiante' },
    { label: 'Destinos Disponibles', href: '/destinos' },
    { label: 'Experiencias', href: '/experiencias' },
    { label: 'Solicitar Plaza', href: '/solicitud' },
  ],
  recursos: [
    { label: 'Calculadora de Becas', href: '/herramientas' },
    { label: 'FAQ', href: '/recursos' },
    { label: 'Blog', href: '/blog' },
    { label: 'Documentos Oficiales', href: '/recursos' },
  ],
  institucional: [
    { label: 'Zona de Padres', href: '/zona-padres' },
    { label: 'Profesores', href: '/profesores' },
    { label: 'Sobre Erasmus+', href: '/guia-estudiante' },
    { label: 'Contacto', href: '/recursos#contacto' },
  ],
  legal: [
    { label: 'Política de Privacidad', href: '/privacidad' },
    { label: 'Aviso Legal', href: '/aviso-legal' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Accesibilidad', href: '/accesibilidad' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

const Footer = () => {
  return (
    <footer 
      role="contentinfo"
      className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-card border-t border-gray-200 dark:border-gray-800"
    >
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <Logo className="h-10 w-auto" />
              <div>
                <span className="block text-lg font-bold text-eu-blue dark:text-white">
                  Erasmus+
                </span>
                <span className="block text-xs text-text-secondary dark:text-gray-400">
                  High School Experience
                </span>
              </div>
            </Link>
            
            <p className="text-text-secondary dark:text-gray-400 mb-6 max-w-xs">
              Descubre Europa, amplía tus horizontes y vive una experiencia 
              educativa internacional única.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:erasmus@instituto.edu"
                className="flex items-center gap-3 text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
              >
                <Mail className="w-5 h-5" />
                erasmus@instituto.edu
              </a>
              <a 
                href="tel:+34912345678"
                className="flex items-center gap-3 text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
              >
                <Phone className="w-5 h-5" />
                +34 912 345 678
              </a>
              <div className="flex items-start gap-3 text-text-secondary dark:text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  C/ Ejemplo, 123<br />
                  28000 Madrid, España
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-dark-card hover:bg-eu-blue hover:text-white dark:hover:bg-neon-green dark:hover:text-dark-bg transition-colors"
                  aria-label={`Síguenos en ${social.label}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">
              Estudiantes
            </h3>
            <ul className="space-y-3">
              {footerLinks.estudiantes.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">
              Recursos
            </h3>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">
              Institucional
            </h3>
            <ul className="space-y-3">
              {footerLinks.institucional.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* EU Funding Banner */}
      <div className="bg-eu-blue dark:bg-eu-blue/90 py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white text-sm text-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇪🇺</span>
              <span>
                Cofinanciado por el programa Erasmus+ de la Unión Europea
              </span>
            </div>
            <a
              href="https://erasmus-plus.ec.europa.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline hover:no-underline"
            >
              Más información <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 dark:bg-dark-card py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-secondary dark:text-gray-400">
            <p>
              © {new Date().getFullYear()} IES Instituto Ejemplo. Todos los derechos reservados.
            </p>
            <p>
              Hecho con ❤️ para la comunidad educativa europea
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
