import React, { forwardRef } from "react";

interface Props {
  data: any;
}

const QuotationPrint = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  if (!data) return null;

  const seller = data.seller_details;
  const customer = data.customer_details;
  const details = data.quotation_details;
  const summary = data.summary;

  return (
    <div ref={ref} style={{ padding: "40px", fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif", color: "#334155", lineHeight: "1.5" }}>
      
      {/* HEADER SECTION */}
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #e2e8f0", paddingBottom: "20px", marginBottom: "30px" }}>
        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ width: "60px", height: "60px", backgroundColor: "#0d9488", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "30px", fontWeight: "bold" }}>
            H
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "900", color: "#1e293b", textTransform: "uppercase", letterSpacing: "-0.025em" }}>{seller.company_name}</h1>
            <p style={{ margin: "5px 0 0 0", fontSize: "12px", color: "#64748b", maxWidth: "300px" }}>{seller.address}</p>
          </div>
        </div>
        <div style={{ textAlign: "right", fontSize: "11px", color: "#64748b" }}>
          <p style={{ margin: "2px 0" }}><b>GSTIN:</b> <span style={{ color: "#1e293b", fontWeight: "bold" }}>{seller.gstin}</span></p>
          <p style={{ margin: "2px 0" }}><b>PAN:</b> <span style={{ color: "#1e293b", fontWeight: "bold" }}>{seller.pan}</span></p>
          <p style={{ margin: "2px 0" }}><b>Phone:</b> {seller.phone}</p>
          <p style={{ margin: "2px 0" }}><b>Email:</b> {seller.email}</p>
          <p style={{ margin: "2px 0" }}><b>Website:</b> {seller.website}</p>
        </div>
      </div>

      {/* TITLE */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ display: "inline-block", fontSize: "28px", fontWeight: "900", color: "#0d9488", textTransform: "uppercase", letterSpacing: "0.2em", borderBottom: "4px solid #0d9488", padding: "0 20px 10px 20px", margin: 0 }}>Quotation</h2>
      </div>

      {/* CUSTOMER & QUOTE INFO */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "40px", marginBottom: "40px" }}>
        <div>
          <p style={{ fontSize: "10px", fontWeight: "bold", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>To:</p>
          <table style={{ fontSize: "13px", borderCollapse: "collapse", width: "100%" }}>
            <tbody>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#1e293b", width: "120px" }}>Customer Name</td><td style={{ padding: "4px 0", color: "#475569" }}>{customer.customer_name}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#1e293b" }}>Company Name</td><td style={{ padding: "4px 0", color: "#475569" }}>{customer.company_name}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#1e293b" }}>Address</td><td style={{ padding: "4px 0", color: "#475569" }}>{customer.billing_address || customer.address}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#1e293b" }}>GSTIN</td><td style={{ padding: "4px 0", color: "#475569" }}>{customer.gstin}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#1e293b" }}>Phone</td><td style={{ padding: "4px 0", color: "#475569" }}>{customer.phone}</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <table style={{ fontSize: "13px", borderCollapse: "collapse", width: "100%" }}>
            <tbody>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#0d9488", width: "120px" }}>Quotation No.</td><td style={{ padding: "4px 0", color: "#1e293b", fontWeight: "bold" }}>{details.quotation_number}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#0d9488" }}>Date</td><td style={{ padding: "4px 0", color: "#1e293b" }}>{details.quotation_date}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#0d9488" }}>Valid Until</td><td style={{ padding: "4px 0", color: "#1e293b" }}>{details.valid_until}</td></tr>
              <tr><td style={{ padding: "4px 0", fontWeight: "bold", color: "#0d9488" }}>Reference No</td><td style={{ padding: "4px 0", color: "#1e293b" }}>{details.reference_number}</td></tr>
            </tbody>
          </table>
          <div style={{ marginTop: "20px", padding: "10px", backgroundColor: "#f8fafc", borderRadius: "8px" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: "#0d9488" }}>Subject:</span>
            <span style={{ fontSize: "12px", fontWeight: "900", color: "#0f172a", marginLeft: "10px", textTransform: "uppercase" }}>{details.subject}</span>
          </div>
        </div>
      </div>

      {/* ITEMS TABLE */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "30px", border: "1px solid #e2e8f0" }}>
        <thead>
          <tr style={{ backgroundColor: "#1e293b", color: "white", fontSize: "9px", fontWeight: "bold", textTransform: "uppercase" }}>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "center" }}>S.No.</th>
            <th style={{ padding: "12px 12px", borderRight: "1px solid #334155", textAlign: "left" }}>Description</th>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "center" }}>Qty</th>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "right" }}>Unit Price</th>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "right" }}>Discount</th>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "right" }}>Taxable</th>
            <th style={{ padding: "12px 8px", borderRight: "1px solid #334155", textAlign: "right" }}>CGST</th>
            <th style={{ padding: "12px 8px", textAlign: "right" }}>SGST</th>
          </tr>
        </thead>
        <tbody style={{ fontSize: "10px", color: "#334155" }}>
          {data.items.map((item: any, idx: number) => (
            <tr key={idx} style={{ borderBottom: "1px solid #e2e8f0" }}>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "center", fontWeight: "bold" }}>{idx + 1}</td>
              <td style={{ padding: "10px 12px", borderRight: "1px solid #e2e8f0" }}>
                <div style={{ fontWeight: "bold", color: "#0f172a", textTransform: "uppercase" }}>{item.item_name} {item.model}</div>
                <div style={{ fontSize: "8px", color: "#64748b", marginTop: "2px" }}>{item.description}</div>
              </td>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "center", fontStyle: "italic" }}>{item.quantity} {item.unit_of_measure}</td>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "right" }}>{item.unit_price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "right", color: "#dc2626", fontWeight: "bold" }}>
                -{item.discount_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                <span style={{ fontSize: "8px" }}>({item.discount_percent}%)</span>
              </td>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "right", fontWeight: "bold" }}>{item.taxable_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
              <td style={{ padding: "10px 8px", borderRight: "1px solid #e2e8f0", textAlign: "right" }}>
                {item.cgst_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                <span style={{ fontSize: "8px", color: "#94a3b8" }}>({item.cgst_percent}%)</span>
              </td>
              <td style={{ padding: "10px 8px", textAlign: "right" }}>
                {item.sgst_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                <span style={{ fontSize: "8px", color: "#94a3b8" }}>({item.sgst_percent}%)</span>
              </td>
            </tr>
          ))}
          <tr style={{ backgroundColor: "#f8fafc", fontWeight: "bold" }}>
             <td colSpan={5} style={{ padding: "15px", textAlign: "right", fontSize: "10px", color: "#94a3b8", textTransform: "uppercase" }}>Grand Total (INR)</td>
             <td colSpan={3} style={{ padding: "15px", textAlign: "right", fontSize: "16px", color: "#0f172a" }}>₹ {summary.grand_total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
          </tr>
        </tbody>
      </table>

      {/* SUMMARY SECTION */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "50px" }}>
        <div style={{ width: "280px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", padding: "4px 0" }}>
            <span style={{ color: "#64748b" }}>Subtotal (Gross):</span>
            <span style={{ fontWeight: "bold", color: "#1e293b" }}>₹ {(summary.total_taxable_value + (summary.total_discount || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", padding: "4px 0", color: "#dc2626" }}>
            <span>Total Discount:</span>
            <span style={{ fontWeight: "bold" }}>- ₹ {(summary.total_discount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", padding: "4px 0" }}>
            <span style={{ color: "#64748b" }}>Taxable Value:</span>
            <span style={{ fontWeight: "bold", color: "#1e293b" }}>₹ {summary.total_taxable_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", padding: "4px 0" }}>
            <span style={{ color: "#64748b" }}>Total CGST ({data.items[0]?.cgst_percent}%):</span>
            <span style={{ fontWeight: "bold", color: "#1e293b" }}>₹ {summary.total_cgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", padding: "4px 0" }}>
            <span style={{ color: "#64748b" }}>Total SGST ({data.items[0]?.sgst_percent}%):</span>
            <span style={{ fontWeight: "bold", color: "#1e293b" }}>₹ {summary.total_sgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", padding: "10px 0", borderTop: "2px solid #0d9488", marginTop: "10px", color: "#0d9488", fontWeight: "900" }}>
            <span style={{ textTransform: "uppercase" }}>Grand Total:</span>
            <span>₹ {summary.grand_total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "30px", borderTop: "1px solid #e2e8f0", paddingTop: "20px" }}>
        <div>
          <h4 style={{ fontSize: "10px", fontWeight: "900", color: "#0d9488", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px", borderBottom: "1px solid #ccfbf1", paddingBottom: "5px" }}>Terms & Conditions</h4>
          <div style={{ fontSize: "9px", color: "#475569" }}>
            <p style={{ margin: "4px 0" }}>• <b>Payment Terms:</b> {data.terms_and_conditions.payment_terms}</p>
            <p style={{ margin: "4px 0" }}>• <b>Delivery:</b> {data.terms_and_conditions.delivery_time}</p>
            <p style={{ margin: "4px 0" }}>• <b>Warranty:</b> {data.terms_and_conditions.warranty}</p>
          </div>
        </div>
        <div style={{ borderLeft: "1px solid #f1f5f9", borderRight: "1px solid #f1f5f9", padding: "0 20px" }}>
          <h4 style={{ fontSize: "10px", fontWeight: "900", color: "#0d9488", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px", borderBottom: "1px solid #ccfbf1", paddingBottom: "5px" }}>Bank Details</h4>
          <div style={{ fontSize: "9px", color: "#475569" }}>
            <p style={{ margin: "4px 0", fontWeight: "bold", color: "#1e293b" }}>{seller.bank_name}</p>
            <p style={{ margin: "4px 0", display: "flex", justifyContent: "space-between" }}><b>A/C No:</b> {seller.account_number}</p>
            <p style={{ margin: "4px 0", display: "flex", justifyContent: "space-between" }}><b>IFSC Code:</b> {seller.ifsc_code}</p>
            <p style={{ margin: "4px 0", display: "flex", justifyContent: "space-between" }}><b>Branch:</b> {seller.branch_name}</p>
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <h4 style={{ fontSize: "10px", fontWeight: "bold", color: "#1e293b", margin: "0 0 40px 0" }}>For {seller.company_name}</h4>
          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "5px" }}>
            <p style={{ fontSize: "9px", fontStyle: "italic", color: "#94a3b8", margin: 0 }}>Authorized Signatory</p>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "8px", fontWeight: "bold", color: "#cbd5e1", marginTop: "10px" }}>
              <span>(Signature)</span>
              <span>(Company Seal)</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", fontSize: "9px", color: "#94a3b8", fontStyle: "italic", marginTop: "50px", borderTop: "1px solid #f8fafc", paddingTop: "10px" }}>
        This Quotation is for informational purposes only and subject to stock <b>availability</b>.
      </div>

    </div>
  );
});

QuotationPrint.displayName = "QuotationPrint";

export default QuotationPrint;
