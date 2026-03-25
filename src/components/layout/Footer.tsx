import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';
import Logo from '../ui/Logo';

const footerLinks = {
  proyectos: [
    { label: 'KA122-SCH · Democralfa', href: '/proyecto-ka122' },
    { label: 'KA121 · 2026', href: '/proyecto-ka121' },
    { label: 'Movilidades', href: '/destinos' },
    { label: 'Experiencias', href: '/experiencias' },
  ],
  recursos: [
    { label: 'Guía del Estudiante', href: '/guia-estudiante' },
    { label: 'Herramientas', href: '/herramientas' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ y Documentos', href: '/recursos' },
  ],
  institucional: [
    { label: 'Zona de Padres', href: '/zona-padres' },
    { label: 'Rincón del Profesor', href: '/profesores' },
    { label: 'Job Shadowing', href: '/job-shadowing' },
    { label: 'Solicitar Plaza', href: '/solicitud' },
  ],
};

const Footer = () => {
  const settings = useCMSStore(s => s.settings);

  return (
    <footer
      role="contentinfo"
      className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-card border-t border-gray-200 dark:border-gray-800"
    >
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <Logo className="h-10 w-auto" />
              <div>
                <span className="block text-lg font-bold text-eu-blue dark:text-white">Erasmus+</span>
                <span className="block text-xs text-text-secondary dark:text-gray-400">{settings.instituteName}</span>
              </div>
            </Link>

            <p className="text-text-secondary dark:text-gray-400 mb-6 max-w-xs">
              {settings.footerText}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
              >
                <Mail className="w-5 h-5 flex-shrink-0" />
                {settings.email}
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                {settings.phone}
              </a>
              <div className="flex items-start gap-3 text-text-secondary dark:text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  {settings.address}<br />
                  {settings.postalCode} {settings.city}, Valencia, España
                </span>
              </div>
            </div>

            {/* Website link */}
            <a
              href={settings.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-eu-blue dark:text-neon-green hover:underline text-sm font-medium"
            >
              Web oficial del centro <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">Proyectos</h3>
            <ul className="space-y-3">
              {footerLinks.proyectos.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">Recursos</h3>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-text-primary dark:text-white mb-4">Institucional</h3>
            <ul className="space-y-3">
              {footerLinks.institucional.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-text-secondary dark:text-gray-400 hover:text-eu-blue dark:hover:text-neon-green transition-colors text-sm">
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
              <span>Cofinanciado por el programa Erasmus+ de la Unión Europea</span>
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
          <p className="text-center text-sm text-text-secondary dark:text-gray-400">
            © {new Date().getFullYear()} {settings.instituteName} · {settings.city}, Valencia. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
