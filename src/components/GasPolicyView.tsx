import './GasPolicyView.css';

export default function GasPolicyView() {
  return (
    <div className="gas-policy-view">
      {/* Header */}
      <div className="section-header">
        <div className="header-content">
          <h1 className="header-title">Moonshot Genesis Private Mint Gas</h1>
          <span className="badge badge-success">Active</span>
        </div>
      </div>

      {/* Policy Info */}
      <div className="policy-info-card">
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Policy ID</span>
            <span className="info-value">pol_7x8k2m9n4q5r</span>
          </div>
          <div className="info-item">
            <span className="info-label">Last Updated</span>
            <span className="info-value">
              <span className="clock-icon">🕐</span>
              Nov 20, 2024 at 3:42 PM
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Application</span>
            <span className="info-value">DeFi Trading Platform</span>
          </div>
          <div className="info-item">
            <span className="info-label">Networks</span>
            <div className="network-logos">
              <span className="network-badge" title="Ethereum">Ξ</span>
              <span className="network-badge" title="Polygon">◇</span>
              <span className="network-badge" title="Base">⬡</span>
            </div>
          </div>
        </div>
      </div>

      {/* Monitoring Cards */}
      <div className="monitoring-grid">
        <div className="stat-card">
          <div className="stat-header">
            <h3 className="stat-title">Total spend</h3>
            <select className="network-dropdown">
              <option>All networks</option>
              <option>Ethereum</option>
              <option>Polygon</option>
              <option>Base</option>
            </select>
          </div>
          <div className="stat-content">
            <div className="stat-value">175.75 <span className="stat-unit">USD</span></div>
            <div className="stat-metric">
              <span className="metric-percent metric-warning">52.5%</span>
              <span className="metric-text"> of max spend globally</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <h3 className="stat-title">Mined transactions</h3>
          </div>
          <div className="stat-content">
            <div className="stat-value">1,023</div>
            <div className="stat-metric">
              <span className="metric-percent metric-success">23.25%</span>
              <span className="metric-text"> of max transactions globally</span>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Limits */}
      <div className="policy-section">
        <div className="section-header-bar">
          <h2 className="section-title">Policy Limits</h2>
          <button className="edit-button">
            <span className="edit-icon">✎</span>
            Edit
          </button>
        </div>
        <div className="limits-grid">
          <div className="limit-column">
            <div className="limit-header">
              <h4 className="limit-title">Per Policy</h4>
              <p className="limit-description">
                Maximum gas budget across all users for this policy
              </p>
            </div>
            <div className="limit-items">
              <div className="limit-item">
                <span className="limit-label">Max spend</span>
                <span className="limit-value">$1000 USD</span>
              </div>
              <div className="limit-item">
                <span className="limit-label">Max operations</span>
                <span className="limit-value">5</span>
              </div>
            </div>
          </div>

          <div className="limit-column">
            <div className="limit-header">
              <h4 className="limit-title">Per Address</h4>
              <p className="limit-description">
                Maximum gas budget per individual wallet address
              </p>
            </div>
            <div className="limit-items">
              <div className="limit-item">
                <span className="limit-label">Max spend</span>
                <span className="limit-value">$50 USD</span>
              </div>
              <div className="limit-item">
                <span className="limit-label">Max operations</span>
                <span className="limit-value">5</span>
              </div>
            </div>
          </div>

          <div className="limit-column">
            <div className="limit-header">
              <h4 className="limit-title">Per User Operation</h4>
              <p className="limit-description">
                The maximum gas budget allowed for each individual transaction initiated by a user.
              </p>
            </div>
            <div className="limit-items">
              <div className="limit-item">
                <span className="limit-label">Max spend</span>
                <span className="limit-value">$5 USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility Section */}
      <div className="policy-section">
        <div className="section-header-bar">
          <h2 className="section-title">Eligibility</h2>
          <button className="edit-button">
            <span className="edit-icon">✎</span>
            Edit
          </button>
        </div>
      </div>

      {/* Time Boundaries Section */}
      <div className="policy-section">
        <div className="section-header-bar">
          <h2 className="section-title">Time boundaries</h2>
          <button className="edit-button">
            <span className="edit-icon">✎</span>
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
