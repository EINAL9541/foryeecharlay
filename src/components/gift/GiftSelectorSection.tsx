import { useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence } from 'framer-motion';
import { anniversaryConfig, type GiftOption } from '../../data/anniversaryConfig';
import { GiftCard } from './GiftCard';
import { GiftConfirmModal } from './GiftConfirmModal';
import { GiftVoucher } from './GiftVoucher';

const STORAGE_KEY = 'anniversary_2nd_gift_choice_v1';

interface SavedGiftChoice {
  giftId: string;
  chosenAtISO: string;
}

function readSavedChoice(): SavedGiftChoice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedGiftChoice>;
    if (typeof parsed.giftId !== 'string' || typeof parsed.chosenAtISO !== 'string') {
      return null;
    }
    const exists = anniversaryConfig.giftSection.gifts.some((g) => g.id === parsed.giftId);
    return exists ? { giftId: parsed.giftId, chosenAtISO: parsed.chosenAtISO } : null;
  } catch {
    return null;
  }
}

function firePastelConfetti() {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const colors = ['#F8D9C4', '#E6A48C', '#A8BFA0', '#F5B7B1', '#FDE68A', '#FFFDF9'];
  void confetti({
    particleCount: 75,
    spread: 75,
    origin: { y: 0.62 },
    colors,
  });

  window.setTimeout(() => {
    void confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.65 },
      colors,
    });
    void confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.65 },
      colors,
    });
  }, 220);
}

/**
 * Interactive Gift Selector with confirmation modal, confetti burst,
 * persistent localStorage voucher, and optional Formspree webhook notification.
 */
export function GiftSelectorSection() {
  const { couple, giftSection } = anniversaryConfig;
  const [savedChoice, setSavedChoice] = useState<SavedGiftChoice | null>(() => readSavedChoice());
  const [pendingGift, setPendingGift] = useState<GiftOption | null>(null);

  const selectedGift = savedChoice
    ? giftSection.gifts.find((g) => g.id === savedChoice.giftId) ?? null
    : null;

  const submitSilentWebhook = async (gift: GiftOption, chosenAtISO: string) => {
    const endpoint = giftSection.notifications.formspreeUrl.trim();
    if (!endpoint) return;

    try {
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          anniversary: couple.anniversaryLabel,
          from: couple.girlfriendName,
          to: couple.yourName,
          chosenGift: gift.title,
          giftId: gift.id,
          chosenAt: chosenAtISO,
        }),
      });
    } catch {
      // Silent optional webhook: never block the celebration UI
    }
  };

  const handleConfirmGift = () => {
    if (!pendingGift) return;

    const choice: SavedGiftChoice = {
      giftId: pendingGift.id,
      chosenAtISO: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
    } catch {
      // Ignore storage quota / privacy mode errors
    }

    setSavedChoice(choice);
    const confirmedGift = pendingGift;
    setPendingGift(null);

    firePastelConfetti();
    void submitSilentWebhook(confirmedGift, choice.chosenAtISO);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSavedChoice(null);
  };

  return (
    <section
      id="panel-gift"
      role="tabpanel"
      aria-labelledby="tab-gift"
      className="space-y-8"
    >
      <div className="text-center">
        <span className="inline-block rounded-full border border-paper-border bg-peach-soft px-3.5 py-1 text-xs font-semibold text-terracotta-dark">
          Your Year Two Surprise
        </span>
        <h2 className="mt-2 font-hand text-4xl font-bold text-espresso sm:text-5xl">
          {giftSection.title}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-espresso-muted sm:text-base">
          {selectedGift
            ? `Yay! You locked in your ${couple.anniversaryLabel} gift. Screenshot or send your voucher anytime!`
            : giftSection.subtitle}
        </p>
      </div>

      {selectedGift && savedChoice ? (
        <GiftVoucher
          gift={selectedGift}
          chosenAtISO={savedChoice.chosenAtISO}
          onReset={handleReset}
        />
      ) : (
        <div
          className={
            giftSection.gifts.length <= 2
              ? 'mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2'
              : 'grid grid-cols-1 gap-6 md:grid-cols-3'
          }
        >
          {giftSection.gifts.map((gift) => (
            <GiftCard key={gift.id} gift={gift} onSelect={setPendingGift} />
          ))}
        </div>
      )}

      <AnimatePresence>
        {pendingGift && (
          <GiftConfirmModal
            gift={pendingGift}
            onConfirm={handleConfirmGift}
            onCancel={() => setPendingGift(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
