import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Ship,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Landmark
} from 'lucide-react';

const TradeFinancialOverviewCard = ({ data }) => {
  const {
    expectedCashInflow = 125000,
    pendingReceivables = 45000,
    pendingNote = 'Vadesi yaklaşan',
    estimatedExportCosts = 32000,
    costsNote = 'Gümrük + Lojistik + Vergi',
    fxWarning = "EUR/TRY kurundaki %2'lik düşüş, tahmini kâr marjınızı %0.8 etkileyebilir.",
    netProjectedMargin = '+$93,000 Net Pozisyon'
  } = data || {};

  const handleRiskAnalysis = () => {
    window.dispatchEvent(
      new CustomEvent('send-chat-prompt', {
        detail: "EUR/TRY kurundaki %2'lik düşüş riskini ve bu ayki ihracat nakit akışımı detaylı analiz et"
      })
    );
  };

  return (
    <div className="gen-ui-card trade-overview-card">
      <div className="gen-card-header">
        <div className="flex-center gap-2">
          <div className="gen-card-icon">
            <Landmark size={18} />
          </div>
          <div>
            <h4 className="gen-card-title">Trade Financial Overview</h4>
            <span className="gen-card-subtitle">30 Günlük Nakit Akışı &amp; İhracat Maliyet Özeti</span>
          </div>
        </div>
        <span className="gen-pill success">
          <ShieldCheck size={13} /> Canlı Senkron
        </span>
      </div>

      {/* 3 Core Trade Financial KPIs */}
      <div className="trade-kpi-grid">
        <div className="trade-kpi-box inflow">
          <div className="trade-kpi-label">
            <ArrowUpRight size={14} className="text-green" />
            <span>Toplam Tahmini Nakit Girişi (30 Gün)</span>
          </div>
          <div className="trade-kpi-value text-green">
            ${expectedCashInflow.toLocaleString()}
          </div>
          <div className="trade-kpi-sub">Onaylı ihracat siparişleri</div>
        </div>

        <div className="trade-kpi-box receivables">
          <div className="trade-kpi-label">
            <Clock size={14} className="text-amber" />
            <span>Bekleyen Tahsilatlar</span>
          </div>
          <div className="trade-kpi-value">
            ${pendingReceivables.toLocaleString()}
          </div>
          <div className="trade-kpi-sub">{pendingNote}</div>
        </div>

        <div className="trade-kpi-box costs">
          <div className="trade-kpi-label">
            <Ship size={14} className="text-accent-blue" />
            <span>Tahmini İhracat Maliyetleri</span>
          </div>
          <div className="trade-kpi-value">
            ${estimatedExportCosts.toLocaleString()}
          </div>
          <div className="trade-kpi-sub">{costsNote}</div>
        </div>
      </div>

      {/* FX Risk Warning Banner */}
      <div className="trade-fx-warning">
        <div className="trade-fx-warning-icon">
          <AlertTriangle size={16} />
        </div>
        <div className="trade-fx-warning-body">
          <span className="trade-fx-warning-title">Döviz Kuru Riski Uyarısı</span>
          <p className="trade-fx-warning-text">{fxWarning}</p>
        </div>
      </div>

      {/* Footer & AI Action */}
      <div className="gen-card-footer">
        <div className="card-hint">
          <span>Tahmini Net: <strong>{netProjectedMargin}</strong></span>
        </div>
        <button className="gen-action-btn" onClick={handleRiskAnalysis}>
          <Sparkles size={14} /> AI Risk Analizi Yap
        </button>
      </div>
    </div>
  );
};

export default TradeFinancialOverviewCard;
