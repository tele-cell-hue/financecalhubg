import { useState } from "react";

const TEAL = "#00BCD4";
const TEAL_DARK = "#00ACC1";
const BG = "#F0F2F5";
const CARD_BG = "#FFFFFF";
const TEXT = "#1A1A2E";
const MUTED = "#6B7280";
const BORDER = "#E5E7EB";
const RED = "#EF4444";

const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: BG,
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: TEXT,
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: CARD_BG,
    borderBottom: `1px solid ${BORDER}`,
    padding: "16px 32px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#E0F7FA",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
  },
  logoText: { lineHeight: 1.2 },
  logoTitle: { fontWeight: 700, fontSize: 18, color: TEXT },
  logoSub: { fontSize: 12, color: MUTED },
  hero: {
    textAlign: "center",
    padding: "56px 24px 32px",
  },
  heroTitle: {
    fontSize: "clamp(28px, 5vw, 52px)",
    fontWeight: 800,
    color: TEXT,
    marginBottom: 16,
    lineHeight: 1.15,
  },
  heroSub: {
    fontSize: 16,
    color: MUTED,
    maxWidth: 560,
    margin: "0 auto",
    lineHeight: 1.7,
  },
  tabBar: {
    display: "flex",
    justifyContent: "center",
    gap: 8,
    padding: "24px 24px 0",
    flexWrap: "wrap",
  },
  tabActive: {
    backgroundColor: TEAL,
    color: "#fff",
    border: "none",
    borderRadius: 50,
    padding: "10px 20px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  tabInactive: {
    backgroundColor: "transparent",
    color: MUTED,
    border: "none",
    borderRadius: 50,
    padding: "10px 20px",
    fontWeight: 500,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  main: {
    flex: 1,
    padding: "32px 24px 64px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: "32px",
    width: "100%",
    maxWidth: 640,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
  },
  cardIcon: { fontSize: 20, color: TEAL },
  cardTitle: { fontWeight: 700, fontSize: 18, color: TEXT },
  cardDesc: { color: MUTED, fontSize: 14, marginBottom: 28 },
  fieldGroup: { marginBottom: 20 },
  label: {
    display: "block",
    fontSize: 14,
    fontWeight: 500,
    color: TEXT,
    marginBottom: 8,
  },
  required: { color: RED, marginLeft: 4 },
  inputWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    border: `1.5px solid ${BORDER}`,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  inputPrefix: {
    padding: "0 12px",
    color: MUTED,
    fontSize: 15,
    borderRight: `1px solid ${BORDER}`,
    height: "100%",
    display: "flex",
    alignItems: "center",
    minHeight: 46,
  },
  inputSuffix: {
    padding: "0 12px",
    color: MUTED,
    fontSize: 15,
    borderLeft: `1px solid ${BORDER}`,
    display: "flex",
    alignItems: "center",
    minHeight: 46,
  },
  input: {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "12px 14px",
    fontSize: 15,
    color: TEXT,
    backgroundColor: "transparent",
    width: "100%",
  },
  btn: {
    width: "100%",
    backgroundColor: TEAL,
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "14px",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
    marginTop: 8,
    transition: "background 0.2s",
  },
  result: {
    marginTop: 24,
    backgroundColor: "#E0F7FA",
    borderRadius: 10,
    padding: "20px 24px",
    borderLeft: `4px solid ${TEAL}`,
  },
  resultLabel: { fontSize: 13, color: MUTED, marginBottom: 4 },
  resultValue: { fontSize: 28, fontWeight: 800, color: TEAL },
  resultSub: { fontSize: 13, color: MUTED, marginTop: 4 },
  resultGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    marginTop: 12,
  },
  resultItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: "12px 16px",
  },
  resultItemLabel: { fontSize: 12, color: MUTED },
  resultItemValue: { fontSize: 16, fontWeight: 700, color: TEXT, marginTop: 2 },
  footer: {
    borderTop: `1px solid ${BORDER}`,
    backgroundColor: CARD_BG,
    padding: "20px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    fontSize: 13,
    color: MUTED,
  },
  footerLinks: { display: "flex", gap: 20 },
  footerLink: { color: MUTED, textDecoration: "none" },
};

function Field({ label, required, prefix, suffix, value, onChange, placeholder, type = "number" }) {
  return (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>
        {label}
        {required && <span style={styles.required}>*</span>}
      </label>
      <div style={styles.inputWrap}>
        {prefix && <span style={styles.inputPrefix}>{prefix}</span>}
        <input
          type={type}
          style={styles.input}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
        {suffix && <span style={styles.inputSuffix}>{suffix}</span>}
      </div>
    </div>
  );
}

function fmt(n, decimals = 2) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function LoanCalculator() {
  const [amount, setAmount] = useState("25000.00");
  const [rate, setRate] = useState("5.50");
  const [term, setTerm] = useState("5");
  const [result, setResult] = useState(null);

  function calculate() {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(term) * 12;
    if (!P || !r || !n) return;
    const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthly * n;
    setResult({ monthly, total, interest: total - P });
  }

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardIcon}>🧮</span>
        <span style={styles.cardTitle}>Loan payment calculator</span>
      </div>
      <p style={styles.cardDesc}>Calculate your monthly loan payment based on principal, interest rate, and term</p>
      <Field label="Loan amount" required prefix="$" value={amount} onChange={setAmount} placeholder="25000.00" />
      <Field label="Annual interest rate" required suffix="%" value={rate} onChange={setRate} placeholder="5.50" />
      <Field label="Loan term (years)" required value={term} onChange={setTerm} placeholder="5" />
      <button style={styles.btn} onClick={calculate} onMouseOver={e => e.target.style.background = TEAL_DARK} onMouseOut={e => e.target.style.background = TEAL}>
        Calculate monthly payment
      </button>
      {result && (
        <div style={styles.result}>
          <div style={styles.resultLabel}>Monthly Payment</div>
          <div style={styles.resultValue}>${fmt(result.monthly)}</div>
          <div style={styles.resultGrid}>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Total Payment</div>
              <div style={styles.resultItemValue}>${fmt(result.total)}</div>
            </div>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Total Interest</div>
              <div style={styles.resultItemValue}>${fmt(result.interest)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CompoundInterest() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [frequency, setFrequency] = useState("12");
  const [result, setResult] = useState(null);

  function calculate() {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = parseFloat(frequency);
    if (!P || !r || !t || !n) return;
    const A = P * Math.pow(1 + r / n, n * t);
    setResult({ final: A, gained: A - P });
  }

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardIcon}>📈</span>
        <span style={styles.cardTitle}>Compound interest calculator</span>
      </div>
      <p style={styles.cardDesc}>See how your investment grows over time with compound interest</p>
      <Field label="Principal amount" required prefix="$" value={principal} onChange={setPrincipal} placeholder="10000" />
      <Field label="Annual interest rate" required suffix="%" value={rate} onChange={setRate} placeholder="7" />
      <Field label="Time period (years)" required value={years} onChange={setYears} placeholder="10" />
      <div style={styles.fieldGroup}>
        <label style={styles.label}>Compounding frequency<span style={styles.required}>*</span></label>
        <div style={styles.inputWrap}>
          <select
            style={{ ...styles.input, appearance: "auto" }}
            value={frequency}
            onChange={e => setFrequency(e.target.value)}
          >
            <option value="1">Annually</option>
            <option value="4">Quarterly</option>
            <option value="12">Monthly</option>
            <option value="365">Daily</option>
          </select>
        </div>
      </div>
      <button style={styles.btn} onClick={calculate} onMouseOver={e => e.target.style.background = TEAL_DARK} onMouseOut={e => e.target.style.background = TEAL}>
        Calculate compound interest
      </button>
      {result && (
        <div style={styles.result}>
          <div style={styles.resultLabel}>Final Amount</div>
          <div style={styles.resultValue}>${fmt(result.final)}</div>
          <div style={styles.resultGrid}>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Principal</div>
              <div style={styles.resultItemValue}>${fmt(parseFloat(principal))}</div>
            </div>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Interest Earned</div>
              <div style={styles.resultItemValue}>${fmt(result.gained)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SavingsGoal() {
  const [goal, setGoal] = useState("50000");
  const [current, setCurrent] = useState("5000");
  const [rate, setRate] = useState("4");
  const [years, setYears] = useState("5");
  const [result, setResult] = useState(null);

  function calculate() {
    const G = parseFloat(goal);
    const C = parseFloat(current);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;
    if (!G || !n) return;
    // FV of current savings
    const fvCurrent = C * Math.pow(1 + r, n);
    const remaining = G - fvCurrent;
    // Monthly savings needed
    const monthly = r > 0 ? (remaining * r) / (Math.pow(1 + r, n) - 1) : remaining / n;
    setResult({ monthly: Math.max(0, monthly), fvCurrent });
  }

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardIcon}>🎯</span>
        <span style={styles.cardTitle}>Savings goal calculator</span>
      </div>
      <p style={styles.cardDesc}>Find out how much you need to save monthly to reach your financial goal</p>
      <Field label="Savings goal" required prefix="$" value={goal} onChange={setGoal} placeholder="50000" />
      <Field label="Current savings" required prefix="$" value={current} onChange={setCurrent} placeholder="5000" />
      <Field label="Annual interest rate" required suffix="%" value={rate} onChange={setRate} placeholder="4" />
      <Field label="Time to reach goal (years)" required value={years} onChange={setYears} placeholder="5" />
      <button style={styles.btn} onClick={calculate} onMouseOver={e => e.target.style.background = TEAL_DARK} onMouseOut={e => e.target.style.background = TEAL}>
        Calculate monthly savings
      </button>
      {result && (
        <div style={styles.result}>
          <div style={styles.resultLabel}>Monthly Savings Needed</div>
          <div style={styles.resultValue}>${fmt(result.monthly)}</div>
          <div style={styles.resultSub}>to reach your goal of ${fmt(parseFloat(goal))} in {years} years</div>
        </div>
      )}
    </div>
  );
}

function ROICalculator() {
  const [invested, setInvested] = useState("10000");
  const [returned, setReturned] = useState("15000");
  const [years, setYears] = useState("3");
  const [result, setResult] = useState(null);

  function calculate() {
    const inv = parseFloat(invested);
    const ret = parseFloat(returned);
    const t = parseFloat(years);
    if (!inv || !ret) return;
    const roi = ((ret - inv) / inv) * 100;
    const annualized = (Math.pow(ret / inv, 1 / t) - 1) * 100;
    setResult({ roi, annualized, gain: ret - inv });
  }

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardIcon}>⚙️</span>
        <span style={styles.cardTitle}>ROI calculator</span>
      </div>
      <p style={styles.cardDesc}>Calculate your return on investment and annualized growth rate</p>
      <Field label="Initial investment" required prefix="$" value={invested} onChange={setInvested} placeholder="10000" />
      <Field label="Final value / return" required prefix="$" value={returned} onChange={setReturned} placeholder="15000" />
      <Field label="Investment period (years)" required value={years} onChange={setYears} placeholder="3" />
      <button style={styles.btn} onClick={calculate} onMouseOver={e => e.target.style.background = TEAL_DARK} onMouseOut={e => e.target.style.background = TEAL}>
        Calculate ROI
      </button>
      {result && (
        <div style={styles.result}>
          <div style={styles.resultLabel}>Return on Investment</div>
          <div style={styles.resultValue}>{fmt(result.roi, 1)}%</div>
          <div style={styles.resultGrid}>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Net Gain</div>
              <div style={styles.resultItemValue}>${fmt(result.gain)}</div>
            </div>
            <div style={styles.resultItem}>
              <div style={styles.resultItemLabel}>Annualized ROI</div>
              <div style={styles.resultItemValue}>{fmt(result.annualized, 1)}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: "loan", label: "Loan Calculator", icon: "🧮" },
  { id: "compound", label: "Compound Interest", icon: "📈" },
  { id: "savings", label: "Savings Goal", icon: "🎯" },
  { id: "roi", label: "ROI Calculator", icon: "⚙️" },
];

export default function App() {
  const [tab, setTab] = useState("loan");

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.logoIcon}>🧮</div>
        <div style={styles.logoText}>
          <div style={styles.logoTitle}>FinanceCalcHub</div>
          <div style={styles.logoSub}>Professional financial calculators</div>
        </div>
      </header>

      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Financial calculators made simple</h1>
        <p style={styles.heroSub}>
          Make informed financial decisions with our suite of professional calculators.
          Calculate loan payments, investment returns, and savings goals instantly.
        </p>
      </div>

      <div style={styles.tabBar}>
        {TABS.map(t => (
          <button
            key={t.id}
            style={tab === t.id ? styles.tabActive : styles.tabInactive}
            onClick={() => setTab(t.id)}
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <main style={styles.main}>
        {tab === "loan" && <LoanCalculator />}
        {tab === "compound" && <CompoundInterest />}
        {tab === "savings" && <SavingsGoal />}
        {tab === "roi" && <ROICalculator />}
      </main>

      <footer style={styles.footer}>
        <span>© 2026 FinanceCalcHub. All rights reserved.</span>
        <div style={styles.footerLinks}>
          <a href="#" style={styles.footerLink}>Privacy Policy</a>
          <a href="#" style={styles.footerLink}>Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
