import type { ActionGroups, DrawerSize } from './Drawer.types';
import './ActionBar.css';

interface ActionBarProps {
  onClose: () => void;
  actions?: ActionGroups;
  size: DrawerSize;
}

// Icon components (using simple SVGs)
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HelpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M6.5 6C6.5 5.17157 7.17157 4.5 8 4.5C8.82843 4.5 9.5 5.17157 9.5 6C9.5 6.82843 8.82843 7.5 8 7.5V8.5M8 11H8.005" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ActionBar({ onClose, actions, size }: ActionBarProps) {
  const handleHelp = () => {
    console.log('Help clicked');
    // TODO: Implement help functionality
  };

  const hasPrimary = actions?.primary && actions.primary.length > 0;
  const hasSecondary = actions?.secondary && actions.secondary.length > 0;
  const showFixedSpacer = hasPrimary && hasSecondary;

  return (
    <div className="action-bar">
      <div className="action-bar-content">
        {/* Close button with ESC label (universal) */}
        <div className="action-group">
          <button 
            className="action-button" 
            onClick={onClose}
            aria-label="Close drawer"
            title="Close (ESC)"
          >
            <CloseIcon />
          </button>
          <span className="action-label">ESC</span>
        </div>

        {/* Primary action group (e.g., expand, new tab) */}
        {actions?.primary?.map((action) => (
          <button
            key={action.id}
            className="action-button"
            onClick={action.onClick}
            aria-label={action.label}
            title={action.label}
          >
            {action.icon}
          </button>
        ))}

        {/* 10px fixed spacer between primary and secondary groups */}
        {showFixedSpacer && <div className="action-spacer-fixed" />}

        {/* Secondary action group (e.g., pagination) - grouped with tighter spacing */}
        {hasSecondary && (
          <div className="action-group-secondary">
            {actions?.secondary?.map((action) => (
              <button
                key={action.id}
                className="action-button"
                onClick={action.onClick}
                aria-label={action.label}
                title={action.label}
              >
                {action.icon}
              </button>
            ))}
          </div>
        )}

        {/* Flex spacer to push help to bottom */}
        <div className="action-spacer-flex" />

        {/* Help button at bottom (universal) */}
        <button 
          className="action-button" 
          onClick={handleHelp}
          aria-label="Help"
          title="Help"
        >
          <HelpIcon />
        </button>
      </div>
    </div>
  );
}
