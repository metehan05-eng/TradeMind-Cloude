import React from 'react';
import { FileText, Ship, ShieldCheck } from 'lucide-react';

const ProformaInvoiceCard = ({ data }) => {
  const {
    invoiceNo = 'PI-2026-0418',
    buyer = 'Nordic Trade GmbH (Hamburg, Almanya)',
    product = 'Endüstriyel Tekstil Ürünü (GTİP: 6204.62.00)',
    quantity = '100 Adet',
    fobTotal = 4500,
    freightCost = 620,
    customsDuty = 540,
    totalCif = 5120
  } = data || {};

  return (
    <div className="gen-ui-card">
      <div className="gen-card-header">
        <div className="flex-center gap-2">
          <div className="gen-card-icon">
            <FileText size={18} />
          </div>
          <div>
            <h4 className="gen-card-title">Proforma Invoice (Proforma Fatura) Özeti</h4>
            <span className="gen-card-subtitle">
              Belge No: {invoiceNo} • Alıcı: {buyer}
            </span>
          </div>
        </div>
        <span className="gen-pill success">
          <ShieldCheck size={13} /> Incoterms CIF
        </span>
      </div>

      <div className="proforma-meta-bar">
        <span><strong>Ürün:</strong> {product}</span>
        <span><strong>Miktar:</strong> {quantity}</span>
        <span><strong>FOB Mal Bedeli:</strong> ${fobTotal.toLocaleString()}</span>
      </div>

      <div className="calc-breakdown-grid">
        <div className="calc-metric-item">
          <span className="calc-metric-label">Tahmini Navlun Maliyeti</span>
          <span className="calc-metric-val">${freightCost.toLocaleString()}</span>
        </div>

        <div className="calc-metric-item">
          <span className="calc-metric-label">Gümrük Vergisi</span>
          <span className="calc-metric-val">${customsDuty.toLocaleString()}</span>
        </div>

        <div className="calc-metric-item highlight-cif">
          <span className="calc-metric-label">
            <Ship size={13} /> Toplam CIF Değeri
          </span>
          <span className="calc-metric-val text-green">${totalCif.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ProformaInvoiceCard;
