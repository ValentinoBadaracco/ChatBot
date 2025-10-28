// API Route para manejar requests al modelo LLM
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  // Mensaje de sistema para forzar respuestas en español
  const systemPrompt = {
    role: "system",
    content: "Responde siempre en español."
  };
  const messagesWithSystem = [systemPrompt, ...messages];

  const response = await fetch(`${process.env.OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:3000', // Cambia por tu dominio en producción
      'X-Title': 'ChatBot Next.js'
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL,
      messages: messagesWithSystem
    })
  });
  const data = await response.json();
  return NextResponse.json(data);



}
