import { useEffect, useRef } from 'react';
import ActionBar from './ActionBar';
import DrawerFooter from './DrawerFooter';
import type { DrawerProps, DrawerSize, ActionButton, FooterButton } from './Drawer.types';
import './Drawer.css';

// Re-export types
export type { DrawerSize, ActionButton, FooterButton } from './Drawer.types';

export default function Drawer({
  isOpen,
  onClose,
  size = 'md',
  actions = [],
  footer = { visible: true, buttons: [] },
  children,
}: DrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Handle ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when drawer is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Handle click outside
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const sizeClass = `drawer-size-${size}`;

  // Default footer buttons if none provided
  const footerButtons = footer.buttons && footer.buttons.length > 0 
    ? footer.buttons 
    : [{ label: 'Close', onClick: onClose, variant: 'secondary' as const }];

  return (
    <div className="drawer-overlay" onClick={handleOverlayClick}>
      <div ref={drawerRef} className={`drawer-container ${sizeClass}`}>
        <ActionBar 
          onClose={onClose} 
          actions={actions}
          size={size}
        />
        
        <div className="drawer-main">
          <div className="drawer-content">
            {children}
          </div>
          
          {footer.visible !== false && (
            <DrawerFooter buttons={footerButtons} />
          )}
        </div>
      </div>
    </div>
  );
}
