import React from 'react';
import { Calculator, Globe2, TrendingUp, CheckCircle2 } from 'lucide-react';

const CustomsSummaryCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="gen-ui-card">
      <div className="gen-card-header">
        <div className="flex-center gap-2">
          <div className="gen-card-icon">
            <Calculator size={18} />
          </div>
          <div>
            <h4 className="gen-card-title">
              Gümrük &amp; İhracat Maliyet Tablosu — {data.country} ({data.category})
            </h4>
            <span className="gen-card-subtitle">
              GTİP: {data.hsCode} • {data.quantity} Adet • {data.grossWeight} kg • FOB: ${data.goodsValue.toLocaleString()}
            </span>
          </div>
        </div>
        <span className="gen-pill success">
          <CheckCircle2 size={13} /> Canlı Hesaplama
        </span>
      </div>

      <div className="calc-breakdown-grid">
        <div className="calc-metric-item">
          <span className="calc-metric-label">Gümrük Vergisi</span>
          <span className="calc-metric-val">
            %{data.dutyRate} (${data.dutyAmount.toLocaleString()})
          </span>
        </div>
        <div className="calc-metric-item">
          <span className="calc-metric-label">KDV / VAT</span>
          <span className="calc-metric-val">
            %{data.vatRate} (${data.vatAmount.toLocaleString()})
          </span>
        </div>
        <div className="calc-metric-item">
          <span className="calc-metric-label">Tahmini Navlun Maliyeti</span>
          <span className="calc-metric-val">${data.freightCost.toLocaleString()}</span>
        </div>
      </div>

      <div className="calc-highlight-row">
        <div className="calc-highlight-box cost">
          <span className="highlight-label">
            <Globe2 size={14} /> Toplam İthalat Maliyeti
          </span>
          <span className="highlight-value text-red">
            ${data.totalImportCost.toLocaleString()}
          </span>
          <span className="highlight-sub">Mal bedeli + Navlun + Gümrük + KDV</span>
        </div>

        <div className="calc-highlight-box price">
          <span className="highlight-label">
            <TrendingUp size={14} /> Önerilen Satış Fiyatı (%20 Kâr)
          </span>
          <span className="highlight-value text-green">
            ${data.recommendedSalePrice.toLocaleString()}
          </span>
          <span className="highlight-sub">Birim başı: ${data.unitRecommendedPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default CustomsSummaryCard;
