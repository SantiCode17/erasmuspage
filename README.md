# 🌍 Erasmus+ High School Experience

Portal web interactivo para el programa Erasmus+ orientado a estudiantes de secundaria. Diseñado con un enfoque "WOW" para cautivar a la Generación Z.

![Erasmus+](https://erasmus-plus.ec.europa.eu/sites/default/files/2021-09/erasmus-plus-logo-2021.png)

## ✨ Características

### 🎨 Diseño Moderno
- **Bento UI** - Interfaz estilo Apple con tarjetas interactivas
- **Modo oscuro/claro** - Detección automática de preferencias del sistema
- **Animaciones fluidas** - Powered by Framer Motion y GSAP
- **Responsive** - Diseño mobile-first

### 🌐 Experiencia Interactiva
- **Globo 3D** - Visualización interactiva de destinos europeos con Three.js
- **Calculadora de becas** - Cálculo en tiempo real según destino y duración
- **Pasaporte Digital** - Sistema de gamificación con insignias y XP
- **ErasmusAI Chat** - Chatbot asistente para resolver dudas

### 📱 Secciones Principales
- 🏠 **Home** - Hero impactante con estadísticas animadas
- 📚 **Guía del Estudiante** - Timeline interactivo del proceso
- 🗺️ **Destinos** - Catálogo de países con filtros
- 💬 **Experiencias** - Social wall con testimonios
- 🛠️ **Herramientas** - Calculadora y comparadores
- 👨‍🏫 **Rincón del Profesor** - Dashboard para coordinadores
- 👪 **Zona de Padres** - Información para familias
- 📝 **Solicitud** - Formulario multi-paso

## 🚀 Tecnologías

- **React 18** + TypeScript
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS 3.4** - Utility-first CSS
- **Three.js** + React Three Fiber - 3D graphics
- **Framer Motion** - Animaciones declarativas
- **GSAP** - Animaciones avanzadas
- **Zustand** - State management ligero
- **React Router v6** - Navegación SPA
- **React Hook Form** + Zod - Formularios validados
- **Lucide React** - Iconos modernos

## 📦 Instalación

```bash
# Clonar repositorio
git clone https://github.com/tu-instituto/erasmus-portal.git
cd erasmus-portal

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev

# Build producción
npm run build
```

## 🎯 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo (localhost:5173) |
| `npm run build` | Build de producción |
| `npm run preview` | Preview del build |
| `npm run lint` | Ejecutar ESLint |

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── bento/          # Componentes Bento UI
│   ├── chat/           # Widget de chat AI
│   ├── hero/           # Hero section + 3D Globe
│   ├── layout/         # Header, Footer, Layout
│   ├── sections/       # Secciones reutilizables
│   └── ui/             # Componentes UI base
├── pages/              # Páginas de la aplicación
├── store/              # Estado global (Zustand)
├── styles/             # CSS global y variables
└── types/              # Tipos TypeScript
```

## 🎨 Sistema de Diseño

### Colores
- **EU Blue**: `#003399` - Color principal oficial EU
- **EU Gold**: `#FFCC00` - Acento dorado EU
- **Neon Pink**: `#FF006E` - Gen Z accent
- **Neon Green**: `#39FF14` - Success/gamificación
- **Neon Cyan**: `#00D9FF` - Info/links

### Tipografía
- **Headings**: Space Grotesk (variable, bold)
- **Body**: Inter (variable, legible)

## ♿ Accesibilidad

- WCAG 2.1 AA compliant
- Skip links para navegación por teclado
- Contraste de colores verificado
- Alt text en todas las imágenes
- Focus visible en elementos interactivos

## 🌍 Internacionalización

Preparado para i18n con soporte inicial para:
- 🇪🇸 Español (default)
- 🇬🇧 English
- 🇫🇷 Français

## 📱 PWA Ready

- Service Worker para offline
- Manifest.json configurado
- Instalable en dispositivos móviles

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- [Comisión Europea - Erasmus+](https://erasmus-plus.ec.europa.eu/)
- [SEPIE](https://www.sepie.es/) - Servicio Español para la Internacionalización de la Educación
- Todos los estudiantes que compartieron sus experiencias

---

<p align="center">
  <strong>🇪🇺 Cofinanciado por la Unión Europea</strong><br>
  <em>Las opiniones expresadas son responsabilidad exclusiva del autor y no reflejan necesariamente los puntos de vista de la Unión Europea.</em>
</p>
