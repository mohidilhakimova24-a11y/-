
import React, { useEffect, useRef } from 'react';
import { GameMessage, Character } from '../types';

interface GameLogProps {
  messages: GameMessage[];
}

const getCharacterStyle = (character: Character) => {
  switch (character) {
    case Character.ASTROBOT:
      return 'text-cyan-300 border-cyan-500/50';
    case Character.LYRA:
      return 'text-fuchsia-400 border-fuchsia-500/50';
    case Character.NECRON:
      return 'text-red-500 border-red-500/50 animate-pulse';
    case Character.PLAYER:
      return 'text-green-300 border-green-500/50 text-right ml-auto';
    case Character.SYSTEM:
      return 'text-yellow-400 border-yellow-500/50 italic';
    case Character.NARRATOR:
    default:
      return 'text-gray-300 border-gray-600/50';
  }
};

const getCharacterName = (character: Character) => {
    switch(character) {
        case Character.ASTROBOT: return 'АстроБот 🤖';
        case Character.LYRA: return 'Лира 👽';
        case Character.NECRON: return 'Некрон-Туманус 🌑';
        case Character.PLAYER: return 'Вы';
        default: return null;
    }
}


const GameLog: React.FC<GameLogProps> = ({ messages }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-grow bg-black/30 p-4 rounded-lg overflow-y-auto space-y-4 my-4 h-96 md:h-auto border border-gray-700">
      {messages.map((msg, index) => (
        <div key={index} className={`flex flex-col ${msg.character === Character.PLAYER ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-2xl p-3 rounded-lg border ${getCharacterStyle(msg.character)}`}>
                {getCharacterName(msg.character) && <p className="font-bold mb-1 text-sm">{getCharacterName(msg.character)}</p>}
                <p className={`whitespace-pre-wrap ${msg.isProblem ? 'text-2xl font-bold text-white' : ''}`}>{msg.text}</p>
            </div>
        </div>
      ))}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default GameLog;
