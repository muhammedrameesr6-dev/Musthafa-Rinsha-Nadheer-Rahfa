import { useEffect, useState } from 'react';
import { DEFAULT_WISHES, WISHES_STORAGE_KEY } from '../data/weddingData';

export function WishesSection() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(WISHES_STORAGE_KEY);
    if (stored) {
      try {
        setWishes(JSON.parse(stored));
        return;
      } catch {
        // Fallback to defaults if stored JSON is malformed
      }
    }
    setWishes(DEFAULT_WISHES);
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(DEFAULT_WISHES));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    let updated;
    if (editingId) {
      updated = wishes.map((item) =>
        item.id === editingId
          ? { ...item, guest_name: name.trim(), message: message.trim() }
          : item,
      );
      setEditingId(null);
    } else {
      updated = [
        { id: `wish_${Date.now()}`, guest_name: name.trim(), message: message.trim() },
        ...wishes,
      ];
    }

    setWishes(updated);
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
    setName('');
    setMessage('');
    setSubmitting(false);
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this wish?')) return;
    const updated = wishes.filter((item) => item.id !== id);
    setWishes(updated);
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="mx-auto w-full max-w-md px-2">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-sm border border-[#b48935]/40 bg-[#fffdf8] p-5 shadow-[0_16px_36px_-18px_rgba(74,56,22,0.2)]"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          placeholder="Your name"
          required
          className="w-full border-b border-[#b48935]/40 bg-transparent px-1 py-2 text-base sm:text-lg text-[#2c2318] placeholder:text-[#7d6d56]/60 focus:border-[#9b7022] focus:outline-none"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder="Write your wishes & du'a for Musthafa, Rinsha, Nadheer & Rahfa"
          required
          className="w-full resize-none border-b border-[#b48935]/40 bg-transparent px-1 py-2 text-base sm:text-lg text-[#2c2318] placeholder:text-[#7d6d56]/60 focus:border-[#9b7022] focus:outline-none"
        />
        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 rounded-full border border-[#9b7022] bg-[#9b7022] px-5 py-3 font-['Cinzel'] text-xs tracking-[0.3em] text-[#fffdf8] transition hover:bg-[#825c18] disabled:opacity-60 shadow-md cursor-pointer"
          >
            {editingId ? 'UPDATE WISH' : 'SEND WISH'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName('');
                setMessage('');
              }}
              className="rounded-full border border-[#b48935]/60 px-4 text-xs tracking-widest text-[#8c641c] cursor-pointer"
            >
              CANCEL
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 space-y-3.5">
        {wishes.map((wish) => (
          <div
            key={wish.id}
            className="emerald-card rounded-sm p-4 text-[#2c2318] shadow-[0_12px_28px_-14px_rgba(74,56,22,0.16)] text-left"
          >
            <p className="whitespace-pre-wrap text-base sm:text-lg leading-relaxed font-serif text-[#2c2318]/90">
              {wish.message}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-[#b48935]/25 pt-2">
              <span className="font-['Cinzel'] text-xs tracking-[0.2em] text-[#9b7022] font-medium">
                — {wish.guest_name}
              </span>
              <div className="flex gap-3 text-xs tracking-widest text-[#8c641c]/80">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(wish.id);
                    setName(wish.guest_name);
                    setMessage(wish.message);
                  }}
                  className="hover:underline cursor-pointer"
                >
                  EDIT
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(wish.id)}
                  className="hover:underline cursor-pointer"
                >
                  DELETE
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
