import React, { useRef } from 'react';
import { Download, QrCode } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const IDCard = ({ student }) => {
    const cardRef = useRef();

    const handleDownloadPDF = async () => {
        const card = cardRef.current;
        const canvas = await html2canvas(card, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('l', 'mm', [85.6, 54]); // Standard ID card size CR80
        pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 54);
        pdf.save(`AMCH_ID_${student?.roll || 'Student'}.pdf`);
    };

    return (
        <div ref={cardRef} style={{
            width: '350px',
            height: '220px',
            background: 'white',
            border: '1px solid var(--navy-dark)',
            borderRadius: '12px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
            position: 'relative'
        }}>
            {/* Header */}
            <div style={{ background: 'var(--navy-dark)', color: 'white', padding: '10px', textAlign: 'center' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'white', margin: 0 }}>ASSAM MEDICAL COLLEGE & HOSPITAL</h4>
                <p style={{ fontSize: '0.6rem', color: 'var(--accent-gold)', margin: '2px 0 0 0' }}>LIBRARY MEMBERSHIP PASS</p>
            </div>

            {/* Body */}
            <div style={{ display: 'flex', padding: '15px', flex: 1 }}>
                <div style={{ width: '80px', height: '100px', background: '#eee', borderRadius: '4px', marginRight: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '0.6rem', color: '#999' }}>PHOTO</span>
                </div>

                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: '5px' }}>{student?.name || 'STUDENT NAME'}</h3>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Roll: <strong>{student?.roll || 'AMCH-XXXX'}</strong></p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Batch: {student?.batch || '2024'}</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Dept: {student?.dept || 'MBBS'}</p>
                </div>

                <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <QrCode size={50} color="var(--navy-dark)" />
                    <span style={{ fontSize: '0.5rem', marginTop: '5px' }}>SCAN TO VERIFY</span>
                </div>
            </div>

            {/* Footer */}
            <div style={{ padding: '8px 15px', borderTop: '1px dashed #ddd', background: '#f9f9f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.5rem' }}>VALID UNTIL: DEC 2026</span>
                <button
                    onClick={handleDownloadPDF}
                    style={{ background: 'none', border: 'none', color: 'var(--navy-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.6rem' }}
                >
                    <Download size={10} style={{ marginRight: '3px' }} /> SAVE AS PDF
                </button>
            </div>
        </div>
    );
};

export default IDCard;
