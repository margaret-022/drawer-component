# Drawer Component Demo

A production-ready, responsive drawer component built with React + TypeScript, designed for flexible content display across multiple width configurations.

## Features

✅ **Four Size Variants**
- Small (25% width)
- Medium (50% width)
- Large (75% width)
- Extra Large (100% width with 16px padding)

✅ **Structured Action Bar**
- Universal actions (Close, Help)
- Configurable primary actions (utility functions)
- Configurable secondary actions (navigation/pagination)
- Semantic grouping with appropriate visual spacing

✅ **Flexible Content Area**
- Fully scrollable main content region
- Responsive layouts that reflow at smaller widths
- Drop in any content component

✅ **Configurable Footer**
- Show/hide toggle
- Dynamic button arrays
- Primary and secondary button variants

✅ **Accessibility & UX**
- ESC key to close
- Click outside to close
- Smooth slide-in/slide-out animations
- Keyboard navigation support

## Demo

The demo includes a Gas Policy management interface showing:
- Header with status badge
- Policy metadata grid (responsive)
- Monitoring cards with dropdowns
- Multi-column policy limits (stacks responsively)
- Section headers with edit actions

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the demo.

### Build

```bash
npm run build
```

## Component API

### Drawer

```typescript
<Drawer
  isOpen={boolean}
  onClose={() => void}
  size="sm" | "md" | "lg" | "xl"
  actions={{
    primary?: ActionButton[];   // Before spacer (e.g., expand, new tab)
    secondary?: ActionButton[];  // After spacer (e.g., pagination)
  }}
  footer={{
    visible?: boolean;
    buttons?: FooterButton[];
  }}
>
  {/* Your content here */}
</Drawer>
```

### Action Button

```typescript
type ActionButton = {
  id: string;
  icon: React.ReactNode;
  label?: string;
  onClick: () => void;
};
```

### Footer Button

```typescript
type FooterButton = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
};
```

## Project Structure

```
src/
├── components/
│   ├── Drawer.tsx           # Main drawer shell
│   ├── Drawer.css
│   ├── Drawer.types.ts      # TypeScript definitions
│   ├── ActionBar.tsx        # Left action sidebar
│   ├── ActionBar.css
│   ├── DrawerFooter.tsx     # Footer with buttons
│   ├── DrawerFooter.css
│   ├── GasPolicyView.tsx    # Demo content
│   └── GasPolicyView.css
├── App.tsx                  # Demo page with size toggles
└── main.tsx
```

## Design Notes

This component was built to match Figma specifications with:
- Precise spacing (16px between action groups, 4px within paired actions)
- Clean visual hierarchy (10px spacer between action types)
- Responsive breakpoints for content reflow
- Semantic grouping for code clarity and maintenance

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS (no external UI library dependencies)

## License

MIT
