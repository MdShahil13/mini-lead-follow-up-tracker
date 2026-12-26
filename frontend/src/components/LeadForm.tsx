
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Lead, LeadStatus } from "../types/lead";
import { X } from "lucide-react";

interface LeadFormProps {
  lead: Lead | null;
  onSave: (lead: Lead) => void;
  onCancel: () => void;
}

const emptyLead: Lead = {
  id: "",
  name: "",
  email: "",
  phone: "",
  status: "New",
  followUpDate: "",
  notes: "",
  createdAt: "",
};

function LeadForm({ lead, onSave, onCancel }: LeadFormProps) {
  const [formData, setFormData] = useState<Lead>(lead ?? emptyLead);

  useEffect(() => {
    setFormData(lead ?? emptyLead);
  }, [lead]);

  const updateField = (field: keyof Lead, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSave({
      ...formData,
      id: lead?.id ?? crypto.randomUUID(),
      createdAt: lead?.createdAt ?? new Date().toISOString(),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onCancel}>
      <div className="modal" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{lead ? "Edit Lead" : "Add New Lead"}</h2>
            <p>Enter customer information below.</p>
          </div>
          <button className="icon-button" type="button" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Customer Name *
              <input
                required
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Email Address *
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="customer@example.com"
              />
            </label>

            <label>
              Phone Number *
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="Enter phone number"
              />
            </label>

            <label>
              Lead Status
              <select
                value={formData.status}
                onChange={(e) =>
                  updateField("status", e.target.value as LeadStatus)
                }
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
              </select>
            </label>

            <label className="full-width">
              Follow-up Date *
              <input
                required
                type="date"
                value={formData.followUpDate}
                onChange={(e) => updateField("followUpDate", e.target.value)}
              />
            </label>

            <label className="full-width">
              Notes
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Add customer requirements or notes..."
              />
            </label>
          </div>

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button className="primary-button" type="submit">
              {lead ? "Save Changes" : "Create Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeadForm;
