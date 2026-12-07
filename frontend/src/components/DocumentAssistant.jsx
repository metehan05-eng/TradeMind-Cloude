import React, { useState } from 'react';
import {
  FileText,
  Plus,
  CheckCircle2,
  Building2,
  Hash,
  Package,
  Sparkles,
  Copy,
  Check
} from 'lucide-react';

const DOCUMENT_TEMPLATES = {
  proforma: {
    id: 'proforma',
    label: 'Proforma Fatura',
    headerTitle: 'TradeMind AI - Proforma Invoice',
    docNoPrefix: 'PI-2026',
    incoterms: 'CIF Hamburg (Incoterms 2020)',
    customerName: 'Nordic Trade GmbH',
    customerAddress: 'Speicherstadt 42, 20457 Hamburg, Almanya',
    customerTaxId: 'DE-298451209',
    hsCode: '6204.62.00',
    productName: 'Pamuklu Endüstriyel İş Pantolonu (Seri A)',
    quantity: '500 Adet',
    unitPrice: '$25.00',
    fobAmount: '$12,500.00',
    freightCost: '$1,190.00',
    totalAmount: '$13,690.00',
    notes: 'Ödeme Şekli: %30 Peşin, %70 B/L ibrazında. Geçerlilik: 15 Gün.'
  },
  commercial: {
    id: 'commercial',
    label: 'Ticari Fatura',
    headerTitle: 'TradeMind AI - Commercial Invoice',
    docNoPrefix: 'CI-2026',
    incoterms: 'FOB Ambarlı / İstanbul',
    customerName: 'EuroLogistics Supply B.V.',
    customerAddress: 'Waalhaven Oostzijde 85, 3087 BM Rotterdam, Hollanda',
    customerTaxId: 'NL-814209311B01',
    hsCode: '8481.80.99',
    productName: 'Paslanmaz Endüstriyel Vana Grubu (DN50)',
    quantity: '200 Adet',
    unitPrice: '$110.00',
    fobAmount: '$22,000.00',
    freightCost: '$0.00 (FOB)',
    totalAmount: '$22,000.00',
    notes: 'Menşe Ülke: Türkiye. EUR.1 / ATR.1 dolaşım belgesi ektedir.'
  },
  quotation: {
    id: 'quotation',
    label: 'Fiyat Teklifi',
    headerTitle: 'TradeMind AI - Export Quotation',
    docNoPrefix: 'QT-2026',
    incoterms: 'DAP Londra (UK)',
    customerName: 'Thames Retail Distribution Ltd.',
    customerAddress: '14 Canary Wharf, London E14 5AB, İngiltere',
    customerTaxId: 'GB-773190442',
    hsCode: '3923.10.90',
    productName: 'Geri Dönüştürülmüş Modüler Ambalaj Kasası',
    quantity: '1,000 Adet',
    unitPrice: '$14.50',
    fobAmount: '$14,500.00',
    freightCost: '$1,450.00',
    totalAmount: '$15,950.00',
    notes: 'Teslim Süresi: Sipariş onayından itibaren 12 iş günü.'
  },
  atr1: {
    id: 'atr1',
    label: 'ATR.1 Belgesi',
    headerTitle: 'TradeMind AI - A.TR.1 Movement Certificate',
    docNoPrefix: 'ATR-2026',
    incoterms: 'AB - Türkiye Gümrük Birliği',
    customerName: 'RheinMetallbau AG',
    customerAddress: 'Industriestrasse 18, 40210 Düsseldorf, Almanya',
    customerTaxId: 'DE-119043882',
    hsCode: '7308.90.98',
    productName: 'Galvanizli Çelik Konstrüksiyon Bağlantı Elemanı',
    quantity: '4,200 kg (18 Palet)',
    unitPrice: '$3.80 / kg',
    fobAmount: '$15,960.00',
    freightCost: '$980.00',
    totalAmount: '$16,940.00',
    notes: 'Gümrük Birliği kapsamında AB ithalatında %0 gümrük vergisi muafiyeti sağlar.'
  }
};

const DocumentAssistant = ({ onSendToChat }) => {
  const [selectedTemplate, setSelectedTemplate] = useState('proforma');
  const [docCounter, setDocCounter] = useState(418);
  const [copied, setCopied] = useState(false);

  const doc = DOCUMENT_TEMPLATES[selectedTemplate];
  const docNumber = `${doc.docNoPrefix}-0${docCounter}`;

  const handleNewDocument = () => {
    setDocCounter((prev) => prev + 1);
  };

  const handleCopyPreview = () => {
    const summary = `${doc.headerTitle} (${docNumber})\nMüşteri: ${doc.customerName}\nGTİP: ${doc.hsCode}\nÜrün: ${doc.productName} (${doc.quantity})\nToplam Tutar: ${doc.totalAmount}`;
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="module-page-container">
      {/* Page Header */}
      <div className="module-page-header">
        <div className="flex-center gap-3">
          <div className="module-header-icon">
            <FileText size={22} />
          </div>
          <div>
            <h2 className="module-title">Document Assistant</h2>
            <p className="module-subtitle">
              İhracat belgeleri, proforma fatura, fiyat teklifi ve ATR.1 şablon önizleme merkezi
            </p>
          </div>
        </div>

        <button className="gen-action-btn" onClick={handleNewDocument}>
          <Plus size={16} /> Yeni Belge Oluştur
        </button>
      </div>

      {/* Template Selector */}
      <div className="module-card doc-selector-card">
        <div className="doc-selector-label">Şablon Seçimi:</div>
        <div className="doc-template-pills">
          {Object.values(DOCUMENT_TEMPLATES).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className={`doc-template-btn ${selectedTemplate === tpl.id ? 'active' : ''}`}
              onClick={() => setSelectedTemplate(tpl.id)}
            >
              <FileText size={14} />
              <span>{tpl.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Auto-filled Document Preview */}
      <div className="module-card doc-preview-sheet">
        <div className="doc-sheet-top">
          <div>
            <div className="doc-sheet-brand">{doc.headerTitle}</div>
            <div className="doc-sheet-meta">
              Belge No: <strong>{docNumber}</strong> • Tarih: <strong>07.12.2026</strong> • {doc.incoterms}
            </div>
          </div>
          <span className="gen-pill success">
            <CheckCircle2 size={13} /> Otomatik Dolduruldu
          </span>
        </div>

        <div className="doc-sheet-grid">
          <div className="doc-info-box">
            <div className="doc-box-title">
              <Building2 size={14} /> Müşteri Bilgileri
            </div>
            <div className="doc-box-main">{doc.customerName}</div>
            <div className="doc-box-sub">{doc.customerAddress}</div>
            <div className="doc-box-sub">Vergi / EORI No: {doc.customerTaxId}</div>
          </div>

          <div className="doc-info-box">
            <div className="doc-box-title">
              <Hash size={14} /> Gümrük &amp; GTİP Bilgisi
            </div>
            <div className="doc-box-main">GTİP Kodu: {doc.hsCode}</div>
            <div className="doc-box-sub">Teslim Şekli: {doc.incoterms}</div>
            <div className="doc-box-sub">İhracatçı: TradeMind Demo Dış Ticaret A.Ş.</div>
          </div>
        </div>

        <div className="doc-line-items">
          <div className="doc-table-header">
            <span><Package size={13} /> Ürün Adı</span>
            <span>Miktar</span>
            <span>Birim Fiyat</span>
            <span>FOB Tutar</span>
          </div>
          <div className="doc-table-row">
            <span className="doc-product-name">{doc.productName}</span>
            <span>{doc.quantity}</span>
            <span>{doc.unitPrice}</span>
            <strong>{doc.fobAmount}</strong>
          </div>
        </div>

        <div className="doc-totals-footer">
          <div className="doc-notes">
            <strong>Notlar:</strong> {doc.notes}
          </div>
          <div className="doc-total-summary">
            <div className="doc-total-line">
              <span>Tahmini Navlun:</span>
              <span>{doc.freightCost}</span>
            </div>
            <div className="doc-total-line grand">
              <span>Toplam Tutar:</span>
              <span className="text-green">{doc.totalAmount}</span>
            </div>
          </div>
        </div>

        <div className="gen-card-footer">
          <button type="button" className="gen-action-btn secondary" onClick={handleCopyPreview}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Kopyalandı' : 'Metni Kopyala'}
          </button>
          <button
            type="button"
            className="gen-action-btn"
            onClick={() =>
              onSendToChat?.(
                `${doc.customerName} firmasına ${doc.label} (${docNumber}) için fiyatı ${doc.totalAmount} olan profesyonel bir e-posta ve proforma özeti hazırla`
              )
            }
          >
            <Sparkles size={14} /> AI ile E-postaya Dönüştür
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentAssistant;
