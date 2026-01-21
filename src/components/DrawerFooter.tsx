import type { FooterButton } from './Drawer.types';
import './DrawerFooter.css';

interface DrawerFooterProps {
  buttons: FooterButton[];
}

export default function DrawerFooter({ buttons }: DrawerFooterProps) {
  return (
    <div className="drawer-footer">
      <div className="drawer-footer-shadow" />
      <div className="drawer-footer-content">
        {buttons.map((button, index) => (
          <button
            key={index}
            className={`footer-button footer-button-${button.variant || 'secondary'}`}
            onClick={button.onClick}
            disabled={button.disabled}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
}
