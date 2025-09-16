"use client";

import { UIMessage } from "ai";
import { useEffect, useRef } from "react";
import ChatbotMessage from "./ChatbotMessage";
import { ChatbotLoading } from "./ChatLoading";

interface ChatbotMessagesProps {
  messages: UIMessage[];
  isLoading: boolean;
}

export default function ChatbotMessages({
  messages,
  isLoading,
}: ChatbotMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {/* Si no hay mensajes, mostrar mensaje de bienvenida */}
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-slate-900 font-bold text-xl">AI</span>
            </div>
            <h2 className="text-white text-xl font-semibold mb-2">
              ¡Hola! Soy tu asistente AI
            </h2>
            <p className="text-slate-300">
              Pregúntame lo que quieras y te ayudaré
            </p>
          </div>
        </div>
      )}

      {/* Si hay mensajes, mostrarlos */}
      {messages.map((message) => (
        <ChatbotMessage key={message.id} message={message} />
      ))}

      {isLoading && <ChatbotLoading />}

      <div ref={messagesEndRef} />
    </div>
  );
}
