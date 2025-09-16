import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, UIMessage } from "ai";
import { useCallback, useMemo, useState } from "react";

interface UseCustomChatProps {
  api: string;
}

interface UseCustomChatResult {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  messages: UIMessage[];
  sendMessage: (message: UIMessage) => void;
  status: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

// PATRON FACADE
// Este hook actúa como una fachada que simplifica la interacción con la librería de chat.
// gestión de estado centralizado
// performance: uso de useCallback para funciones handleInputChange y handleSubmit y useMemo para el transporte,
// evitando re-renderizados innecesarios
// interfaz clara: define claramente las propiedades de entrada y salida del hook, facilitando su uso en componentes funcionales.
export const useCustomChat = ({
  api,
}: UseCustomChatProps): UseCustomChatResult => {
  const [input, setInput] = useState<string>("");

  const chat = useChat({
    transport: useMemo(() => new DefaultChatTransport({ api }), [api]),
  });

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(e.target.value);
    },
    [setInput]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const trimmedInput = input.trim();
      if (trimmedInput) {
        chat.sendMessage({ text: trimmedInput });
        setInput("");
      }
    },
    [chat.sendMessage, input, setInput]
  );

  return {
    input,
    setInput,
    messages: chat.messages,
    sendMessage: chat.sendMessage,
    status: chat.status,
    handleInputChange,
    handleSubmit,
  };
};
