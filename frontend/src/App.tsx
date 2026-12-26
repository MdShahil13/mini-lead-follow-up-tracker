
import { useMemo, useState } from "react";
import {
  Users, UserPlus, Clock, Trophy, Search, Plus,
  Pencil, Trash2, CalendarDays, XCircle, CheckCircle2,
  LayoutDashboard, RefreshCw
} from "lucide-react";

import type { Lead, LeadStatus } from "./types/lead";
import { getLeads, saveLeads } from "./utils/storage";
import LeadForm from "./components/LeadForm";
import "./App.css";

type FilterStatus = "All" | LeadStatus;

function App() {
  const [leads, setLeads] = useState<Lead[]>(getLeads);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("All");
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [showForm, setShowForm] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const isOverdue = (lead: Lead) =>
    lead.followUpDate < today &&
    lead.status !== "Won" &&
    lead.status !== "Lost";

  const updateLeads = (updated: Lead[]) => {
    setLeads(updated);
    saveLeads(updated);
  };

  const handleSave = (lead: Lead) => {
    const exists = leads.some((item) => item.id === lead.id);

    if (exists) {
      updateLeads(leads.map((item) => item.id === lead.id ? lead : item));
    } else {
      updateLeads([lead, ...leads]);
    }

    setShowForm(false);
    setEditingLead(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      updateLeads(leads.filter((lead) => lead.id !== id));
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase()) ||
        lead.phone.includes(search);

      const matchesStatus =
        filter === "All" || lead.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, filter]);

  const stats = [
    {
      label: "Total Leads",
      value: leads.length,
      icon: Users,
      color: "blue",
    },
    {
      label: "New Leads",
      value: leads.filter((lead) => lead.status === "New").length,
      icon: UserPlus,
      color: "purple",
    },
    {
      label: "Overdue Follow-ups",
      value: leads.filter(isOverdue).length,
      icon: Clock,
      color: "red",
    },
    {
      label: "Won Leads",
      value: leads.filter((lead) => lead.status === "Won").length,
      icon: Trophy,
      color: "green",
    },
  ];

  const formatDate = (date: string) =>
    date
      ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Not scheduled";

  const statusClass = (status: LeadStatus) =>
    status.toLowerCase();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">TV</div>
          <div>
            <h2>TrueValue</h2>
            <span>Lead Management</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <div className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="sidebar-footer">
          <div className="profile-avatar">TV</div>
          <div>
            <strong>Admin</strong>
            <span>Lead Manager</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
            <h1>Lead Management</h1>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setEditingLead(null);
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add New Lead
          </button>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Welcome back, Admin 👋</h2>
            <p>Here's what's happening with your leads today.</p>
          </div>
          <div className="date-display">
            <CalendarDays size={17} />
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div className="stat-card" key={stat.label}>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <p>{stat.label}</p>
                  <h2>{stat.value}</h2>
                </div>
              </div>
            );
          })}
        </section>

        <section className="leads-section">
          <div className="section-heading">
            <div>
              <h2>All Leads</h2>
              <p>Manage and track your customer follow-ups.</p>
            </div>
            <span className="lead-count">{filteredLeads.length} leads</span>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className="clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <XCircle size={17} />
                </button>
              )}
            </div>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterStatus)}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Interested">Interested</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>STATUS</th>
                  <th>FOLLOW-UP DATE</th>
                  <th>NOTES</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <div className="customer-cell">
                        <div className="customer-avatar">
                          {lead.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{lead.name}</strong>
                          <span>{lead.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{lead.phone}</td>

                    <td>
                      <span className={`status-badge ${statusClass(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>

                    <td>
                      <div className="follow-date">
                        {isOverdue(lead) ? (
                          <span className="overdue-label">
                            <Clock size={14} /> Overdue
                          </span>
                        ) : lead.status === "Won" || lead.status === "Lost" ? (
                          <span className="completed-label">
                            <CheckCircle2 size={14} /> Closed
                          </span>
                        ) : null}
                        <span>{formatDate(lead.followUpDate)}</span>
                      </div>
                    </td>

                    <td className="notes-cell">
                      {lead.notes || "—"}
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="icon-button edit"
                          title="Edit lead"
                          onClick={() => {
                            setEditingLead(lead);
                            setShowForm(true);
                          }}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="icon-button delete"
                          title="Delete lead"
                          onClick={() => handleDelete(lead.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLeads.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">
                  <Users size={30} />
                </div>
                <h3>No leads found</h3>
                <p>
                  {leads.length === 0
                    ? "Start by adding your first customer lead."
                    : "Try changing your search or status filter."}
                </p>
                {leads.length === 0 && (
                  <button
                    className="primary-button"
                    onClick={() => setShowForm(true)}
                  >
                    <Plus size={17} /> Add Your First Lead
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="table-footer">
            <span>Showing {filteredLeads.length} of {leads.length} leads</span>
            <button
              className="refresh-button"
              onClick={() => setLeads(getLeads())}
            >
              <RefreshCw size={14} /> Refresh data
            </button>
          </div>
        </section>

        <footer className="app-footer">
          TrueValue Lead Follow-Up Tracker · Built with React & TypeScript
        </footer>
      </main>

      {showForm && (
        <LeadForm
          lead={editingLead}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingLead(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
