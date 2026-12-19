import spectrumRibbon from '../assets/svg/scalloped-rainbow-ribbon.svg';
import geometricAccent from '../assets/svg/geometric-shapes-accent.svg';

/** Compact footer: host lockup and the time-zone note. Venue and links live on Today and More. */
export function SiteFooter() {
  return (
    <footer className="site-footer-compact" aria-label="Site footer">
      <img className="footer-ribbon" src={spectrumRibbon} alt="" aria-hidden="true" width={1700} height={76} />
      <img
        className="footer-accent"
        src={geometricAccent}
        alt=""
        aria-hidden="true"
        width={1728}
        height={960}
        loading="lazy"
      />
      <div className="container footer-compact-inner">
        <div className="footer-lockup">
          <img
            src="./assets/gdg-kathmandu-logo.png"
            alt="Google Developer Groups Kathmandu"
            width={1909}
            height={1668}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div>
          <p className="footer-compact-title">DevFest Nepal 2026 · Hosted by GDG Kathmandu</p>
          <p className="footer-compact-note">Build, Secure, Scale · All event times are Nepal Time (NPT, UTC+5:45).</p>
          <p className="footer-compact-note">#DevFestNepal · #GDGKathmandu · #BuildWithAI</p>
        </div>
      </div>
    </footer>
  );
}
