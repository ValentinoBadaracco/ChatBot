import React from 'react';
import { Message as MessageType } from '../hooks/useChat';

interface Props {
  message: MessageType;
}


export default function Message({ message }: Props) {
  return (
    <div className={message.role === 'user' ? 'text-blue-600' : 'text-green-700'}>
      <strong>{message.role === 'user' ? 'Tú' : 'Bot'}:</strong> {message.content}
    </div>
  );
}
