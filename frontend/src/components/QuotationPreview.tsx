import React from 'react';
import { X, Download, FileText, Printer, Building2, User, Phone, Mail, Globe, Landmark } from 'lucide-react';

interface QuotationPreviewProps {
  data: any;
  onClose: () => void;
  onDownload: () => void;
  onPrint: () => void;
}

const QuotationPreview: React.FC<QuotationPreviewProps> = ({ data, onClose, onDownload, onPrint }) => {
  if (!data) return null;

  const seller = data.seller_details;
  const customer = data.customer_details;
  const details = data.quotation_details;
  const summary = data.summary;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[70] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-5xl h-full md:h-auto md:max-h-[95vh] rounded-[2rem] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-300">
        
        {/* Preview Header */}
        <div className="bg-slate-50 px-8 py-5 border-b border-slate-100 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3 text-slate-800">
            <div className="bg-teal-100 p-2 rounded-lg text-teal-600">
              <FileText size={20} />
            </div>
            <h2 className="font-black uppercase tracking-widest text-sm text-teal-700">Document Preview</h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onDownload}
              className="bg-teal-600 text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all active:scale-95 shadow-lg shadow-teal-100"
            >
              <Download size={16} /> Download PDF
            </button>
            <button 
              onClick={onPrint}
              className="bg-slate-800 text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-black transition-all active:scale-95"
            >
              <Printer size={16} /> Print
            </button>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-400">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Document Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-white print:p-0">
          <div className="max-w-4xl mx-auto border border-slate-200 p-8 shadow-sm print:border-0 print:shadow-none">
            
            {/* Header section */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-teal-600 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Building2 size={40} />
                </div>
                <div className="space-y-1">
                  <h1 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{seller.company_name}</h1>
                  <p className="text-xs text-slate-500 max-w-xs leading-relaxed">{seller.address}</p>
                </div>
              </div>
              <div className="text-right space-y-1 text-xs">
                <div className="flex justify-end gap-2"><span className="font-bold text-slate-400">GSTIN:</span> <span className="text-slate-700 font-bold">{seller.gstin}</span></div>
                <div className="flex justify-end gap-2"><span className="font-bold text-slate-400">PAN:</span> <span className="text-slate-700 font-bold">{seller.pan}</span></div>
                <div className="flex justify-end gap-2"><span className="font-bold text-slate-400">Phone:</span> <span className="text-slate-700">{seller.phone}</span></div>
                <div className="flex justify-end gap-2"><span className="font-bold text-slate-400">Email:</span> <span className="text-teal-600 font-medium">{seller.email}</span></div>
                <div className="flex justify-end gap-2"><span className="font-bold text-slate-400">Website:</span> <span className="text-teal-600 font-medium">{seller.website}</span></div>
              </div>
            </div>

            {/* QUOTATION TITLE */}
            <div className="flex justify-center mb-8">
               <h2 className="text-3xl font-black text-teal-700 uppercase tracking-[0.3em] border-b-4 border-teal-600 px-6 pb-2">Quotation</h2>
            </div>

            {/* Customer and Quote Details section */}
            <div className="grid grid-cols-2 gap-12 mb-10 text-xs">
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest underline decoration-teal-500 underline-offset-4">To:</p>
                <div className="space-y-2">
                   <div className="flex gap-4"><span className="font-bold text-slate-800 w-32 shrink-0">Customer Name</span> <span className="text-slate-600">{customer.customer_name}</span></div>
                   <div className="flex gap-4"><span className="font-bold text-slate-800 w-32 shrink-0">Company Name</span> <span className="text-slate-600">{customer.company_name}</span></div>
                   <div className="flex gap-4"><span className="font-bold text-slate-800 w-32 shrink-0">Address</span> <span className="text-slate-600">{customer.billing_address || customer.address}</span></div>
                   <div className="flex gap-4"><span className="font-bold text-slate-800 w-32 shrink-0">GSTIN</span> <span className="text-slate-600">{customer.gstin}</span></div>
                   <div className="flex gap-4"><span className="font-bold text-slate-800 w-32 shrink-0">Phone</span> <span className="text-slate-600">{customer.phone}</span></div>
                </div>
              </div>
              <div className="space-y-2">
                 <div className="flex gap-4"><span className="font-bold text-teal-700 w-32 shrink-0">Quotation No.</span> <span className="text-slate-800 font-bold">{details.quotation_number}</span></div>
                 <div className="flex gap-4"><span className="font-bold text-teal-700 w-32 shrink-0">Date</span> <span className="text-slate-800">{details.quotation_date}</span></div>
                 <div className="flex gap-4"><span className="font-bold text-teal-700 w-32 shrink-0">Valid Until</span> <span className="text-slate-800">{details.valid_until}</span></div>
                 <div className="flex gap-4"><span className="font-bold text-teal-700 w-32 shrink-0">Reference No</span> <span className="text-slate-800">{details.reference_number}</span></div>
                 <div className="mt-4"><span className="font-bold text-teal-700">Subject:</span> <span className="text-slate-900 font-black ml-2 uppercase tracking-tight">{details.subject}</span></div>
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-hidden border border-slate-200 mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white text-[9px] font-black uppercase tracking-widest text-center">
                    <th className="py-3 px-2 border-r border-slate-700 w-10">S.No.</th>
                    <th className="py-3 px-4 border-r border-slate-700 text-left">Description</th>
                    <th className="py-3 px-2 border-r border-slate-700">Qty</th>
                    <th className="py-3 px-4 border-r border-slate-700 text-right">Unit Price</th>
                    <th className="py-3 px-4 border-r border-slate-700 text-right text-red-300">Discount</th>
                    <th className="py-3 px-4 border-r border-slate-700 text-right">Taxable</th>
                    <th className="py-3 px-4 border-r border-slate-700 text-right">CGST</th>
                    <th className="py-3 px-4 text-right">SGST</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 text-[10px]">
                  {data.items.map((item: any, idx: number) => (
                    <tr key={idx} className="border-b border-slate-200">
                      <td className="py-3 px-2 border-r border-slate-200 text-center font-bold">{idx + 1}</td>
                      <td className="py-3 px-4 border-r border-slate-200">
                        <div className="font-bold text-slate-900 uppercase">{item.item_name} {item.model}</div>
                        <div className="text-[9px] text-slate-500 mt-1">{item.description}</div>
                      </td>
                      <td className="py-3 px-2 border-r border-slate-200 text-center italic">{item.quantity} {item.unit_of_measure}</td>
                      <td className="py-3 px-4 border-r border-slate-200 text-right">{item.unit_price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                      <td className="py-3 px-4 border-r border-slate-200 text-right text-red-600 font-bold whitespace-nowrap">
                        -{item.discount_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                        <span className="text-[8px]">({item.discount_percent}%)</span>
                      </td>
                      <td className="py-3 px-4 border-r border-slate-200 text-right font-bold">{item.taxable_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                      <td className="py-3 px-4 border-r border-slate-200 text-right whitespace-nowrap">
                        {item.cgst_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                        <span className="text-[8px] text-slate-400">({item.cgst_percent}%)</span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {item.sgst_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}<br/>
                        <span className="text-[8px] text-slate-400">({item.sgst_percent}%)</span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-black">
                     <td colSpan={5} className="py-4 px-4 text-right text-slate-400 uppercase tracking-widest text-[9px]">Grand Total (Rounded)</td>
                     <td colSpan={3} className="py-4 px-4 text-right text-slate-900 text-lg">₹ {summary.grand_total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Totals Summary */}
            <div className="flex justify-end mb-10">
               <div className="w-72 space-y-2 text-xs">
                  <div className="flex justify-between font-medium text-slate-500">
                     <span>Subtotal (Gross Value):</span>
                     <span className="text-slate-900 font-bold">₹ {(summary.total_taxable_value + (summary.total_discount || 0)).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between font-medium text-red-500">
                     <span>Total Savings/Discount:</span>
                     <span className="font-bold">- ₹ {(summary.total_discount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-500">
                     <span>Total Taxable Value:</span>
                     <span className="text-slate-900 font-bold">₹ {summary.total_taxable_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-500">
                     <span>Total CGST ({data.items[0]?.cgst_percent}%):</span>
                     <span className="text-slate-900 font-bold">₹ {summary.total_cgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between font-medium text-slate-500">
                     <span>Total SGST ({data.items[0]?.sgst_percent}%):</span>
                     <span className="text-slate-900 font-bold">₹ {summary.total_sgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="border-t-2 border-teal-600 pt-3 flex justify-between">
                     <span className="font-black text-teal-700 uppercase tracking-tighter text-sm">Grand Total:</span>
                     <span className="text-teal-700 font-black text-xl">₹ {summary.grand_total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </div>
               </div>
            </div>

            {/* Footer sections */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
               <div className="space-y-4">
                  <h4 className="font-black text-teal-700 uppercase text-[10px] tracking-widest border-b border-teal-100 pb-2">Terms & Conditions</h4>
                  <ul className="space-y-2 text-[10px]">
                     <li className="flex gap-2"><span className="font-black text-slate-800">• Payment:</span> <span className="text-slate-500">{data.terms_and_conditions.payment_terms}</span></li>
                     <li className="flex gap-2"><span className="font-black text-slate-800">• Delivery:</span> <span className="text-slate-500">{data.terms_and_conditions.delivery_time}</span></li>
                     <li className="flex gap-2"><span className="font-black text-slate-800">• Warranty:</span> <span className="text-slate-500">{data.terms_and_conditions.warranty}</span></li>
                  </ul>
               </div>
               <div className="space-y-4 border-x border-slate-100 px-6">
                  <h4 className="font-black text-teal-700 uppercase text-[10px] tracking-widest border-b border-teal-100 pb-2">Bank Details</h4>
                  <div className="space-y-1.5 text-[9px]">
                     <p className="font-black text-slate-800 uppercase">{seller.bank_name}</p>
                     <p className="flex justify-between text-slate-500"><span className="font-bold">A/C No:</span> {seller.account_number}</p>
                     <p className="flex justify-between text-slate-500"><span className="font-bold">IFSC Code:</span> {seller.ifsc_code}</p>
                     <p className="flex justify-between text-slate-500"><span className="font-bold">Branch:</span> {seller.branch_name}</p>
                  </div>
               </div>
               <div className="text-center flex flex-col items-center">
                  <h4 className="font-black text-slate-800 text-[10px] mb-8 uppercase">For {seller.company_name}</h4>
                  <div className="mt-auto space-y-4 w-full">
                     <p className="italic text-slate-400 text-[9px] border-b border-slate-200 pb-1">Authorized Signatory</p>
                     <div className="flex justify-between text-[8px] font-bold text-slate-300 uppercase">
                        <span>(Signature)</span>
                        <span>(Company Seal)</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Disclaimer */}
            <p className="text-center text-[9px] text-slate-400 font-medium italic mt-12 border-t pt-4 border-slate-50 italic">
               This Quotation is for informational purposes only and subject to stock <span className="font-black">availability</span>.
            </p>

          </div>
        </div>

        {/* Action Bar Bottom */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-center shrink-0">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">AI-Generated Business Document — Official Copy</p>
        </div>
      </div>
    </div>
  );
};

export default QuotationPreview;
