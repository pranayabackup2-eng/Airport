import { useEffect, useState } from "react";
import { X, Video } from "lucide-react";

export default function LiveCameraModal({ label, sublabel, onClose }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal live-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__head">
          <div>
            <h2>Live camera — {label}</h2>
            {sublabel && <p>{sublabel}</p>}
          </div>
          <button className="modal__close" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="live-feed">
          <div className="live-feed__badge">
            <span className="live-feed__dot" />
            LIVE
          </div>
          <div className="live-feed__time">{time.toLocaleTimeString()}</div>
          <Video size={40} strokeWidth={1.5} className="live-feed__icon" />
          <p className="live-feed__caption">Camera feed — {label}</p>
        </div>
      </div>
    </div>
  );
}