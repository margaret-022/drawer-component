import { useState } from 'react';
import Drawer from './components/Drawer';
import type { DrawerSize } from './components/Drawer.types';
import GasPolicyView from './components/GasPolicyView';
import './App.css';

// Custom action icons for the gas policy view
const UpArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 12V4M8 4L4 8M8 4L12 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DownArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 4V12M8 12L4 8M8 12L12 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ExpandIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M10 2H14M14 2V6M14 2L9 7M6 14H2M2 14V10M2 14L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ExternalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 3H3V13H13V10M10 2H14M14 2V6M14 2L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerSize, setDrawerSize] = useState<DrawerSize>('md');
  const [currentPage, setCurrentPage] = useState(1);

  const openDrawer = (size: DrawerSize) => {
    setDrawerSize(size);
    setIsDrawerOpen(true);
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
    console.log('Previous page');
  };

  const handleNextPage = () => {
    setCurrentPage(prev => prev + 1);
    console.log('Next page');
  };

  const handleExpand = () => {
    // Cycle through sizes: sm -> md -> lg -> xl -> sm
    const sizeOrder: DrawerSize[] = ['sm', 'md', 'lg', 'xl'];
    const currentIndex = sizeOrder.indexOf(drawerSize);
    const nextIndex = (currentIndex + 1) % sizeOrder.length;
    setDrawerSize(sizeOrder[nextIndex]);
  };

  const handleOpenNewTab = () => {
    console.log('Open in new tab');
    alert('Would open this content in a new tab');
  };

  const handleSave = () => {
    console.log('Save changes');
    alert('Changes saved!');
  };

  // Define custom actions for the gas policy drawer
  // Split into two groups with 10px spacer between them
  const gasPolicyActions = {
    primary: [
      // Utility actions (expand, new tab)
      {
        id: 'expand',
        icon: <ExpandIcon />,
        label: 'Expand drawer',
        onClick: handleExpand,
      },
      {
        id: 'newTab',
        icon: <ExternalIcon />,
        label: 'Open in new tab',
        onClick: handleOpenNewTab,
      },
    ],
    secondary: [
      // Navigation actions (pagination)
      {
        id: 'prev',
        icon: <UpArrowIcon />,
        label: 'Previous page',
        onClick: handlePrevPage,
      },
      {
        id: 'next',
        icon: <DownArrowIcon />,
        label: 'Next page',
        onClick: handleNextPage,
      },
    ],
  };

  return (
    <div className="app">
      <div className="demo-page">
        <header className="page-header">
          <h1>Drawer Component Demo</h1>
          <p className="subtitle">Test the drawer at different sizes with custom content</p>
        </header>

        <div className="demo-controls">
          <h2>Test Drawer Sizes</h2>
          <p className="controls-description">
            Click a button to open the drawer at different widths. The drawer includes:
          </p>
          <ul className="feature-list">
            <li>✓ Click outside or press ESC to close</li>
            <li>✓ Configurable action buttons (pagination, expand, new tab)</li>
            <li>✓ Configurable footer buttons</li>
            <li>✓ Smooth slide-in/out animation</li>
            <li>✓ Scrollable content area</li>
          </ul>

          <div className="size-buttons">
            <button className="size-button size-sm" onClick={() => openDrawer('sm')}>
              <span className="size-label">Small</span>
              <span className="size-spec">25% width</span>
            </button>
            <button className="size-button size-md" onClick={() => openDrawer('md')}>
              <span className="size-label">Medium</span>
              <span className="size-spec">50% width</span>
            </button>
            <button className="size-button size-lg" onClick={() => openDrawer('lg')}>
              <span className="size-label">Large</span>
              <span className="size-spec">75% width</span>
            </button>
            <button className="size-button size-xl" onClick={() => openDrawer('xl')}>
              <span className="size-label">Extra Large</span>
              <span className="size-spec">100% width (16px padding)</span>
            </button>
          </div>

          <div className="current-state">
            <p>
              <strong>Current size:</strong> {drawerSize.toUpperCase()}
              {isDrawerOpen && ' (Open)'}
            </p>
            {isDrawerOpen && <p><strong>Current page:</strong> {currentPage}</p>}
          </div>
        </div>

        <div className="demo-content">
          <div className="content-card">
            <h3>Main Page Content</h3>
            <p>This is the main page content that sits behind the drawer overlay.</p>
            <p>When the drawer opens, this content becomes non-interactive and darkened.</p>
          </div>
        </div>
      </div>

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        size={drawerSize}
        actions={gasPolicyActions}
        footer={{
          visible: true,
          buttons: [
            { label: 'Cancel', onClick: () => setIsDrawerOpen(false), variant: 'secondary' },
            { label: 'Save Changes', onClick: handleSave, variant: 'primary' },
          ],
        }}
      >
        <GasPolicyView />
      </Drawer>
    </div>
  );
}

export default App;
