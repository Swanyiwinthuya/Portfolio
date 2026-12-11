import { useEffect, useRef, useState } from 'react';
import { FiDownload, FiEye, FiFileText, FiX } from 'react-icons/fi';
import { documents } from '../data/documents';

export default function DocumentGallery() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="document-section-heading">
        <span className="eyebrow">FOR RECRUITERS</span>
        <h2>Qualifications you can review.</h2>
        <p>Preview the documents here, or download a PDF for your records.</p>
      </div>
      <div className="academic-summary" aria-label="Education summary">
        <div><span>Qualification</span><strong>B.Sc. Computer Science</strong></div>
        <div><span>Degree requirements completed</span><strong>November 11, 2026</strong></div>
        <div><span>Cumulative GPA</span><strong>3.22 <small>/ 4.00</small></strong></div>
      </div>
      <div className="document-grid">
        {documents.map((doc) => (
          <article className="glass document-card" key={doc.id}>
            <button className="document-thumbnail" onClick={() => setSelected(doc)} aria-label={`Preview ${doc.title}`}>
              <img src={doc.pages[0]} alt="" loading="lazy" width="360" height="480" />
              <span><FiEye aria-hidden="true" /> Preview document</span>
            </button>
            <div className="document-body">
              <span className="document-category">{doc.category}</span>
              <h3>{doc.title}</h3>
              <p className="document-issuer">{doc.issuer}</p>
              <p>{doc.description}</p>
              <p className="document-detail">{doc.detail}</p>
              {doc.issued && <p className="document-date">{doc.issued}</p>}
              <div className="document-actions">
                <button onClick={() => setSelected(doc)}><FiEye aria-hidden="true" /> Preview</button>
                <a href={doc.file} download><FiDownload aria-hidden="true" /> PDF</a>
              </div>
              {doc.alternate && <button className="alternate-document" onClick={() => setSelected(doc.alternate)}>View alternate scan</button>}
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="document-dialog"
        aria-labelledby="document-preview-title"
        onClose={() => setSelected(null)}
        onCancel={() => setSelected(null)}
      >
        {selected && <>
          <div className="document-dialog-header">
            <div><FiFileText aria-hidden="true" /><h2 id="document-preview-title">{selected.title}</h2></div>
            <div className="document-dialog-controls">
              <a href={selected.file} download aria-label="Download PDF"><FiDownload aria-hidden="true" /><span>Download PDF</span></a>
              <button onClick={() => setSelected(null)} aria-label="Close document preview" autoFocus><FiX aria-hidden="true" /></button>
            </div>
          </div>
          <div className="document-pages">
            {selected.pages.map((page, index) => (
              <figure key={page}>
                <figcaption>Page {index + 1} of {selected.pages.length}</figcaption>
                <img src={page} alt={`${selected.title}, page ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} />
              </figure>
            ))}
          </div>
        </>}
      </dialog>
    </>
  );
}
