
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

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });

  useEffect(() => {
    setFormData(lead ?? emptyLead);
    setErrors({ email: "", phone: "" });
  }, [lead]);

  const updateField = (field: keyof Lead, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (field === "email" || field === "phone") {
      setErrors((previous) => ({
        ...previous,
        [field]: "",
      }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const email = formData.email.trim();
    const phone = formData.phone.trim();

    // Email must contain lowercase letters only
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    // Indian mobile number: exactly 10 digits, starting from 6-9
    const phoneRegex = /^[6-9]\d{9}$/;

    const newErrors = {
      email:
        email !== email.toLowerCase()
          ? "Capital letters are not allowed. Please use lowercase."
          : !emailRegex.test(email)
            ? "Please enter a valid email address."
            : "",
      phone: !phoneRegex.test(phone)
        ? "Enter a valid 10-digit Indian mobile number."
        : "",
    };

    setErrors(newErrors);

    if (newErrors.email || newErrors.phone) {
      return;
    }

    onSave({
      ...formData,
      email,
      phone,
      id: lead?.id ?? crypto.randomUUID(),
      createdAt: lead?.createdAt ?? new Date().toISOString(),
    });
  };

  return (
    <div className="modal-overlay" onMouseDown={onCancel}>
      <div
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>{lead ? "Edit Lead" : "Add New Lead"}</h2>
            <p>Enter customer information below.</p>
          </div>

          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
          >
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
                maxLength={254}
              />

              {errors.email && (
                <span className="error-message">
                  {errors.email}
                </span>
              )}
            </label>

            <label>
              Phone Number *
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit Indian mobile number."
              />

              {errors.phone && (
                <span className="error-message">
                  {errors.phone}
                </span>
              )}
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
                onChange={(e) =>
                  updateField("followUpDate", e.target.value)
                }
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
            <button
              className="secondary-button"
              type="button"
              onClick={onCancel}
            >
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
