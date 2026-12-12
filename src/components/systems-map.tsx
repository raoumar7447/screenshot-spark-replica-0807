export function SystemsMap() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem]">
      <div aria-hidden="true" className="absolute inset-10 rounded-full bg-brand-blue/15 blur-3xl" />
      <svg className="relative w-full overflow-visible" viewBox="0 0 540 420" role="img" aria-labelledby="systems-map-title systems-map-description">
        <title id="systems-map-title">Connected systems around Salesforce</title>
        <desc id="systems-map-description">Salesforce connected to HubSpot, QuickBooks, Slack, Stripe, Google Workspace, and AWS.</desc>
        <defs>
          <radialGradient id="map-glow">
            <stop offset="0%" stopColor="var(--brand-blue)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--navy)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="map-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--brand-blue)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--brand-cyan)" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <ellipse cx="270" cy="210" rx="240" ry="185" fill="url(#map-glow)" />
        <path className="network-wire" d="M95 76 C150 84 190 135 222 174" />
        <path className="network-wire" d="M443 76 C390 88 350 136 318 174" />
        <path className="network-wire" d="M270 55 C270 100 270 128 270 166" />
        <path className="network-wire" d="M96 344 C152 329 190 280 224 246" />
        <path className="network-wire" d="M445 344 C387 329 348 280 316 246" />
        <path className="network-wire" d="M440 209 C392 209 357 209 326 209" />
        <circle className="network-dot" cx="170" cy="123" r="3" />
        <circle className="network-dot" cx="367" cy="122" r="3" />
        <circle className="network-dot" cx="179" cy="294" r="3" />
        <circle className="network-dot" cx="366" cy="295" r="3" />
        <rect className="network-card" x="30" y="45" width="132" height="62" rx="15" />
        <text className="network-label" x="96" y="73" textAnchor="middle">HubSpot</text>
        <text className="network-caption" x="96" y="90" textAnchor="middle">CRM</text>
        <rect className="network-card" x="378" y="45" width="132" height="62" rx="15" />
        <text className="network-label" x="444" y="73" textAnchor="middle">QuickBooks</text>
        <text className="network-caption" x="444" y="90" textAnchor="middle">FINANCE</text>
        <rect className="network-card" x="203" y="22" width="134" height="62" rx="15" />
        <text className="network-label" x="270" y="50" textAnchor="middle">Google</text>
        <text className="network-caption" x="270" y="67" textAnchor="middle">WORKSPACE</text>
        <rect className="network-card" x="30" y="313" width="132" height="62" rx="15" />
        <text className="network-label" x="96" y="341" textAnchor="middle">Slack</text>
        <text className="network-caption" x="96" y="358" textAnchor="middle">TEAM</text>
        <rect className="network-card" x="378" y="313" width="132" height="62" rx="15" />
        <text className="network-label" x="444" y="341" textAnchor="middle">Stripe</text>
        <text className="network-caption" x="444" y="358" textAnchor="middle">PAYMENTS</text>
        <rect className="network-card" x="418" y="179" width="100" height="60" rx="15" />
        <text className="network-label" x="468" y="206" textAnchor="middle">AWS</text>
        <text className="network-caption" x="468" y="222" textAnchor="middle">CLOUD</text>
        <rect className="network-core" x="178" y="162" width="184" height="96" rx="24" fill="url(#map-core)" />
        <circle cx="210" cy="210" r="16" fill="var(--navy-foreground)" fillOpacity="0.12" stroke="var(--brand-cyan)" strokeOpacity="0.65" />
        <path d="M200 205h20l-3 10h-14z" fill="none" stroke="var(--navy-foreground)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        <text className="network-label" x="284" y="205" textAnchor="middle" style={{ fontSize: 15 }}>Salesforce</text>
        <text className="network-caption" x="284" y="225" textAnchor="middle">THE CONNECTED CORE</text>
      </svg>
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-navy-foreground/10 bg-navy-foreground/[0.06] px-4 py-2 text-xs font-medium text-navy-foreground/65 shadow-xl backdrop-blur-md">
        One connected system. Less manual work.
      </div>
    </div>
  );
}