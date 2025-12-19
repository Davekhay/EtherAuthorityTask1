import React, { useState } from 'react';

const contracts = [
  { name: "HelloWorld", address: "0x9ed344b920b9fd86e16ee4a2ce258c6d1037c635", icon: "👋" },
  { name: "Counter", address: "0x99cc7e19904e634c203a791a1574ee684efe05a7", icon: "🔢" },
  { name: "SimpleStorage", address: "0x3a28997591f6a3037f52f951933728f1e7cf3413", icon: "💾" },
  { name: "Ownable", address: "0x2a6ad0040b746d73f91abf22e58001fbdbd1b682", icon: "👑" },
  { name: "EtherTransfer", address: "0xcaa957d731358f15d3d5931ee15393cbdca39bde", icon: "💸" },
  { name: "AccountOwnership", address: "0xcb478d1c1f505c0d9fb981f543edd6b8faab4a60", icon: "🛡️" },
  { name: "StudentRegistration", address: "0x63cfe82400802e8ca9c95814c469746adfe0f4c6", icon: "🎓" },
  { name: "Voting", address: "0x10ad94d5cdabb9952d3cdb31bcdf3b01c5565065", icon: "🗳️" },
  { name: "InternshipStatus", address: "0x0e2887e285a7e1a6bccde16b1ec4427b9d9655a4", icon: "📊" }
];

export default function App() {
  const [copyStatus, setCopyStatus] = useState("");

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopyStatus("Address Copied!");
    setTimeout(() => setCopyStatus(""), 2000);
  };

  return (
    <div style={styles.appWrapper}>
      <div style={styles.container}>
        {/* Header Section */}
        <header style={styles.header}>
          <h1 style={styles.title}>Blockchain <span style={styles.accent}>Registry</span></h1>
          <p style={styles.subtitle}>Sepolia Testnet Environment • Dec 19, 2025</p>
          {copyStatus && <div style={styles.toast}>{copyStatus}</div>}
        </header>

        <main style={styles.main}>
          {/* Contract Grid */}
          <section style={{marginBottom: '40px'}}>
            <h2 style={styles.sectionTitle}>Deployed Smart Contracts</h2>
            <div style={styles.grid}>
              {contracts.map((c, i) => (
                <div key={i} style={styles.card} onClick={() => copyToClipboard(c.address)}>
                  <div style={styles.cardHeader}>
                    <span style={{fontSize: '24px'}}>{c.icon}</span>
                    <h4 style={styles.cardName}>{c.name}</h4>
                  </div>
                  <code style={styles.address}>{c.address.slice(0, 12)}...{c.address.slice(-10)}</code>
                  <div style={styles.copyHint}>Click to Copy Address</div>
                </div>
              ))}
            </div>
          </section>

          {/* Project Details (Replaced AI BS) */}
          <section>
            <h2 style={styles.sectionTitle}>System Architecture</h2>
            <div style={styles.techGrid}>
              <div style={styles.techCard}>
                <h4 style={{margin: '0 0 10px 0', color: '#38bdf8'}}>Foundry Framework</h4>
                <p style={{margin: 0, fontSize: '0.9rem', color: '#94a3b8'}}>Used for high-speed compilation, testing, and Sepolia deployment scripts.</p>
              </div>
              <div style={styles.techCard}>
                <h4 style={{margin: '0 0 10px 0', color: '#38bdf8'}}>Sepolia Network</h4>
                <p style={{margin: 0, fontSize: '0.9rem', color: '#94a3b8'}}>All 9 contracts verified and broadcasted to the Ethereum Testnet.</p>
              </div>
              <div style={styles.techCard}>
                <h4 style={{margin: '0 0 10px 0', color: '#38bdf8'}}>React 19 Frontend</h4>
                <p style={{margin: 0, fontSize: '0.9rem', color: '#94a3b8'}}>Single-page dashboard for contract interaction and registry tracking.</p>
              </div>
            </div>
          </section>
        </main>

        <footer style={styles.footer}>
          Final Submission Phase 1 • Built with ⚡ by Intern
        </footer>
      </div>
    </div>
  );
}

const styles = {
  appWrapper: { 
    backgroundColor: '#0f172a', 
    minHeight: '100vh', 
    width: '100%', 
    margin: 0, 
    padding: 0,
    overflowX: 'hidden' 
  },
  container: { 
    maxWidth: '1200px', 
    margin: '0 auto', 
    padding: '40px 20px', 
    boxSizing: 'border-box' 
  },
  header: { textAlign: 'center', marginBottom: '50px' },
  title: { fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', fontWeight: '800', margin: '0', color: '#f8fafc' },
  accent: { color: '#38bdf8' },
  subtitle: { color: '#94a3b8', marginTop: '10px' },
  main: { width: '100%' },
  sectionTitle: { fontSize: '1.2rem', borderLeft: '4px solid #38bdf8', paddingLeft: '15px', marginBottom: '20px', color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '1px' },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
    gap: '20px' 
  },
  card: { 
    backgroundColor: '#1e293b', 
    padding: '20px', 
    borderRadius: '12px', 
    border: '1px solid #334155', 
    cursor: 'pointer', 
    transition: 'transform 0.2s',
    ':hover': { transform: 'translateY(-5px)' }
  },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' },
  cardName: { margin: 0, fontSize: '1.1rem', color: '#f1f5f9' },
  address: { display: 'block', backgroundColor: '#0f172a', padding: '10px', borderRadius: '6px', color: '#38bdf8', fontSize: '0.8rem', textAlign: 'center', fontFamily: 'monospace', wordBreak: 'break-all' },
  copyHint: { fontSize: '0.65rem', textAlign: 'center', marginTop: '10px', color: '#64748b', textTransform: 'uppercase' },
  techGrid: { display: 'flex', gap: '20px', flexWrap: 'wrap' },
  techCard: { backgroundColor: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155', flex: '1 1 300px' },
  toast: { position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#10b981', color: 'white', padding: '10px 25px', borderRadius: '30px', zIndex: 100, fontWeight: 'bold' },
  footer: { textAlign: 'center', marginTop: '80px', color: '#475569', fontSize: '0.85rem' }
};