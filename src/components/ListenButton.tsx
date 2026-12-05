import React, { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Language } from '../types';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';

interface ListenButtonProps {
  text: string;
  lang: Language;
  listenLabel: string;
  stopLabel: string;
}

export const ListenButton: React.FC<ListenButtonProps> = ({
  text,
  lang,
  listenLabel,
  stopLabel,
}) => {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [lang, text]);

  if (!isSpeechSupported()) return null;

  const handleToggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakText(text, lang, () => setSpeaking(false));
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        speaking
          ? 'bg-[#B45309] text-white border-[#B45309]'
          : 'bg-[#FAF9F5] text-[#14532D] border-[#D6D0C4] hover:bg-[#F2EFE8]'
      }`}
    >
      {speaking ? (
        <>
          <Square className="w-3.5 h-3.5 fill-current" />
          <span>{stopLabel}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4" />
          <span>{listenLabel}</span>
        </>
      )}
    </button>
  );
};
