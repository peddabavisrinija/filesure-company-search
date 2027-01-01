import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import Fuse from "fuse.js";
import { Search, Building2, MapPin, CalendarDays, X, ArrowUpRight, SlidersHorizontal, ShieldCheck, FileSearch, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import "./App.css";

const PAGE_SIZE = 10;

const money = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return "Not available";
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(number);
};

const statusClass = (status = "") => {
  const s = status.toLowerCase();
  if (s === "active") return "active";
  if (s === "amalgamated") return "amalgamated";
  if (s === "strike off") return "strike";
  return "liquidation";
};

function App() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("All States");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("/companies.csv")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load companies.csv");
        return response.text();
      })
      .then((csv) => {
        const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });
        setCompanies(parsed.data.filter((row) => row.company_number && row.name));
        setLoading(false);
      })
      .catch(() => {
        setError("We couldn't load the company directory. Check that companies.csv is inside the public folder.");
        setLoading(false);
      });
  }, []);

  const states = useMemo(() => {
    const uniqueStates = [...new Set(companies.map((c) => c.state).filter(Boolean))];
    return ["All States", ...uniqueStates.sort((a, b) => a.localeCompare(b))];
  }, [companies]);

  const fuse = useMemo(() => new Fuse(companies, {
    keys: [
      { name: "company_number", weight: 1 },
      { name: "name", weight: 0.9 },
      { name: "old_name", weight: 0.85 },
      { name: "state", weight: 0.2 }
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true
  }), [companies]);

  const results = useMemo(() => {
    let matches = query.trim()
      ? fuse.search(query.trim()).map((item) => item.item)
      : companies;

    if (stateFilter !== "All States") {
      matches = matches.filter((c) => c.state === stateFilter);
    }
    if (statusFilter !== "All Statuses") {
      matches = matches.filter((c) => c.status === statusFilter);
    }
    return matches;
  }, [query, fuse, companies, stateFilter, statusFilter]);

  useEffect(() => {
    setPage(1);
  }, [query, stateFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const visibleResults = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const reset = () => {
    setQuery("");
    setStateFilter("All States");
    setStatusFilter("All Statuses");
    setPage(1);
  };

  const examples = ["Bluepeak", "Kaveriya", "Everline Foods"];

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Building2 size={21} /></span>
          <span>file<span className="brand-light">sure</span></span>
        </a>
        <div className="topbar-right">
          <span className="directory-label"><span className="live-dot" /> Company directory</span>
          <span className="topbar-divider" />
          <span className="india-label">INDIA</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><ShieldCheck size={14} /> COMPANY INTELLIGENCE, SIMPLIFIED</div>
          <h1>Find the right company.<br /><span>With confidence.</span></h1>
          <p className="hero-copy">
            Search registered Indian companies by name, previous name or
            Corporate Identification Number. Get the details that matter, faster.
          </p>

          <div className="search-panel">
            <div className="search-input-wrap">
              <Search size={21} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                placeholder="Search company name, old name or CIN..."
                aria-label="Search companies"
              />
              {query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={17} /></button>}
              <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
                <SlidersHorizontal size={17} /><span>Filters</span>
              </button>
            </div>
            {showFilters && (
              <div className="filter-panel">
                <label>STATE
                  <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                    {states.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <label>COMPANY STATUS
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    {["All Statuses", "Active", "Amalgamated", "Strike Off", "Under Liquidation"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <button className="reset-button" onClick={reset}><RotateCcw size={14} /> Reset all</button>
              </div>
            )}
            {!query && (
              <div className="search-examples">
                <span>TRY SEARCHING</span>
                {examples.map((example) => (
                  <button key={example} onClick={() => setQuery(example)}>{example}</button>
                ))}
              </div>
            )}
          </div>
          <div className="hero-footnote"><ShieldCheck size={14} /> Search across registered names, previous names and CINs</div>
        </section>

        <section className="results-section">
          <div className="results-heading">
            <div>
              <div className="section-kicker">DIRECTORY</div>
              <h2>{query ? "Search results" : "Company directory"}</h2>
              <p>{loading ? "Loading company records..." : `${results.length.toLocaleString("en-IN")} ${results.length === 1 ? "company" : "companies"} found`}</p>
            </div>
            <div className="results-tools">
              {(query || stateFilter !== "All States" || statusFilter !== "All Statuses") &&
                <button className="text-reset" onClick={reset}>Clear search <X size={14} /></button>}
              <span className="records-pill"><FileSearch size={14} /> {companies.length} records</span>
            </div>
          </div>

          {loading && <div className="loading-state"><div className="loader" /> Loading company directory...</div>}
          {error && <div className="empty-state"><FileSearch size={30} /><h3>Unable to load records</h3><p>{error}</p></div>}

          {!loading && !error && results.length > 0 && (
            <>
              <div className="company-list">
                {visibleResults.map((company) => (
                  <article className="company-card" key={company.company_number}>
                    <div className="company-symbol"><Building2 size={20} /></div>
                    <div className="company-main">
                      <div className="company-title-row">
                        <h3>{company.name}</h3>
                        <span className={`status-badge ${statusClass(company.status)}`}><i />{company.status}</span>
                      </div>
                      <div className="company-meta">
                        <span><span className="meta-label">CIN</span> {company.company_number}</span>
                        <span><MapPin size={13} /> {company.state}</span>
                        <span><CalendarDays size={13} /> {company.incorporated || "Date unavailable"}</span>
                      </div>
                      {company.old_name && <div className="old-name">Previously known as: <strong>{company.old_name}</strong></div>}
                    </div>
                    <button className="view-button" onClick={() => setSelected(company)} aria-label={`View ${company.name}`}>
                      <span>View details</span><ArrowUpRight size={17} />
                    </button>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="pagination" aria-label="Company result pages">
                  <button className="page-arrow" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <div className="page-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                      .reduce((items, p, i, arr) => {
                        if (i > 0 && p - arr[i - 1] > 1) items.push("...");
                        items.push(p);
                        return items;
                      }, [])
                      .map((p, i) => p === "..." 
                        ? <span className="page-ellipsis" key={`ellipsis-${i}`}>...</span>
                        : <button key={p} className={`page-number ${page === p ? "current" : ""}`} onClick={() => setPage(p)}>{p}</button>
                      )}
                  </div>
                  <button className="page-arrow" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
                    Next <ChevronRight size={16} />
                  </button>
                </nav>
              )}
              <p className="page-summary">
                Showing {(page - 1) * PAGE_SIZE + 1}â€“{Math.min(page * PAGE_SIZE, results.length)} of {results.length.toLocaleString("en-IN")} companies
              </p>
            </>
          )}

          {!loading && !error && results.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon"><Search size={25} /></div>
              <h3>No matching companies found</h3>
              <p>Try a different spelling, search using the CIN, or check the previous company name.</p>
              <button className="empty-reset" onClick={reset}>Clear search and filters</button>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#">filesure<span>.</span></a>
        <p>Company search experience Â· Assessment dataset</p>
        <span className="footer-note">Built for clarity and discovery</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <section className="details-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div className="modal-icon"><Building2 size={23} /></div>
              <button className="modal-close" autoFocus onClick={() => setSelected(null)} aria-label="Close"><X size={20} /></button>
            </div>
            <div className="modal-eyebrow">COMPANY RECORD</div>
            <h2>{selected.name}</h2>
            <span className={`status-badge ${statusClass(selected.status)}`}><i />{selected.status}</span>
            <div className="detail-grid">
              <div className="detail-item full"><span>Corporate Identification Number</span><strong>{selected.company_number}</strong></div>
              <div className="detail-item"><span>Registered state</span><strong>{selected.state || "Not available"}</strong></div>
              <div className="detail-item"><span>Date of incorporation</span><strong>{selected.incorporated || "Not available"}</strong></div>
              <div className="detail-item full"><span>Paid-up capital</span><strong>{money(selected.paid_up_capital_inr)}</strong></div>
              {selected.old_name && <div className="detail-item full"><span>Previous registered name</span><strong>{selected.old_name}</strong></div>}
            </div>
            <button className="modal-done" onClick={() => setSelected(null)}>Close details</button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
