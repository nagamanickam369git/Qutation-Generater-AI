import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Mic,
  MicOff,
  Download,
  Loader2,
  MessageSquare,
  X,
  Bot,
  User,
  ArrowUp,
  Sparkles,
  Eye,
} from "lucide-react";
import QuotationPreview from "./QuotationPreview";
import { useReactToPrint } from "react-to-print";
import QuotationPrint from "./QuotationPrint ";

interface ChatMessage {
  role: "user" | "bot";
  content: string;
  quotation?: any;
}

interface ChatbotProps {
  initialInput?: string;
}

const Chatbot: React.FC<ChatbotProps> = ({ initialInput }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activeQuotation, setActiveQuotation] = useState<any>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialInput) {
      setInputText(initialInput);
      setIsChatOpen(true);
    }
  }, [initialInput]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [inputText]);

  const startRecording = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Voice recognition not supported.");
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.onstart = () => setIsRecording(true);
    recognitionRef.current.onresult = (event: any) =>
      setInputText(event.results[0][0].transcript);
    recognitionRef.current.onend = () => setIsRecording(false);
    recognitionRef.current.start();
  };

  const stopRecording = () => recognitionRef.current?.stop();

  const handleExtract = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg = inputText;
    setChatHistory((prev) => [...prev, { role: "user", content: userMsg }]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "https://65phj7g7-5060.inc1.devtunnels.ms/api/extract",
        { text: userMsg }
      );
      const result = response.data;

      if (result.type === "quotation" || result.is_quotation) {
        setChatHistory((prev) => [
          ...prev,
          {
            role: "bot",
            content: `Success! I've prepared a professional quotation for you.`,
            quotation: result.data || result,
          },
        ]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            role: "bot",
            content: result.content || result.response || result.error || "I'm not sure how to handle that request.",
          },
        ]);
      }
    } catch (error) {
      setChatHistory((prev) => [
        ...prev,
        {
          role: "bot",
          content: "I encountered an error. Please ensure the local AI engine is active.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleExtract();
    }
  };

  const handlePreview = (data: any) => {
    setActiveQuotation(data);
    setIsPreviewOpen(true);
  };

  const printRef = useRef<HTMLDivElement | null>(null);

  const handlePrintAction = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Quotation_${activeQuotation?.quotation_details?.quotation_number}`,
  });

  const handleDownloadPDF = (data: any) => {
    if (!data || !data.items) return;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const seller = data.seller_details;
    const customer = data.customer_details;
    const details = data.quotation_details;
    const summary = data.summary;

    doc.setFillColor(13, 148, 136);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(seller.company_name.toUpperCase(), 14, 20);
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    doc.text(seller.address, 14, 28);
    doc.text(`GSTIN: ${seller.gstin} | PAN: ${seller.pan} | Email: ${seller.email}`, 14, 33);
    doc.setFontSize(28);
    doc.text("QUOTATION", 130, 25);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text("TO:", 14, 50);
    doc.text(customer.customer_name, 14, 55);
    doc.setFont(undefined, 'normal');
    doc.text(customer.company_name, 14, 60);
    doc.text(customer.billing_address || customer.address || "", 14, 65, { maxWidth: 90 });
    doc.text(`GSTIN: ${customer.gstin || "N/A"}`, 14, 75);

    doc.setFont(undefined, 'bold');
    doc.setTextColor(13, 148, 136);
    doc.text(`Quote No: ${details.quotation_number}`, 130, 50);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.text(`Date: ${details.quotation_date}`, 130, 55);
    doc.text(`Valid Until: ${details.valid_until}`, 130, 60);
    doc.text(`Reference: ${details.reference_number}`, 130, 65);

    const tableData = data.items.map((item: any, i: number) => [
      i + 1,
      `${item.item_name} ${item.model}\n${item.description}`,
      item.quantity,
      Number(item.unit_price).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
      `-${Number(item.discount_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n(${item.discount_percent}%)`,
      Number(item.taxable_value).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
      `${Number(item.cgst_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n(${item.cgst_percent}%)`,
      `${Number(item.sgst_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n(${item.sgst_percent}%)`,
      Number(item.total_amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })
    ]);

    autoTable(doc, {
      startY: 85,
      head: [['S.No', 'Description', 'Qty', 'Price', 'Discount', 'Taxable', 'CGST', 'SGST', 'Total']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [30, 41, 59], fontSize: 8, halign: 'center' },
      styles: { fontSize: 7, cellPadding: 2 },
      columnStyles: { 0: { halign: 'center', cellWidth: 10 }, 1: { cellWidth: 50 }, 2: { halign: 'center', cellWidth: 10 }, 3: { halign: 'right' }, 4: { halign: 'right' }, 5: { halign: 'right' }, 6: { halign: 'right' }, 7: { halign: 'right' }, 8: { halign: 'right' } }
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    const summaryX = 130;
    doc.setFontSize(9);
    doc.text(`Subtotal (Gross):`, summaryX, finalY);
    doc.text(`INR ${(summary.total_taxable_value + (summary.total_discount || 0)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 200, finalY, { align: 'right' });
    doc.setTextColor(220, 38, 38);
    doc.text(`Total Discount:`, summaryX, finalY + 5);
    doc.text(`- INR ${(summary.total_discount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 200, finalY + 5, { align: 'right' });
    doc.setTextColor(0, 0, 0);
    doc.text(`Taxable Value:`, summaryX, finalY + 10);
    doc.text(`INR ${summary.total_taxable_value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 200, finalY + 10, { align: 'right' });
    doc.text(`Total GST:`, summaryX, finalY + 15);
    doc.text(`INR ${summary.total_gst.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 200, finalY + 15, { align: 'right' });
    doc.setDrawColor(13, 148, 136);
    doc.line(summaryX, finalY + 18, 200, finalY + 18);
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(13, 148, 136);
    doc.text(`GRAND TOTAL:`, summaryX, finalY + 25);
    doc.text(`INR ${summary.grand_total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 200, finalY + 25, { align: 'right' });

    doc.save(`Quotation_${details.quotation_number}.pdf`);
  };

  return (
    <>
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-8 right-8 w-20 h-20 bg-teal-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center z-40 border-4 border-white active:scale-95 animate-sparkle"
        >
          <MessageSquare size={32} />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-2 border-white animate-bounce" />
        </button>
      )}

      {isChatOpen && (
        <div className="fixed bottom-8 right-8 w-[450px] h-[700px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] flex flex-col z-[60] overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-teal-600 p-8 text-white relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="relative z-10 flex justify-between items-center">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
                  <Sparkles size={20} className="text-teal-200" />
                  Quotex AI
                </h3>
                <div className="flex items-center gap-2 text-teal-100 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,1)]"></span>
                  Nexus Engine
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="bg-white/10 hover:bg-white/20 p-2.5 rounded-xl transition-all active:scale-90"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-8 bg-[#FBFDFD]">
            {chatHistory.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-5">
                <div className="w-20 h-20 bg-teal-50 shadow-inner rounded-3xl flex items-center justify-center text-teal-600">
                  <Bot size={40} />
                </div>
                <div className="space-y-2 px-12">
                  <h4 className="font-black text-slate-800 uppercase tracking-[0.3em] text-[10px]">Awaiting Core Input</h4>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">I am QUOTEX AI. State your hardware requirements.</p>
                </div>
              </div>
            )}

            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                <div className={`flex items-center gap-2.5 mb-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-black shadow-sm ${msg.role === "user" ? "bg-slate-800 text-white" : "bg-teal-600 text-white"}`}>
                    {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{msg.role === "user" ? "Client" : "Quotex AI"}</span>
                </div>
                <div className={`max-w-[88%] p-5 text-[15px] leading-relaxed shadow-sm transition-all font-medium ${msg.role === "user" ? "bg-teal-700 text-white rounded-2xl rounded-tr-none" : "bg-white text-slate-700 rounded-2xl rounded-tl-none border border-slate-100"}`}>
                  <div className="whitespace-pre-wrap break-words font-sans">{msg.content}</div>
                  {msg.quotation && (
                    <div className="mt-6 flex flex-wrap gap-3 pt-6 border-t border-slate-100">
                      <button
                        onClick={() => handlePreview(msg.quotation)}
                        className="flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-100 transition-all border border-teal-200/50"
                      >
                        <Eye size={14} /> Preview
                      </button>
                      <button
                        onClick={() => handleDownloadPDF(msg.quotation)}
                        className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg"
                      >
                        <Download size={14} /> Download
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-3 text-teal-600 bg-teal-50/50 w-fit px-5 py-3 rounded-2xl border border-teal-100">
                <Loader2 size={18} className="animate-spin" />
                <span className="text-xs font-black uppercase tracking-widest">Processing...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            <div className="relative group">
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your requirement..."
                rows={1}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] px-6 py-4 pr-32 text-sm font-medium focus:outline-none focus:border-teal-500/50 focus:bg-white transition-all placeholder:text-slate-400 resize-none overflow-y-auto"
                style={{ 
                  scrollbarWidth: 'none', 
                  msOverflowStyle: 'none',
                  WebkitOverflowScrolling: 'touch'
                }}
              />
              <div className="absolute right-2 bottom-3 flex items-center gap-1.5">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isLoading}
                  className={`p-2.5 rounded-xl transition-all ${isRecording ? "bg-red-50 text-red-500 animate-pulse" : "bg-slate-100 text-slate-400 hover:text-teal-600"} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
                <button 
                  onClick={handleExtract} 
                  disabled={isLoading || !inputText.trim()}
                  className="bg-teal-600 text-white p-2.5 rounded-xl hover:bg-teal-700 transition-all shadow-lg group-hover:scale-105 disabled:bg-slate-300 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : <ArrowUp size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isPreviewOpen && activeQuotation && (
        <QuotationPreview
          data={activeQuotation}
          onClose={() => setIsPreviewOpen(false)}
          onDownload={() => handleDownloadPDF(activeQuotation)}
          onPrint={handlePrintAction}
        />
      )}
      <div style={{ display: "none" }}>
        <QuotationPrint ref={printRef} data={activeQuotation} />
      </div>
    </>
  );
};

export default Chatbot;
