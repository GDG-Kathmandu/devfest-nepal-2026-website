/** Compact footer: host lockup and the time-zone note. Venue and links live on Today and More. */
export function SiteFooter() {
  return (
    <footer className="site-footer-compact" aria-label="Site footer">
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
          <p className="footer-compact-note">All event times are Nepal Time (NPT, UTC+5:45).</p>
        </div>
      </div>
    </footer>
  );
}
