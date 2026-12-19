import { Check, Copy, Download, ExternalLink, Gift } from 'lucide-react';
import { EVENT_BENEFIT_LINKS, VENUE_INFO } from '../data/eventData';

interface CreditsViewProps {
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

/** Only today's (Dec 19) claim links; Dec 18 and Dec 5 links are not shown here. */
const TODAY_LINKS = EVENT_BENEFIT_LINKS.find((group) => group.id === 'dec19-benefits')?.links ?? [];

export function CreditsView({ copiedKey, onCopy }: CreditsViewProps) {
  return (
    <div className="fest-page">
      <div className="container">
        <h1 className="fest-h1">Credits</h1>
        <p className="fest-lead">
          Google Cloud credits for DevFest Nepal 2026 attendees, Sat, Dec 19. Claim them with a personal{' '}
          <span className="mono" translate="no">@gmail.com</span> account.
        </p>

        <section className="fest-section" aria-labelledby="credits-links-heading">
          <h2 id="credits-links-heading" className="fest-h2">
            Today&apos;s claim links
          </h2>
          <p className="fest-lead">Two links for today. Open either one to claim.</p>
          <ul className="claim-grid">
            {TODAY_LINKS.map((item) => {
              const copyId = `credits-${item.id}`;
              const isCopied = copiedKey === copyId;
              return (
                <li key={item.id} className="claim-card">
                  <span className="claim-card-icon" aria-hidden="true">
                    <Gift size={22} />
                  </span>
                  <span className="claim-card-title">{item.label}</span>
                  <code className="claim-card-slug" translate="no">
                    {item.slug}
                  </code>
                  <span className="claim-card-actions">
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn-primary-amber claim-open">
                      <span>Claim credits</span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="claim-copy"
                      onClick={() => onCopy(item.url, copyId, `Dec 19 ${item.label}`)}
                      aria-label={`Copy ${item.label}`}
                    >
                      {isCopied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="fest-section" aria-labelledby="credits-how-heading">
          <h2 id="credits-how-heading" className="fest-h2">
            How to claim
          </h2>
          <ol className="claim-steps">
            <li>
              <span className="claim-step-title">Use a personal Google account</span>
              <span className="claim-step-copy">
                Sign in to Chrome with a personal <span className="mono" translate="no">@gmail.com</span> account, not a
                college or work account.
              </span>
            </li>
            <li>
              <span className="claim-step-title">Have a Google Developer Profile</span>
              <span className="claim-step-copy">Create or sign in to your Google Developer Profile on the same account.</span>
            </li>
            <li>
              <span className="claim-step-title">Open a claim link</span>
              <span className="claim-step-copy">Tap Claim credits above and follow the steps on the page.</span>
            </li>
          </ol>
        </section>

        <section className="fest-section" aria-labelledby="credits-guides-heading">
          <h2 id="credits-guides-heading" className="fest-h2">
            Guides
          </h2>
          <div className="claim-guides">
            <figure className="claim-video">
              <video
                className="credits-video-player"
                controls
                playsInline
                preload="none"
                poster={VENUE_INFO.cloudCreditsPosterPath}
                width={1280}
                height={720}
              >
                <source src={VENUE_INFO.cloudCreditsVideoPath} type="video/mp4" />
                <track kind="captions" src="./guides/credits-walkthrough.vtt" srcLang="en" label="English captions" />
              </video>
              <figcaption>
                Video walkthrough from the Dec 5 Buildathon: claiming Cloud credits and linking Antigravity (74 seconds, with
                captions). Use today&apos;s claim links above.
              </figcaption>
            </figure>
            <ul className="link-list">
              <li>
                <a href={VENUE_INFO.cloudCreditsGuideUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} aria-hidden="true" />
                  <span className="link-list-text">
                    <span className="link-list-title">Step-by-step redemption guide</span>
                    <span className="link-list-note" translate="no">
                      g.dev/ai/usecloudcredits
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a href={VENUE_INFO.cloudCreditsVideoPath} download="Claim_Cloud_Credits_and_Link_Antigravity.mp4">
                  <Download size={18} aria-hidden="true" />
                  <span className="link-list-text">
                    <span className="link-list-title">Download the video</span>
                    <span className="link-list-note">MP4 to watch later</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
