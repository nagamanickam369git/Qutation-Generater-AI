from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
import os

def generate_pdf(data, filename):
    """
    Generates a PDF quotation from the structured JSON data.
    """
    doc = SimpleDocTemplate(filename, pagesize=A4)
    styles = getSampleStyleSheet()
    elements = []
    
    # Header
    header_style = ParagraphStyle(
        'HeaderStyle',
        parent=styles['Heading1'],
        fontSize=18,
        spaceAfter=12,
        alignment=1 # Center
    )
    elements.append(Paragraph("QUOTATION", header_style))
    elements.append(Spacer(1, 12))
    
    # Seller Details
    seller = data.get('seller_details', {})
    seller_info = [
        [Paragraph(f"<b>{seller.get('company_name', 'N/A')}</b>", styles['Normal'])],
        [f"Address: {seller.get('address', 'N/A')}"],
        [f"Phone: {seller.get('phone', 'N/A')} | Email: {seller.get('email', 'N/A')}"],
        [f"GSTIN: {seller.get('gstin', 'N/A')}"]
    ]
    
    seller_table = Table(seller_info, colWidths=[400])
    seller_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2),
    ]))
    elements.append(seller_table)
    elements.append(Spacer(1, 20))
    
    # Quotation & Customer Details
    q_details = data.get('quotation_details', {})
    c_details = data.get('customer_details', {})
    
    detail_data = [
        ["Quotation No:", q_details.get('quotation_number', 'N/A'), "Customer Name:", c_details.get('customer_name', 'N/A')],
        ["Date:", q_details.get('quotation_date', 'N/A'), "Address:", c_details.get('address', 'N/A')],
        ["Currency:", q_details.get('currency', 'INR'), "", ""]
    ]
    
    detail_table = Table(detail_data, colWidths=[80, 150, 100, 170])
    detail_table.setStyle(TableStyle([
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('FONTNAME', (0,0), (0,-1), 'Helvetica-Bold'),
        ('FONTNAME', (2,0), (2,-1), 'Helvetica-Bold'),
        ('GRID', (0,0), (-1,-1), 0.5, colors.grey),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    elements.append(detail_table)
    elements.append(Spacer(1, 20))
    
    # Items Table
    items_header = ['#', 'Item/Model', 'Qty', 'Unit Price', 'GST %', 'Total']
    items_data = [items_header]
    
    for idx, item in enumerate(data.get('items', [])):
        items_data.append([
            idx + 1,
            f"{item.get('item_name')} ({item.get('model')})",
            item.get('quantity'),
            f"{item.get('unit_price'):,.2f}",
            f"{item.get('gst_percent')}%",
            f"{item.get('total_amount'):,.2f}"
        ])
    
    # Summary row
    summary = data.get('summary', {})
    items_data.append(["", "", "", "", "Subtotal:", f"{summary.get('subtotal'):,.2f}"])
    items_data.append(["", "", "", "", "Total GST:", f"{summary.get('total_gst'):,.2f}"])
    items_data.append(["", "", "", "", "Grand Total:", f"<b>{summary.get('grand_total'):,.2f}</b>"])
    
    items_table = Table(items_data, colWidths=[30, 200, 40, 80, 70, 80])
    items_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.lightgrey),
        ('TEXTCOLOR', (0,0), (-1,0), colors.black),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('ALIGN', (1,1), (1,-1), 'LEFT'), # Align item name left
        ('ALIGN', (4, -3), (5, -1), 'RIGHT'), # Align totals right
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('GRID', (0,0), (-1,-4), 0.5, colors.grey), # Grid for items only
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    elements.append(items_table)
    elements.append(Spacer(1, 30))
    
    # Terms & Conditions
    terms = data.get('terms_and_conditions', {})
    elements.append(Paragraph("<b>Terms & Conditions:</b>", styles['Normal']))
    for key, value in terms.items():
        elements.append(Paragraph(f"- {key.replace('_', ' ').capitalize()}: {value}", styles['Normal']))
    
    # Build
    doc.build(elements)
    return filename
