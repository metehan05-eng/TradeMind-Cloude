export const COUNTRY_RATES = {
  Almanya: { dutyBase: 12, vat: 19, freightPerKg: 3.4 },
  ABD: { dutyBase: 8.5, vat: 0, freightPerKg: 5.2 },
  İngiltere: { dutyBase: 10, vat: 20, freightPerKg: 3.8 },
  BAE: { dutyBase: 5, vat: 5, freightPerKg: 3.1 },
  Fransa: { dutyBase: 12, vat: 20, freightPerKg: 3.5 },
  Hollanda: { dutyBase: 12, vat: 21, freightPerKg: 3.3 }
};

export const CATEGORY_MODIFIER = {
  Tekstil: 0,
  Elektronik: -3,
  Gıda: 2,
  Makine: -4,
  Kimya: -1,
  Otomotiv: -2
};

export function calculateCustomsCosts({
  country = 'Almanya',
  category = 'Tekstil',
  hsCode = '6204.62.00',
  unitPrice = 25,
  quantity = 100,
  grossWeight = 70
}) {
  const price = Math.max(0, parseFloat(unitPrice) || 0);
  const qty = Math.max(1, parseFloat(quantity) || 1);
  const weight = Math.max(1, parseFloat(grossWeight) || 1);

  const countryCfg = COUNTRY_RATES[country] || COUNTRY_RATES.Almanya;
  const mod = CATEGORY_MODIFIER[category] ?? 0;
  const dutyRate = Math.max(0, countryCfg.dutyBase + mod);
  const vatRate = countryCfg.vat;

  const goodsValue = price * qty;
  const freightCost = Math.round(weight * countryCfg.freightPerKg);
  const cifValue = goodsValue + freightCost;
  const dutyAmount = Math.round((cifValue * dutyRate) / 100);
  const vatAmount = Math.round(((cifValue + dutyAmount) * vatRate) / 100);
  const totalImportCost = goodsValue + freightCost + dutyAmount + vatAmount;
  const recommendedSalePrice = Math.round(totalImportCost * 1.2);

  return {
    country,
    category,
    hsCode: (hsCode || '').trim() || 'Belirtilmedi',
    unitPrice: price,
    quantity: qty,
    grossWeight: weight,
    goodsValue,
    cifValue,
    dutyRate,
    dutyAmount,
    vatRate,
    vatAmount,
    freightCost,
    totalImportCost,
    recommendedSalePrice,
    unitRecommendedPrice: (recommendedSalePrice / qty).toFixed(2)
  };
}
