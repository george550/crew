// GC Brief Generator for Figma — GC tone (Inter/Helvetica, navy/light gray/safety green)
// Avoid smart punctuation in copy.

const COLORS = {
  navy: { r: 0.043, g: 0.122, b: 0.227 },
  navyDark: { r: 0.025, g: 0.071, b: 0.149 },
  grayBG: { r: 0.949, g: 0.957, b: 0.969 },
  gray100: { r: 0.914, g: 0.925, b: 0.941 },
  gray700: { r: 0.357, g: 0.396, b: 0.447 },
  text: { r: 0.133, g: 0.157, b: 0.188 },
  safety: { r: 0.157, g: 0.780, b: 0.431 },
  white: { r: 1, g: 1, b: 1 }
};

function solid(color: RGB): Paint { return { type: 'SOLID', color }; }

function gradientNavyTexture(): Paint {
  return {
    type: 'GRADIENT_LINEAR',
    gradientTransform: [
      [0.8, 0.2, 0],
      [-0.2, 0.8, 0]
    ],
    gradientStops: [
      { position: 0, color: { ...COLORS.navyDark, a: 1 } },
      { position: 1, color: { ...COLORS.navy, a: 1 } }
    ]
  };
}

async function loadFonts() {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }).catch(async () => {
    await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
  });
}

function textNode(txt: string, opts?: Partial<TextNode & {
  size: number; weight: 'Regular'|'Medium'|'Semi Bold'|'Bold'; color?: RGB;
}>): TextNode {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: opts?.weight ?? 'Regular' };
  t.characters = txt;
  t.fontSize = opts?.size ?? 14;
  t.fills = [solid(opts?.color ?? COLORS.text)];
  return t;
}

function chip(label: string, variant: 'submitted'|'inprogress'|'ready'): FrameNode {
  const f = figma.createFrame();
  f.layoutMode = 'HORIZONTAL';
  f.primaryAxisAlignItems = 'CENTER';
  f.counterAxisAlignItems = 'CENTER';
  f.itemSpacing = 6;
  f.cornerRadius = 999;
  f.paddingTop = f.paddingBottom = 6;
  f.paddingLeft = f.paddingRight = 10;
  let bg = COLORS.gray100, fg = COLORS.gray700;
  if (variant === 'ready')       { bg = COLORS.safety; fg = COLORS.white; }
  if (variant === 'submitted')   { bg = { r: 0.875, g: 0.941, b: 0.902 }; fg = { r: 0.114, g: 0.478, b: 0.294 }; }
  if (variant === 'inprogress')  { bg = { r: 0.906, g: 0.922, b: 0.965 }; fg = { r: 0.165, g: 0.318, b: 0.635 }; }
  f.fills = [solid(bg)];
  f.appendChild(textNode(label, { size: 12, weight: 'Medium', color: fg }));
  return f;
}

function attachmentPill(name: string): FrameNode {
  const f = figma.createFrame();
  f.layoutMode = 'HORIZONTAL';
  f.primaryAxisAlignItems = 'CENTER';
  f.counterAxisAlignItems = 'CENTER';
  f.itemSpacing = 6;
  f.cornerRadius = 8;
  f.paddingTop = f.paddingBottom = 6;
  f.paddingLeft = f.paddingRight = 8;
  f.fills = [solid(COLORS.gray100)];
  const dot = figma.createEllipse(); dot.resize(6,6); dot.fills = [solid(COLORS.navy)];
  const t = textNode(name, { size: 12, color: COLORS.gray700 });
  f.appendChild(dot); f.appendChild(t);
  return f;
}

function taskCard(title: string, status: 'Submitted'|'In Progress'|'Ready for Review', attachments: string[]): FrameNode {
  const card = figma.createFrame();
  card.layoutMode = 'VERTICAL';
  card.itemSpacing = 12;
  card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 16;
  card.fills = [solid(COLORS.white)];
  card.cornerRadius = 16;

  const header = figma.createFrame();
  header.layoutMode = 'HORIZONTAL';
  header.itemSpacing = 8;
  header.counterAxisAlignItems = 'CENTER';
  header.fills = [];

  const titleNode = textNode(title, { size: 16, weight: 'Medium' });
  let variant: 'submitted'|'inprogress'|'ready' = 'submitted';
  if (status === 'In Progress') variant = 'inprogress';
  if (status === 'Ready for Review') variant = 'ready';
  const statusChip = chip(status, variant);
  header.appendChild(titleNode);
  header.appendChild(statusChip);

  const attachRow = figma.createFrame();
  attachRow.layoutMode = 'HORIZONTAL';
  attachRow.itemSpacing = 8;
  attachRow.fills = [];
  attachments.forEach(a => attachRow.appendChild(attachmentPill(a)));

  card.appendChild(header);
  card.appendChild(attachRow);
  return card;
}

function phoneMock(): FrameNode {
  const phone = figma.createFrame();
  phone.name = 'Phone';
  phone.resize(390, 844);
  phone.cornerRadius = 40;
  phone.layoutMode = 'VERTICAL';
  phone.itemSpacing = 12;
  phone.paddingTop = phone.paddingBottom = phone.paddingLeft = phone.paddingRight = 20;
  phone.fills = [solid(COLORS.grayBG)];

  const micBar = figma.createFrame();
  micBar.layoutMode = 'HORIZONTAL';
  micBar.primaryAxisAlignItems = 'CENTER';
  micBar.counterAxisAlignItems = 'CENTER';
  micBar.itemSpacing = 8;
  micBar.cornerRadius = 999;
  micBar.paddingTop = micBar.paddingBottom = 10;
  micBar.paddingLeft = micBar.paddingRight = 14;
  micBar.fills = [solid(COLORS.white)];
  const micDot = figma.createEllipse(); micDot.resize(10,10); micDot.fills = [solid(COLORS.safety)];
  const micText = textNode('Tap mic to add a task', { size: 13, color: COLORS.gray700 });
  micBar.appendChild(micDot); micBar.appendChild(micText);

  const bidCard = taskCard('Bid Package', 'Ready for Review',
    ['Master_Proposal.pdf', 'SOV.xlsx', 'RFP_Plum_Elec.pdf']);
  const invCard = taskCard('Invoice Follow-Up', 'In Progress',
    ['Invoice_1048.pdf', 'Email_Thread.msg']);

  phone.appendChild(micBar);
  phone.appendChild(bidCard);
  phone.appendChild(invCard);
  return phone;
}

function backerCard(): FrameNode {
  const f = figma.createFrame();
  f.layoutMode = 'VERTICAL';
  f.itemSpacing = 8;
  f.paddingTop = f.paddingBottom = f.paddingLeft = f.paddingRight = 20;
  f.fills = [solid(COLORS.navy), gradientNavyTexture()];
  const t = textNode('Backed by industry operators', { size: 16, weight: 'Medium', color: COLORS.white });
  const s = textNode('Built for GCs, by GC-minded folks.', { size: 12, color: COLORS.white });
  f.appendChild(t); f.appendChild(s);
  return f;
}

function mini(labelTop: string, labelBottom: string): FrameNode {
  const f = figma.createFrame();
  f.layoutMode = 'VERTICAL'; f.itemSpacing = 8; f.fills = [];
  f.counterAxisAlignItems = 'CENTER';
  f.appendChild(textNode(labelTop, { size: 12, weight: 'Medium', color: COLORS.navy }));
  f.appendChild(textNode(labelBottom, { size: 12, color: COLORS.gray700 }));
  return f;
}

function integrationsRow(): FrameNode {
  const row = figma.createFrame(); row.layoutMode = 'HORIZONTAL'; row.itemSpacing = 16; row.fills = [];
  const names = ['QuickBooks','Buildertrend','ServiceTitan','Procore','Google Drive'];
  names.forEach(n => {
    const badge = figma.createFrame();
    badge.layoutMode = 'HORIZONTAL'; badge.primaryAxisAlignItems = 'CENTER'; badge.itemSpacing = 8;
    badge.paddingTop = badge.paddingBottom = 8; badge.paddingLeft = badge.paddingRight = 12;
    badge.cornerRadius = 12;
    badge.strokes = [{ type: 'SOLID', color: { r: 0.85, g: 0.88, b: 0.92 } }];
    badge.fills = [solid(COLORS.white)];
    badge.appendChild(textNode(n, { size: 12, color: COLORS.text }));
    row.appendChild(badge);
  });
  return row;
}

function pricingTiles(): FrameNode {
  const row = figma.createFrame(); row.layoutMode = 'HORIZONTAL'; row.itemSpacing = 16; row.fills = [];
  const tiers = [
    { name: 'Starter', bullets: ['solo ops','inbox tasks'], accent: COLORS.gray100 },
    { name: 'Pro Contractor', bullets: ['crew workflows','integrations'], accent: COLORS.safety },
    { name: 'Crew Partner', bullets: ['shared points','priority lanes'], accent: COLORS.gray100 }
  ];
  tiers.forEach((tier, idx) => {
    const card = figma.createFrame(); card.layoutMode = 'VERTICAL'; card.itemSpacing = 10;
    card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 16;
    card.cornerRadius = 16; card.strokes = [{ type: 'SOLID', color: { r: 0.9, g: 0.92, b: 0.95 } }];
    card.fills = [solid(COLORS.white)];

    const tag = figma.createFrame(); tag.layoutMode = 'HORIZONTAL'; tag.primaryAxisAlignItems = 'CENTER';
    tag.paddingTop = tag.paddingBottom = 6; tag.paddingLeft = tag.paddingRight = 10; tag.cornerRadius = 999;
    tag.fills = [solid(tier.accent)];
    const tagTextColor = idx === 1 ? COLORS.white : COLORS.text;
    tag.appendChild(textNode(tier.name, { size: 12, weight: 'Medium', color: tagTextColor }));

    const ul = figma.createFrame(); ul.layoutMode = 'VERTICAL'; ul.itemSpacing = 6; ul.fills = [];
    tier.bullets.forEach(b => ul.appendChild(textNode('• ' + b, { size: 12, color: COLORS.gray700 })));

    const cta = figma.createFrame(); cta.layoutMode = 'HORIZONTAL'; cta.primaryAxisAlignItems = 'CENTER';
    cta.paddingTop = cta.paddingBottom = 8; cta.paddingLeft = cta.paddingRight = 12; cta.cornerRadius = 10;
    cta.fills = [solid(COLORS.navy)];
    cta.appendChild(textNode('Choose', { size: 12, weight: 'Medium', color: COLORS.white }));

    card.appendChild(tag); card.appendChild(ul); card.appendChild(cta);
    row.appendChild(card);
  });
  return row;
}

async function createPage() {
  await loadFonts();

  const page = figma.createFrame();
  page.name = 'GC Landing';
  page.layoutMode = 'VERTICAL';
  page.itemSpacing = 24;
  page.paddingTop = page.paddingBottom = 40;
  page.paddingLeft = page.paddingRight = 80;
  page.fills = [solid(COLORS.grayBG)];

  // Header
  const header = figma.createFrame(); header.layoutMode = 'HORIZONTAL'; header.counterAxisAlignItems = 'CENTER';
  header.itemSpacing = 20; header.fills = [];
  const brand = textNode('Backer', { size: 18, weight: 'Semi Bold', color: COLORS.navy });
  const spacer = figma.createFrame(); spacer.layoutGrow = 1; spacer.fills = [];
  const cta = figma.createFrame(); cta.layoutMode = 'HORIZONTAL'; cta.primaryAxisAlignItems = 'CENTER';
  cta.paddingTop = cta.paddingBottom = 10; cta.paddingLeft = cta.paddingRight = 14; cta.cornerRadius = 10;
  cta.fills = [solid(COLORS.navy)];
  cta.appendChild(textNode('Get Started', { size: 12, weight: 'Medium', color: COLORS.white }));
  header.appendChild(brand); header.appendChild(spacer); header.appendChild(cta);
  page.appendChild(header);

  // Hero: phone + status chips
  const hero = figma.createFrame(); hero.layoutMode = 'HORIZONTAL'; hero.counterAxisAlignItems = 'CENTER';
  hero.itemSpacing = 24; hero.fills = [];
  const left = figma.createFrame(); left.layoutMode = 'VERTICAL'; left.itemSpacing = 12; left.fills = [];
  left.appendChild(textNode('Run jobs, not paperwork.', { size: 28, weight: 'Semi Bold' }));
  left.appendChild(textNode('Talk it out, we handle the docs, follow-ups, and bids.', { size: 14, color: COLORS.gray700 }));
  const chips = figma.createFrame(); chips.layoutMode = 'HORIZONTAL'; chips.itemSpacing = 8; chips.fills = [];
  chips.appendChild(chip('Submitted', 'submitted'));
  chips.appendChild(chip('In Progress', 'inprogress'));
  chips.appendChild(chip('Ready for Review', 'ready'));
  left.appendChild(chips);
  const phone = phoneMock();
  hero.appendChild(left); hero.appendChild(phone);
  page.appendChild(hero);

  // Backer card
  page.appendChild(backerCard());

  // How-it-works minis
  const hiwLabel = textNode('How it works', { size: 16, weight: 'Medium' }); page.appendChild(hiwLabel);
  const hiw = figma.createFrame(); hiw.layoutMode = 'HORIZONTAL'; hiw.itemSpacing = 20; hiw.fills = [];
  hiw.appendChild(mini('card -> points', 'card -> points'));
  hiw.appendChild(mini('mic -> task', 'mic -> task'));
  hiw.appendChild(mini('check -> delivered', 'checkmark -> delivered'));
  page.appendChild(hiw);

  // Integrations
  const intLabel = textNode('Integrations', { size: 16, weight: 'Medium' }); page.appendChild(intLabel);
  page.appendChild(integrationsRow());

  // Pricing
  const priceLabel = textNode('Pricing', { size: 16, weight: 'Medium' }); page.appendChild(priceLabel);
  page.appendChild(pricingTiles());

  figma.currentPage.appendChild(page);
  figma.viewport.scrollAndZoomIntoView([page]);
}

figma.on('run', async () => {
  await createPage();
  figma.closePlugin('GC landing built.');
});
