import React from "react";

const JobTable = ({ data }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Posting Title</th>
            <th>Company</th>
            <th>Role</th>
            <th>Industry</th>
            <th>Status</th>
            <th>Location</th>
            <th>Date</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">
                No Applications Yet
              </td>
            </tr>
          ) : (
            data.map((app, index) => (
              <tr key={index}>
                <td>{app.title}</td>
                <td>{app.company}</td>
                <td>{app.role}</td>
                <td>{app.industry}</td>
                <td>{app.status}</td>
                <td>{app.location}</td>
                <td>{app.date}</td>
                <td>
                  <a href={app.link} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default JobTable;