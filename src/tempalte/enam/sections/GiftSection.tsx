import React from 'react';
import { Gift, MapPin, Copy } from 'lucide-react';
import { useTemplateEnamData } from '../context';
import { InteractiveAtmCard3D } from '../../CardAtm/InteractiveAtmCard3D';

interface GiftSectionProps {
  onShowToast: (msg: string) => void;
}

export const GiftSection: React.FC<GiftSectionProps> = ({ onShowToast }) => {
  const { data } = useTemplateEnamData();
  const hasBanks = Boolean(data.banks && data.banks.length > 0);
  const hasAddress = Boolean(data.giftAddress?.address);
  if (!hasBanks && !hasAddress) return null;

  const handleCopyText = (label: string, value: string) => {
    const clean = label.toLowerCase().includes('alamat') ? value : value.replace(/\s/g, '');
    navigator.clipboard?.writeText(clean).then(
      () => onShowToast(`${label} tersalin: ${value}`),
      () => onShowToast(`${label}: ${value}`)
    );
  };

  return (
    <section className="p-[30px_24px] text-center bg-[var(--ibg2)]">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Tanda Kasih</p>
      <h2 className="font-serif-enam text-[1.7rem] mt-2 mb-0 font-bold">Amplop Digital &amp; Kado</h2>
      <div className="rule" />
      <p className="text-[var(--isoft)] max-w-[44ch] mx-auto mb-[18px] text-[0.9rem] leading-[1.65]">
        Doa restu adalah hadiah terindah. Jika berkenan memberi tanda kasih, silakan salin nomor rekening melalui kartu ATM 3D di bawah ini.
      </p>

      {hasBanks && (
        <div className="space-y-4">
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
        <div className="max-w-[380px] mx-auto mt-5 rounded-2xl bg-[var(--isurface)] border border-[var(--iline)] p-4 text-center">
          <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-[var(--iprimary)]">
            <Gift className="w-3.5 h-3.5" />
            Kirim Kado Fisik
          </div>
          {data.giftAddress.recipient && (
            <p className="mt-2 mb-0 text-[0.86rem] font-bold">{data.giftAddress.recipient}</p>
          )}
          <p className="mt-1 mb-0 text-[0.82rem] text-[var(--isoft)] flex items-start justify-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0 mt-1" />
            <span>{data.giftAddress.address}</span>
          </p>
          <button
            type="button"
            onClick={() => handleCopyText('Alamat kado', data.giftAddress!.address)}
            className="mt-3 inline-flex items-center gap-1.5 border-0 cursor-pointer text-[0.74rem] font-extrabold bg-[var(--ideep)] text-[#fdfbf3] px-4 py-2 rounded-full"
          >
            <Copy className="w-3.5 h-3.5" />
            Salin Alamat
          </button>
        </div>
      )}
    </section>
  );
};
