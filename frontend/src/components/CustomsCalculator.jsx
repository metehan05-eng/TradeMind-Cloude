import React, { useState } from 'react';
import {
  Calculator,
  Globe2,
  Package,
  Hash,
  DollarSign,
  Layers,
  Scale,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const COUNTRY_RATES = {
  Almanya: { dutyBase: 12, vat: 19, freightPerKg: 3.4 },
  ABD: { dutyBase: 8.5, vat: 0, freightPerKg: 5.2 },
  İngiltere: { dutyBase: 10, vat: 20, freightPerKg: 3.8 },
  BAE: { dutyBase: 5, vat: 5, freightPerKg: 3.1 },
  Fransa: { dutyBase: 12, vat: 20, freightPerKg: 3.5 },
  Hollanda: { dutyBase: 12, vat: 21, freightPerKg: 3.3 }
};

const CATEGORY_MODIFIER = {
  Tekstil: 0,
  Elektronik: -3,
  Gıda: 2,
  Makine: -4,
  Kimya: -1,
  Otomotiv: -2
};

const CustomsCalculator = () => {
  const [country, setCountry] = useState('Almanya');
  const [category, setCategory] = useState('Tekstil');
  const [hsCode, setHsCode] = useState('6204.62.00');
  const [unitPrice, setUnitPrice] = useState('25');
  const [quantity, setQuantity] = useState('500');
  const [grossWeight, setGrossWeight] = useState('350');
  const [result, setResult] = useState(null);

  const handleCalculate = (e) => {
    e.preventDefault();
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

    setResult({
      country,
      category,
      hsCode: hsCode.trim() || 'Belirtilmedi',
      goodsValue,
      dutyRate,
      dutyAmount,
      vatRate,
      vatAmount,
      freightCost,
      totalImportCost,
      recommendedSalePrice,
      unitRecommendedPrice: (recommendedSalePrice / qty).toFixed(2)
    });
  };

  return (
    <div className="module-page-container">
      {/* Header */}
      <div className="module-page-header">
        <div className="flex-center gap-3">
          <div className="module-header-icon">
            <Calculator size={22} />
          </div>
          <div>
            <h2 className="module-title">Customs &amp; Duty Calculator</h2>
            <p className="module-subtitle">
              Hedef pazarlar için gümrük vergisi, KDV/VAT, navlun ve önerilen satış fiyatı simülasyonu
            </p>
          </div>
        </div>
        <span className="gen-pill success">
          <CheckCircle2 size={13} /> 2026 Tarife Demo Verisi
        </span>
      </div>

      {/* Form Card */}
      <form className="module-card" onSubmit={handleCalculate}>
        <div className="module-form-grid">
          <div className="form-field">
            <label className="form-label">
              <Globe2 size={14} /> Hedef Ülke / Bölge
            </label>
            <select
              className="form-control"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              {Object.keys(COUNTRY_RATES).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">
              <Package size={14} /> Ürün Kategorisi
            </label>
            <select
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {Object.keys(CATEGORY_MODIFIER).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">
              <Hash size={14} /> Ürün GTİP Kodu (Opsiyonel)
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Örn: 6204.62.00"
              value={hsCode}
              onChange={(e) => setHsCode(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              <DollarSign size={14} /> Ürün Birim Fiyatı ($)
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              className="form-control"
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              <Layers size={14} /> Miktar (Adet)
            </label>
            <input
              type="number"
              min="1"
              className="form-control"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label">
              <Scale size={14} /> Toplam Brüt Ağırlık (kg)
            </label>
            <input
              type="number"
              min="1"
              step="0.1"
              className="form-control"
              value={grossWeight}
              onChange={(e) => setGrossWeight(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="module-form-actions">
          <span className="form-hint">
            <AlertCircle size={14} /> Hesaplamalar CIF değer ve tahmini hava/deniz karma navlun baz alınarak yapılır.
          </span>
          <button type="submit" className="gen-action-btn module-submit-btn">
            <Calculator size={16} /> Hesapla <ArrowRight size={15} />
          </button>
        </div>
      </form>

      {/* Summary Result Card */}
      {result && (
        <div className="module-card result-summary-card">
          <div className="gen-card-header">
            <div>
              <h4 className="gen-card-title">
                Maliyet ve Fiyatlandırma Özet Kartı — {result.country} ({result.category})
              </h4>
              <span className="gen-card-subtitle">
                GTİP: {result.hsCode} • Mal Bedeli (FOB): ${result.goodsValue.toLocaleString()}
              </span>
            </div>
            <span className="gen-pill success">Hesaplandı</span>
          </div>

          <div className="calc-breakdown-grid">
            <div className="calc-metric-item">
              <span className="calc-metric-label">Gümrük Vergisi</span>
              <span className="calc-metric-val">
                %{result.dutyRate} (${result.dutyAmount.toLocaleString()})
              </span>
            </div>

            <div className="calc-metric-item">
              <span className="calc-metric-label">KDV / VAT</span>
              <span className="calc-metric-val">
                %{result.vatRate} (${result.vatAmount.toLocaleString()})
              </span>
            </div>

            <div className="calc-metric-item">
              <span className="calc-metric-label">Tahmini Navlun Maliyeti</span>
              <span className="calc-metric-val">
                ${result.freightCost.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="calc-highlight-row">
            <div className="calc-highlight-box cost">
              <span className="highlight-label">Toplam İthalat Maliyeti</span>
              <span className="highlight-value text-red">
                ${result.totalImportCost.toLocaleString()}
              </span>
              <span className="highlight-sub">Mal bedeli + Navlun + Gümrük + KDV</span>
            </div>

            <div className="calc-highlight-box price">
              <span className="highlight-label">
                <TrendingUp size={14} /> Önerilen Satış Fiyatı (%20 Kâr Marjı ile)
              </span>
              <span className="highlight-value text-green">
                ${result.recommendedSalePrice.toLocaleString()}
              </span>
              <span className="highlight-sub">
                Birim başı önerilen: ${result.unitRecommendedPrice}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomsCalculator;
