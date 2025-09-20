# QuMail Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by modern security-focused applications like ProtonMail and Signal, combined with futuristic dark interfaces seen in developer tools like Linear and Vercel Dashboard.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary**:
- Background: 220 15% 8% (deep charcoal)
- Surface: 220 15% 12% (elevated charcoal)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 0 0% 70% (muted white)

**Accent Colors**:
- Primary Teal: 180 85% 55% (vibrant security accent)
- Success: 142 76% 36% (encryption success)
- Warning: 38 92% 50% (security alerts)
- Error: 0 84% 60% (critical security issues)

### B. Typography
**Font System**: Inter via Google Fonts CDN
- Headers: 600-700 weight, tight letter spacing
- Body: 400-500 weight, comfortable line height
- Code/Keys: JetBrains Mono for cryptographic displays

### C. Layout System
**Spacing**: Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-4, p-6
- Section margins: m-6, m-8
- Icon spacing: gap-2, gap-4

### D. Component Library

**Navigation**:
- Fixed sidebar with rounded hover states (bg-slate-800)
- Active route highlighting with teal left border
- Icons with consistent 20px sizing

**Security Elements**:
- Quad-level security badges with color coding
- Lock icons for encryption status
- Key fingerprint displays in monospace
- Security level indicators with progress bars

**Email Components**:
- Card-based email list items with subtle borders
- Compose window with security selector dropdown
- Attachment handling with encryption preview
- Thread view with security level inheritance

**Forms & Controls**:
- Dark input fields with teal focus rings
- Toggle switches for security settings
- Dropdown menus with search capabilities
- Progress indicators for encryption processes

### E. Visual Treatments

**Gradients**:
- Subtle teal-to-blue gradients for security indicators
- Dark gradient overlays for depth
- Header gradients from charcoal to deep black

**Interactive States**:
- Hover: bg-slate-800 with teal text transitions
- Focus: teal ring with increased shadow
- Active: slight scale transforms for buttons
- Loading: subtle pulse animations for encryption processes

**Security Visual Language**:
- Consistent lock iconography
- Color-coded security levels (green=high, amber=medium, red=low)
- Fingerprint patterns for key visualization
- Shield icons for protected elements

## Key Design Principles

1. **Security-First Visual Hierarchy**: Most secure elements are most prominent
2. **Dark Accessibility**: High contrast ratios maintained throughout
3. **Professional Minimalism**: Clean lines, generous whitespace
4. **Consistent Interaction Patterns**: Hover states and transitions unified
5. **Trust-Building Elements**: Clear security indicators and status feedback

## Images
No hero images required. Focus on iconography and security visualization elements rather than photography. Use SVG illustrations for empty states and security concepts.