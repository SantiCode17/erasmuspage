import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Minimize2, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

const quickReplies = [
  '¿Cuánto dinero me dan?',
  '¿Qué documentos necesito?',
  '¿Cuándo abren convocatorias?',
  '¿Puedo ir con 16 años?',
];

const botResponses: Record<string, string> = {
  'dinero': `💰 **Beca Erasmus+ para Secundaria**

La cuantía depende del país de destino:
- **Grupo 1** (Dinamarca, Irlanda, etc.): 75€/día
- **Grupo 2** (Italia, Portugal, etc.): 70€/día
- **Grupo 3** (Bulgaria, Macedonia, etc.): 65€/día

Además, recibes un **complemento de viaje** según la distancia (180€-360€).

👉 Usa nuestra [Calculadora de Becas](/herramientas) para un cálculo personalizado.`,
  
  'documentos': `📋 **Documentos necesarios:**

1. ✅ DNI o Pasaporte en vigor
2. ✅ Tarjeta Sanitaria Europea
3. ✅ Autorización parental (si eres menor)
4. ✅ Formulario de solicitud cumplimentado
5. ✅ Carta de motivación
6. ✅ Expediente académico

📎 Puedes descargar todos los formularios en la sección [Recursos](/recursos).`,

  'convocatorias': `📅 **Calendario de convocatorias:**

- **Septiembre-Octubre**: Publicación de proyectos
- **Noviembre**: Plazo de solicitudes
- **Diciembre**: Proceso de selección
- **Enero-Febrero**: Preparación del viaje
- **Marzo-Junio**: Movilidades

⏰ ¡Activa las notificaciones para no perderte nada!`,

  'edad': `👶 **Requisitos de edad:**

Sí, puedes participar si tienes **entre 14 y 18 años** y estás matriculado en ESO o Bachillerato.

Si eres menor de 18 años, necesitarás:
- Autorización firmada por tus padres/tutores
- Seguro médico de viaje
- Contacto de emergencia

¿Tienes más dudas? Estoy aquí para ayudarte 😊`,

  'default': `¡Hola! 👋 Soy **ErasmusAI**, tu asistente virtual.

Puedo ayudarte con:
- 💰 Información sobre becas
- 📋 Documentación necesaria
- 🌍 Destinos disponibles
- 📅 Plazos y convocatorias
- ❓ Cualquier duda sobre Erasmus+

¿En qué puedo ayudarte hoy?`,
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: botResponses.default,
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('dinero') || lowerQuery.includes('beca') || lowerQuery.includes('cuánto')) {
      return botResponses.dinero;
    }
    if (lowerQuery.includes('documento') || lowerQuery.includes('necesito') || lowerQuery.includes('papeles')) {
      return botResponses.documentos;
    }
    if (lowerQuery.includes('convocatoria') || lowerQuery.includes('cuándo') || lowerQuery.includes('plazo')) {
      return botResponses.convocatorias;
    }
    if (lowerQuery.includes('edad') || lowerQuery.includes('años') || lowerQuery.includes('menor')) {
      return botResponses.edad;
    }
    
    return `Interesante pregunta sobre "${query}". 

Para información más detallada, te recomiendo:
- 📖 Consultar nuestra [Guía del Estudiante](/guia-estudiante)
- 💬 Escribir a erasmus@instituto.edu
- 📞 Llamar al +34 912 345 678

¿Hay algo más en lo que pueda ayudarte?`;
  };

  const handleSendMessage = (content?: string) => {
    const messageContent = content || inputValue.trim();
    if (!messageContent) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageContent,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: getBotResponse(messageContent),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-eu shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-shadow"
            aria-label="Abrir chat de ayuda"
          >
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
              }}
              transition={{ 
                repeat: Infinity, 
                repeatDelay: 3,
                duration: 0.5 
              }}
            >
              <Bot className="w-8 h-8" />
            </motion.div>
            
            {/* Notification dot */}
            <span className="absolute top-0 right-0 w-4 h-4 bg-cyber-pink rounded-full border-2 border-white animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 'auto' : '600px'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)] bg-white dark:bg-dark-card rounded-bento shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-eu p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold">ErasmusAI</h3>
                  <p className="text-xs opacity-80">
                    {isTyping ? 'Escribiendo...' : 'Online - Respondo al instante'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  aria-label={isMinimized ? 'Expandir chat' : 'Minimizar chat'}
                >
                  <Minimize2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  aria-label="Cerrar chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-dark-bg">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-4 ${
                          message.isBot
                            ? 'bg-white dark:bg-dark-card shadow-sm rounded-bl-none'
                            : 'bg-eu-blue text-white rounded-br-none'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {message.isBot ? (
                            <Bot className="w-4 h-4 text-eu-blue dark:text-neon-green" />
                          ) : (
                            <User className="w-4 h-4" />
                          )}
                          <span className="text-xs opacity-60">
                            {message.timestamp.toLocaleTimeString('es-ES', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <div 
                          className={`text-sm leading-relaxed ${
                            message.isBot ? 'text-text-primary dark:text-gray-200' : ''
                          }`}
                          dangerouslySetInnerHTML={{ 
                            __html: message.content
                              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                              .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-eu-blue dark:text-neon-green underline">$1</a>')
                              .replace(/\n/g, '<br />')
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                  
                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white dark:bg-dark-card rounded-2xl rounded-bl-none p-4 shadow-sm">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Replies */}
                <div className="p-3 bg-gray-100 dark:bg-dark-card border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-text-secondary dark:text-gray-400 mb-2">
                    Preguntas frecuentes:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.map((reply) => (
                      <button
                        key={reply}
                        onClick={() => handleSendMessage(reply)}
                        className="px-3 py-1.5 text-xs bg-white dark:bg-dark-bg border border-gray-200 dark:border-gray-600 rounded-full hover:border-eu-blue dark:hover:border-neon-green hover:text-eu-blue dark:hover:text-neon-green transition-colors"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input */}
                <div className="p-4 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-3">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Escribe tu pregunta..."
                      className="flex-1 px-4 py-3 bg-gray-100 dark:bg-dark-bg rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-eu-blue dark:focus:ring-neon-green"
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      disabled={!inputValue.trim()}
                      className="px-4 py-3 bg-eu-blue dark:bg-neon-green text-white dark:text-dark-bg rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Enviar mensaje"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
