import React, { useState } from 'react';
import {
  Leaf,
  AlertTriangle,
  Factory,
  Flame,
  Calculator,
  ShieldAlert,
  Sparkles,
  FileWarning
} from 'lucide-react';

const CBAM_CATEGORIES = [
  { name: 'Demir-Çelik', factor: 1.0, euPrice: 68.4 },
  { name: 'Çimento', factor: 0.95, euPrice: 68.4 },
  { name: 'Alüminyum', factor: 1.15, euPrice: 68.4 },
  { name: 'Gübre', factor: 1.05, euPrice: 68.4 },
  { name: 'Elektrik', factor: 0.9, euPrice: 68.4 },
  { name: 'Hidrojen', factor: 1.1, euPrice: 68.4 }
];

const CbamCompliance = ({ onRequestAiReport }) => {
  const [sector, setSector] = useState('Demir-Çelik');
  const [emissions, setEmissions] = useState('120');
  const [cbamResult, setCbamResult] = useState(null);

  const handleCalculateCbam = (e) => {
    e.preventDefault();
    const tonCo2 = Math.max(0, parseFloat(emissions) || 0);
    const catCfg = CBAM_CATEGORIES.find((c) => c.name === sector) || CBAM_CATEGORIES[0];
    const estimatedCost = Math.round(tonCo2 * catCfg.euPrice * catCfg.factor);

    setCbamResult({
      sector,
      tonCo2,
      estimatedCost
    });
  };

  const handleRequestReport = () => {
    const prompt = `${cbamResult?.sector || sector} sektörü için ${cbamResult?.tonCo2 || emissions} ton CO2e emisyon değerine göre AB CBAM uyum raporu ve eksik belge listesi hazırla`;
    if (onRequestAiReport) {
      onRequestAiReport(prompt);
    } else {
      window.dispatchEvent(new CustomEvent('send-chat-prompt', { detail: prompt }));
    }
  };

  return (
    <div className="module-page-container">
      {/* Header */}
      <div className="module-page-header">
        <div className="flex-center gap-3">
          <div className="module-header-icon green-icon">
            <Leaf size={22} />
          </div>
          <div>
            <h2 className="module-title">Trade Compliance &amp; CBAM</h2>
            <p className="module-subtitle">
              AB Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM) Uyum Kontrol Paneli
            </p>
          </div>
        </div>
        <span className="gen-pill alert">
          <ShieldAlert size={13} /> Uyum Kontrolü Gerekli
        </span>
      </div>

      {/* Mandatory Warning Banner */}
      <div className="cbam-alert-banner">
        <AlertTriangle size={20} className="cbam-alert-icon" />
        <div>
          <strong>⚠️ AB CBAM (Karbon Sınır Düzenleme Mekanizması) kapsamındasınız.</strong>{' '}
          2026 itibarıyla karbon vergisi beyanı zorunludur.
        </div>
      </div>

      {/* CBAM Form Card */}
      <form className="module-card" onSubmit={handleCalculateCbam}>
        <div className="module-form-grid two-col">
          <div className="form-field">
            <label className="form-label">
              <Factory size={14} /> Ürün Kategorisi Seçimi
            </label>
            <select
              className="form-control"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
            >
              {CBAM_CATEGORIES.map((cat) => (
                <option key={cat.name} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">
              <Flame size={14} /> Üretim Emisyonu (ton CO2e)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="form-control"
              value={emissions}
              onChange={(e) => setEmissions(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="module-form-actions">
          <span className="form-hint">
            Güncel AB ETS referans karbon fiyatı: €68.40 / ton CO2e
          </span>
          <button type="submit" className="gen-action-btn module-submit-btn">
            <Calculator size={16} /> Karbon Vergisi Hesapla
          </button>
        </div>
      </form>

      {/* CBAM Result Card */}
      {cbamResult && (
        <div className="module-card result-summary-card">
          <div className="cbam-result-row">
            <div className="cbam-result-metrics">
              <div className="cbam-cost-block">
                <span className="calc-metric-label">Tahmini CBAM Maliyeti</span>
                <div className="cbam-cost-value">
                  €{cbamResult.estimatedCost.toLocaleString()}
                </div>
                <span className="highlight-sub">
                  {cbamResult.sector} • {cbamResult.tonCo2} ton CO2e bazlı
                </span>
              </div>

              <div className="cbam-status-block">
                <span className="calc-metric-label">Uyum Durumu</span>
                <div className="cbam-status-badge-red">
                  <FileWarning size={16} />
                  <span>Kırmızı (Belge eksik)</span>
                </div>
                <span className="highlight-sub">
                  Gömülü emisyon doğrulama beyanı ve tesis sertifikası eksik
                </span>
              </div>
            </div>

            <button
              type="button"
              className="gen-action-btn"
              onClick={handleRequestReport}
            >
              <Sparkles size={15} /> AI&apos;dan Uyum Raporu İste
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CbamCompliance;
