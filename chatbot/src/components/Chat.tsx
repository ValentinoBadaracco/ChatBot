'use client'
import { useChat } from "@/hooks/useChat";
import { use, useState } from "react";
import Message from './Message';


export default function Chat() {
  const { messages, loading, error, sendMessage } = useChat();
  const [input, setInput] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };





  return (
    <div className="flex flex-col gap-10  w-full p-4 ">
      {messages.length === 0 && (
      <div className="text-gray-400 text-center text-lg">¡Empieza la conversación!</div>
    )}

      {messages.map((msg, idx) => (
        <Message key={idx} message={msg} />
      ))}
        {loading && <div className="text-blue text-center">El bot está escribiendo...</div>}



      <form onSubmit={handleSubmit} className="flex gap-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} 
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300"

        disabled={loading}
        />
        <button type="submit"
          className="bg-blue-500 text-white px-4 py-1 rounded"
          disabled={loading || !input.trim()}

        >
          Enviar</button>
      </form>
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {loading && <div className="text-blue-500 mt-2">Cargando...</div>}

    </div>
  );
}
