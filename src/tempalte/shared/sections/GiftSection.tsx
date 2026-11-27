import React from 'react';
import { Gift, MapPin, Copy } from 'lucide-react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';
import { InteractiveAtmCard3D } from '../../CardAtm/InteractiveAtmCard3D';

interface GiftSectionProps {
  onShowToast: (msg: string) => void;
}

export const GiftSection: React.FC<GiftSectionProps> = ({ onShowToast }) => {
  const { data } = useThemedTemplateData();
  const hasBanks = Boolean(data.banks && data.banks.length > 0);
  const hasAddress = Boolean(data.giftAddress?.address);
  if (!hasBanks && !hasAddress) return null;

  const handleCopyText = (label: string, value: string) => {
    const clean = label.toLowerCase().includes('alamat') ? value : value.replace(/\s/g, '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(
        () => onShowToast(`${label} tersalin: ${value}`),
        () => onShowToast(`Catat manual ya: ${value}`)
      );
    } else {
      onShowToast(`${label}: ${value}`);
    }
  };

  return (
    <section className="relative overflow-hidden py-10 px-5 sm:px-6 text-center bg-[var(--ibg2)]">
      <SectionFloral variant="alt" />

      <div className="relative z-[1] max-w-[440px] mx-auto">
        <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)] m-0">
          Tanda Kasih
        </p>
        <h2 className="font-serif-themed text-[1.8rem] mt-1.5 mb-0 font-bold text-[var(--iink)]">
          Amplop Digital &amp; Kado
        </h2>
        <div className="rule" />
        <p className="text-[var(--isoft)] max-w-[42ch] mx-auto mb-6 text-[0.88rem] leading-[1.65]">
          Doa restu adalah hadiah terindah. Jika berkenan memberi tanda kasih, silakan pilih kartu ATM 3D di bawah ini untuk menyalin nomor rekening.
        </p>

        {hasBanks && (
          <div className="space-y-5">
            {data.banks.map((b, idx) => (
              <div key={`${b.bank}-${b.num}-${idx}`} className="mx-auto max-w-[360px]">
                <InteractiveAtmCard3D
                  bankName={b.bank}
                  accountNumber={b.num}
                  holderName={b.name.replace(/^a\.n\.\s*/i, '')}
                  onCopy={(num, label) => handleCopyText(label || `Nomor ${b.bank}`, num)}
                  compact={false}
                  interactive={true}
                />
              </div>
            ))}
          </div>
        )}

        {hasAddress && data.giftAddress && (
          <div className="max-w-[380px] mx-auto mt-6 rounded-3xl bg-[var(--isurface)] border border-[var(--iline)] p-5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.07)]">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ibg2)] border border-[var(--iline)] px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.2em] text-[var(--iprimary)]">
              <Gift className="w-3.5 h-3.5 text-[var(--iaccent)]" />
              Kirim Kado Fisik
            </div>
            {data.giftAddress.recipient && (
              <p className="mt-2.5 mb-0 text-[0.88rem] font-bold text-[var(--iink)]">
                Penerima: {data.giftAddress.recipient}
                {data.giftAddress.phone ? ` (${data.giftAddress.phone})` : ''}
              </p>
            )}
            <p className="mt-1.5 mb-0 text-[0.82rem] text-[var(--isoft)] leading-[1.6] flex items-start justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--iaccent)] shrink-0 mt-1" />
              <span>{data.giftAddress.address}</span>
            </p>
            {data.giftAddress.notes && (
              <p className="mt-1 mb-0 text-[0.75rem] italic text-[var(--isoft)]">
                Catatan: {data.giftAddress.notes}
              </p>
            )}
            <button
              type="button"
              onClick={() => handleCopyText('Alamat kado', data.giftAddress!.address)}
              className="mt-3.5 inline-flex items-center gap-1.5 border-0 cursor-pointer text-[0.76rem] font-extrabold bg-[linear-gradient(135deg,var(--iprimary),var(--ideep))] text-[#fdfbf3] px-4 py-2 rounded-full shadow-sm hover:opacity-95"
            >
              <Copy className="w-3.5 h-3.5" />
              Salin Alamat
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
