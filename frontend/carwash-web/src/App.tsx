import { useEffect, useState } from 'react'
import './App.css'

type Tenant = {
  id: string
  name: string
  contactEmail: string | null
  createdAt: string
}

type IconName =
  | 'dashboard'
  | 'customers'
  | 'vehicles'
  | 'services'
  | 'bookings'
  | 'payments'
  | 'reports'
  | 'settings'

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  switch (name) {
    case 'dashboard':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      )

    case 'customers':
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )

    case 'vehicles':
      return (
        <svg {...common}>
          <path d="M5 17h14" />
          <path d="M6 17l1.5-6h9L18 17" />
          <path d="M4 17v2" />
          <path d="M20 17v2" />
          <circle cx="7" cy="17" r="1.5" />
          <circle cx="17" cy="17" r="1.5" />
          <path d="M8 11l1-3h6l1 3" />
        </svg>
      )

    case 'services':
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.8-2.8z" />
        </svg>
      )

    case 'bookings':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M8 14h2M14 14h2M8 17h2" />
        </svg>
      )

    case 'payments':
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
          <path d="M6 15h4" />
        </svg>
      )

    case 'reports':
      return (
        <svg {...common}>
          <path d="M4 19V5" />
          <path d="M4 19h17" />
          <path d="M8 16v-5" />
          <path d="M12 16V8" />
          <path d="M16 16v-3" />
          <path d="M20 16V6" />
        </svg>
      )

    case 'settings':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.4 1.4-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-2v-.08a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.4-1.4.06-.06A1.7 1.7 0 0 0 9.6 15a1.7 1.7 0 0 0-1.55-1H8v-2h.08a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.4-1.4.06.06A1.7 1.7 0 0 0 12.57 8a1.7 1.7 0 0 0 1-1.55V6h2v.08a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.4 1.4-.06.06A1.7 1.7 0 0 0 19.5 10a1.7 1.7 0 0 0 1.55 1H21v2h-.08a1.7 1.7 0 0 0-1.52 2z" />
        </svg>
      )
  }
}

function App() {
  const [tenant, setTenant] = useState<Tenant | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('http://localhost:5242/api/tenants')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`)
        }

        return response.json()
      })
      .then((data: Tenant[]) => {
        setTenant(data[0] ?? null)
      })
      .catch((err: Error) => {
        setError(err.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const menuItems: { label: string; icon: IconName }[] = [
    { label: 'Dashboard', icon: 'dashboard' },
    { label: 'Customers', icon: 'customers' },
    { label: 'Vehicles', icon: 'vehicles' },
    { label: 'Services', icon: 'services' },
    { label: 'Bookings', icon: 'bookings' },
    { label: 'Payments', icon: 'payments' },
    { label: 'Reports', icon: 'reports' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">C</div>
          <div>
            <strong>Carwash</strong>
            <span>SaaS</span>
          </div>
        </div>

        <nav>
          {menuItems.map((item, index) => (
            <a
              key={item.label}
              className={`nav-item ${index === 0 ? 'active' : ''}`}
              href="#"
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#">
            <Icon name="settings" />
            <span>Settings</span>
          </a>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1>{tenant?.name ?? 'CarwashSaaS'}</h1>
          </div>

          <div className="user-menu">
            <div className="avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>{tenant?.contactEmail ?? 'admin@example.com'}</small>
            </div>
          </div>
        </header>

        {loading && (
          <div className="status-card">
            <p>Loading your carwash...</p>
          </div>
        )}

        {error && (
          <div className="status-card error">
            <strong>API Error</strong>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">Overview</p>
                <h2>Good afternoon ??</h2>
                <p>Here's what's happening with your carwash today.</p>
              </div>

              <button className="primary-button">+ New Booking</button>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Customers</span>
                <strong>0</strong>
                <small>No customers yet</small>
              </div>

              <div className="stat-card">
                <span className="stat-label">Vehicles</span>
                <strong>0</strong>
                <small>No vehicles yet</small>
              </div>

              <div className="stat-card">
                <span className="stat-label">Today's Bookings</span>
                <strong>0</strong>
                <small>No bookings today</small>
              </div>

              <div className="stat-card">
                <span className="stat-label">Today's Revenue</span>
                <strong>R0.00</strong>
                <small>No payments recorded</small>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-header">
                  <div>
                    <p className="eyebrow">Business</p>
                    <h3>Tenant information</h3>
                  </div>
                </div>

                {tenant ? (
                  <div className="tenant-info">
                    <div>
                      <span>Business name</span>
                      <strong>{tenant.name}</strong>
                    </div>

                    <div>
                      <span>Email</span>
                      <strong>{tenant.contactEmail ?? 'Not provided'}</strong>
                    </div>

                    <div>
                      <span>Tenant ID</span>
                      <code>{tenant.id}</code>
                    </div>
                  </div>
                ) : (
                  <p>No tenant information found.</p>
                )}
              </div>

              <div className="panel">
                <div className="panel-header">
                  <div>
                    <p className="eyebrow">Getting started</p>
                    <h3>Next steps</h3>
                  </div>
                </div>

                <div className="check-list">
                  <div>
                    <span className="check">?</span>
                    <div>
                      <strong>Connect your business</strong>
                      <p>Tenant successfully connected to the API.</p>
                    </div>
                  </div>

                  <div>
                    <span className="check pending">2</span>
                    <div>
                      <strong>Add your services</strong>
                      <p>Define the carwash services you offer.</p>
                    </div>
                  </div>

                  <div>
                    <span className="check pending">3</span>
                    <div>
                      <strong>Add customers</strong>
                      <p>Start building your customer database.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App