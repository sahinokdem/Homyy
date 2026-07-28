const currencyFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0,
});

export const formatPrice = (value) => currencyFormatter.format(Number(value ?? 0));

export const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export const formatTime = (isoString) =>
  new Date(isoString).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

export const LISTING_TYPE_LABELS = {
  EV_ODA: 'Ev / Oda Müsait',
  EV_ARKADASI: 'Ev Arkadaşı Aranıyor',
  ESYA: 'Eşya İlanı',
};

export const APPLICATION_STATUS_LABELS = {
  BEKLEMEDE: 'Beklemede',
  KABUL_EDILDI: 'Kabul Edildi',
  REDDEDILDI: 'Reddedildi',
};

export const ROLE_LABELS = {
  OGRENCI: 'Öğrenci',
  EV_SAHIBI: 'Ev Sahibi',
};
