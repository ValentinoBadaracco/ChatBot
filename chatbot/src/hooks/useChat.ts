import { useState } from 'react';

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function sendMessage(input: string) {
        const newMessages: Message[] = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ messages: newMessages })
            });
            const data = await response.json();
            const assistantMessage = data.choices?.[0]?.message?.content || 'Sin respuesta.';
            setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);
        } catch (err) {
            setError('Error al conectar con el modelo.');
        } finally {
            setLoading(false);
        }
    }

    return {
        messages,
        loading,
        error,
        sendMessage
    };
}