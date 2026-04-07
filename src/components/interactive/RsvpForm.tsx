import { useState } from 'react';
import { Minus, Plus, Check, XCircle } from 'lucide-react';

type Step = 'form' | 'confirmed' | 'declined';

interface GuestCount {
  adults: number;
  youth: number;
  children: number;
}

function Counter({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gold-200">
      <span className="font-body text-lg text-zinc-700">{label}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          className="w-9 h-9 rounded-full border border-gold-400 text-gold-600 flex items-center justify-center hover:bg-gold-50 transition-colors"
          aria-label={`Disminuir ${label}`}
        >
          <Minus size={16} />
        </button>
        <span className="font-display text-2xl w-8 text-center tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="w-9 h-9 rounded-full border border-gold-400 text-gold-600 flex items-center justify-center hover:bg-gold-50 transition-colors"
          aria-label={`Aumentar ${label}`}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}

export default function RsvpForm() {
  const [step, setStep] = useState<Step>('form');
  const [guests, setGuests] = useState<GuestCount>({
    adults: 0,
    youth: 0,
    children: 0,
  });
  const [name, setName] = useState('');

  const totalGuests = guests.adults + guests.youth + guests.children;

  const handleConfirm = () => {
    if (!name.trim() || totalGuests === 0) return;
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
          <Check size={32} className="text-green-600" />
        </div>
        <h3 className="font-display text-2xl text-gold-600">¡Confirmado!</h3>
        <p className="font-body text-lg text-zinc-600">
          Gracias, {name}. Te esperamos con {totalGuests} {totalGuests === 1 ? 'persona' : 'personas'}.
        </p>
      </div>
    );
  }

  if (step === 'declined') {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center mx-auto">
          <XCircle size={32} className="text-zinc-400" />
        </div>
        <h3 className="font-display text-2xl text-zinc-600">Te extrañaremos</h3>
        <p className="font-body text-lg text-zinc-500">
          Lamentamos que no puedas acompañarnos. ¡Te tendremos presente!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {/* Name input */}
      <div>
        <label htmlFor="guest-name" className="block font-display text-sm tracking-widest uppercase text-gold-600 mb-2">
          Tu nombre
        </label>
        <input
          id="guest-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre completo"
          className="w-full px-4 py-3 border border-gold-300 rounded-sm bg-white/80 font-body text-lg text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
        />
      </div>

      {/* Guest counters */}
      <div>
        <Counter
          label="Adultos"
          value={guests.adults}
          onChange={(v) => setGuests((prev) => ({ ...prev, adults: v }))}
        />
        <Counter
          label="Jóvenes (13-17)"
          value={guests.youth}
          onChange={(v) => setGuests((prev) => ({ ...prev, youth: v }))}
        />
        <Counter
          label="Niños (0-12)"
          value={guests.children}
          onChange={(v) => setGuests((prev) => ({ ...prev, children: v }))}
        />
      </div>

      {/* Action buttons */}
      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!name.trim() || totalGuests === 0}
          className="flex-1 py-3 px-6 bg-gold-400 text-white font-display text-sm tracking-widest uppercase rounded-sm hover:bg-gold-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Confirmar
        </button>
        <button
          type="button"
          onClick={() => setStep('declined')}
          className="flex-1 py-3 px-6 border border-zinc-300 text-zinc-600 font-display text-sm tracking-widest uppercase rounded-sm hover:bg-zinc-50 transition-colors"
        >
          No Asistiré
        </button>
      </div>
    </div>
  );
}
