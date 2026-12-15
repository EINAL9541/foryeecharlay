import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Heart, RotateCcw, Send, Share2 } from 'lucide-react';
import { anniversaryConfig, type GiftOption } from '../../data/anniversaryConfig';
import { interpolateTemplate } from '../../utils/timeTogether';
import { WashiTape } from '../common/WashiTape';
import { GiftIcon } from './GiftCard';

interface GiftVoucherProps {
  gift: GiftOption;
  chosenAtISO: string;
  onReset: () => void;
}

/**
 * Official 2nd Anniversary Gift Voucher keepsake card with share/copy helpers.
 */
export function GiftVoucher({ gift, chosenAtISO, onReset }: GiftVoucherProps) {
  const { couple, giftSection } = anniversaryConfig;
  const { notifications } = giftSection;
  const [copied, setCopied] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(chosenAtISO));

  const shareMessage = interpolateTemplate(notifications.shareMessageTemplate, {
    giftTitle: gift.title,
  });

  const handleCopyAndShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareMessage);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareMessage;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3200);
    } catch {
      // Fallback: if clipboard fails, attempt native share if present
      if (navigator.share) {
        void navigator.share({ text: shareMessage });
      }
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: giftSection.voucherTitle,
        text: shareMessage,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const telegramHref = notifications.telegramUsername
    ? `https://t.me/${notifications.telegramUsername.replace(/^@/, '')}?text=${encodeURIComponent(shareMessage)}`
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      className="mx-auto max-w-xl space-y-6"
    >
      {/* Keepsake Voucher Card */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-[#DFC7B1] bg-gradient-to-br from-[#FFFDF9] via-[#FDF5EC] to-[#F9E8D9] p-5 sm:p-8 paper-shadow voucher-perforated">
        <WashiTape
          color="sage"
          className="absolute -top-2.5 left-10 -rotate-3"
        />
        <WashiTape
          color="rose"
          className="absolute -top-2.5 right-10 rotate-3"
        />

        <div className="rounded-2xl border-2 border-dashed border-terracotta/65 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper-border pb-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-terracotta-dark uppercase">
                <Heart className="h-3.5 w-3.5 fill-terracotta text-terracotta-dark" aria-hidden="true" />
                {couple.anniversaryLabel} Keepsake
              </p>
              <h3 className="mt-1 font-hand text-3xl font-bold text-espresso sm:text-4xl">
                {giftSection.voucherTitle}
              </h3>
            </div>

            <div className="rounded-xl border border-paper-border bg-paper/80 px-3 py-1.5 text-right text-xs">
              <div className="font-semibold text-espresso-muted">Claimed On</div>
              <div className="font-bold text-espresso">{formattedDate}</div>
            </div>
          </div>

          <div className="my-6 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-terracotta bg-paper text-terracotta-dark shadow-xs">
              <GiftIcon iconName={gift.iconName} className="h-10 w-10" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-espresso-muted uppercase">
                Reserved Specially For {couple.girlfriendName}
              </span>
              <h4 className="font-hand text-4xl leading-tight font-bold text-espresso">
                {gift.title}
              </h4>
              <p className="text-sm font-medium italic text-espresso-muted">
                &ldquo;{gift.subtitle}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-paper-border pt-4 sm:flex-row">
            <div className="text-xs text-espresso-muted">
              From <strong className="text-espresso">{couple.yourName}</strong>, with all my love ♡
            </div>

            {/* Tilted Ink Stamp */}
            <div className="-rotate-3 rounded-lg border-2 border-sage-dark/80 bg-sage-soft/75 px-3.5 py-1.5 text-center shadow-xs">
              <span className="font-hand text-xl leading-none font-bold text-sage-dark">
                {giftSection.voucherStamp}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Share / Copy Action Panel */}
      <div className="rounded-2xl border border-paper-border bg-paper p-5 text-center paper-shadow">
        <p className="text-sm font-medium text-espresso">
          Tap below so {couple.yourName} knows which gift you picked!
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyAndShare}
            className="inline-flex items-center gap-2 rounded-full bg-terracotta-dark px-6 py-3 text-sm font-semibold text-paper shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#B86A53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Message Copied! Send it to me ♡</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Send My Choice to You</span>
              </>
            )}
          </button>

          {telegramHref && (
            <a
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sage bg-sage-soft px-5 py-3 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage/35"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Open in Telegram</span>
            </a>
          )}

          {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-paper-border bg-cream px-4 py-3 text-sm font-semibold text-espresso-muted transition-colors hover:bg-peach-soft hover:text-espresso"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Share</span>
            </button>
          )}
        </div>

        <p className="mt-3 rounded-xl bg-cream px-3 py-2 text-xs text-espresso-muted">
          Message preview: <span className="font-semibold text-espresso">&ldquo;{shareMessage}&rdquo;</span>
        </p>

        <button
          type="button"
          onClick={onReset}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-espresso-muted underline decoration-paper-border underline-offset-4 transition-colors hover:text-terracotta-dark"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>{giftSection.resetLinkText}</span>
        </button>
      </div>
    </motion.div>
  );
}
