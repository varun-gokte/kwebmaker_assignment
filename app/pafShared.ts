// Shared tokens and helpers for Professionals & Facilities sections

export const PAF_FONTS =
  "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&family=Barlow:wght@400;500;600&display=swap";

export const PAF_VARS = `
  :root {
    --paf-green: #7ab800;
    --paf-green-hover: #6aa300;
    --paf-navy: #1a2e4a;
    --paf-white: #ffffff;
    --paf-off-white: #f7f5f2;
    --paf-text-body: #333333;
    --paf-text-muted: #555555;
    --paf-border: #e2deda;
  }
`;

export const PAF_COMMON_CSS = `
  .paf-wrapper {
    font-family: 'DM Sans', sans-serif;
    background: var(--paf-white);
    color: var(--paf-navy);
    margin: 0 auto;
    overflow: hidden;
  }

  .paf-section-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 28px;
  }

  .paf-section-header-left h2 {
    font-family: 'Libre Baskerville', serif;
    font-size: 24px;
    font-weight: 700;
    color: var(--paf-navy);
    margin: 0;
    display: inline;
  }

  .paf-section-header-left p {
    font-size: 13px;
    color: var(--paf-text-body);
    margin: 8px 0 0 0;
    max-width: 360px;
    line-height: 1.6;
  }

  .paf-view-btn {
    display: inline-block;
    background: #7ab800;
    color: #fff;
    border: none;
    border-radius: 50px;
    padding: 0.55rem 1.5rem;
    font-family: 'Barlow', sans-serif;
    font-size: 0.78rem;
    font-weight: 500;
    cursor: pointer;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.2s, transform 0.15s;
    flex-shrink: 0;
  }
  .paf-view-btn:hover {
    background: #6aa300;
    transform: translateY(-1px);
  }
`;