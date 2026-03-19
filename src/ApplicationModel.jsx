import React, { useState } from "react";

const AddApplicationModal = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    role: "Full-time",
    industry: "",
    location: "",
    status: "Applied",
    date: "",
    link: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData); // send data to parent
    setFormData({
      title: "",
      company: "",
      role: "Full-time",
      industry: "",
      location: "",
      status: "Applied",
      date: "",
      link: ""
    });
  };

  return (
    <div
      className="modal fade"
      id="applicationModal"
      tabIndex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Log New Application</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">

              <input id="title" placeholder="Title" className="form-control mb-2" value={formData.title} onChange={handleChange} required />
              <input id="company" placeholder="Company" className="form-control mb-2" value={formData.company} onChange={handleChange} required />
              <input id="role" placeholder="Role" className="form-control mb-2" value={formData.role} onChange={handleChange} />
              <input id="industry" placeholder="Industry" className="form-control mb-2" value={formData.industry} onChange={handleChange} />
              <input id="location" placeholder="Location" className="form-control mb-2" value={formData.location} onChange={handleChange} />

              <select id="status" className="form-select mb-2" value={formData.status} onChange={handleChange}>
                <option>Applied</option>
                <option>Interview Scheduled</option>
                <option>Offer Received</option>
                <option>Rejected</option>
              </select>

              <input type="date" id="date" className="form-control mb-2" value={formData.date} onChange={handleChange} required />
              <input id="link" placeholder="Job Link" className="form-control mb-2" value={formData.link} onChange={handleChange} />

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="submit" className="btn btn-primary">Save</button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default AddApplicationModal;