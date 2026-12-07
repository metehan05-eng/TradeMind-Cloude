import React, { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Ship,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Landmark,
  Loader2,
  X,
  ShieldAlert,
  CheckCircle2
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

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showRiskModal, setShowRiskModal] = useState(false);

  const handleRiskAnalysis = () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowRiskModal(true);
    }, 850);
  };

  return (
    <>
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
          <button
            className="gen-action-btn"
            onClick={handleRiskAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={14} className="spin" /> Risk Analizi Yapılıyor...
              </>
            ) : (
              <>
                <Sparkles size={14} /> AI Risk Analizi Yap
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Risk Analysis Modal */}
      {showRiskModal && (
        <div className="trade-modal-backdrop" onClick={() => setShowRiskModal(false)}>
          <div className="trade-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="trade-modal-header">
              <div className="flex-center gap-2">
                <div className="gen-card-icon alert-icon">
                  <ShieldAlert size={18} />
                </div>
                <div>
                  <h4 className="gen-card-title">AI Döviz &amp; Ticaret Risk Analizi</h4>
                  <span className="gen-card-subtitle">30 Günlük İhracat Portföyü Simülasyonu</span>
                </div>
              </div>
              <button
                className="icon-btn"
                onClick={() => setShowRiskModal(false)}
                title="Kapat"
              >
                <X size={16} />
              </button>
            </div>

            <div className="trade-modal-body">
              <div className="risk-modal-grid">
                <div className="risk-stat-box danger">
                  <span className="calc-metric-label">Döviz Kuru Riski</span>
                  <span className="risk-stat-val text-red">%2.3</span>
                  <span className="highlight-sub">EUR/TRY &amp; USD/TRY 30g volatilite</span>
                </div>

                <div className="risk-stat-box recommended">
                  <span className="calc-metric-label">Önerilen Aksiyon</span>
                  <span className="risk-stat-val text-green">Forward Sözleşmesi</span>
                  <span className="highlight-sub">Alacakların %50&apos;sinde kur sabitleme</span>
                </div>
              </div>

              <div className="risk-detail-list">
                <div className="risk-detail-row">
                  <CheckCircle2 size={15} className="text-green" />
                  <span>
                    <strong>Tahmini Kur Koruması:</strong> 30 günlük vadede ~<strong>$2,850</strong> (₺99,300) marj erozyonu önlenir.
                  </span>
                </div>
                <div className="risk-detail-row">
                  <CheckCircle2 size={15} className="text-accent-blue" />
                  <span>
                    <strong>Doğal Hedge Önerisi:</strong> Ham madde/navlun ödemelerinin €15,000 tutarındaki kısmını EUR tahsilatlarla eşleştirin.
                  </span>
                </div>
              </div>
            </div>

            <div className="gen-card-footer">
              <button
                className="gen-action-btn secondary"
                onClick={() => setShowRiskModal(false)}
              >
                Kapat
              </button>
              <button
                className="gen-action-btn"
                onClick={() => {
                  setShowRiskModal(false);
                  window.dispatchEvent(
                    new CustomEvent('send-chat-prompt', {
                      detail: "EUR/TRY kurundaki %2.3 risk için Forward Sözleşmesi hedge planı oluştur"
                    })
                  );
                }}
              >
                <Sparkles size={14} /> Sohbette Hedge Planı Oluştur
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TradeFinancialOverviewCard;
