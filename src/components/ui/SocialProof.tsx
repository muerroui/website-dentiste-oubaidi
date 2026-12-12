interface SocialProofProps {
  label?: string;
  showAvatars?: boolean;
}

export function SocialProof({
  label = "Cabinet dentaire au Quartier Mimosa · Kénitra",
  showAvatars = true,
}: SocialProofProps) {
  return (
    <div className="hero-social-proof">
      {showAvatars && (
        <div className="hero-social-proof-images" aria-hidden="true">
          <svg
            className="hero-social-proof-image"
            width="56"
            height="56"
            viewBox="0 0 56 56"
            focusable="false"
          >
            <circle
              cx="28"
              cy="28"
              r="27"
              fill="var(--mimosa-paper, #fffdf7)"
              stroke="var(--mimosa-sage-light, #c7d8c5)"
            />
            <g
              transform="translate(16 16)"
              fill="none"
              stroke="var(--mimosa-forest, #114232)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.8" />
            </g>
          </svg>
        </div>
      )}
      <div className="hero-social-proof-content">
        <p className="label-text">{label}</p>
      </div>
    </div>
  );
}
