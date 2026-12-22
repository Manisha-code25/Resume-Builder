import React from "react";
// The same template component powers gallery cards, preview, and PDF capture.
export function Resume({ data: d, template = 0 }) {
  return (
    <div className={"resume t" + template}>
      {d.photo && <img className="resumePhoto" src={d.photo} alt="Profile" />}
      <h2>
        {d.firstName || "Your"} {d.lastName || "Name"}
      </h2>
      <p className="contact">
        {[d.email, d.phone, d.address].filter(Boolean).join(" · ")}
      </p>
      {d.objective && (
        <>
          <h4>PROFILE</h4>
          <p>{d.objective}</p>
        </>
      )}
      {d.jobTitle && (
        <>
          <h4>EXPERIENCE</h4>
          <strong>{d.jobTitle}</strong>
          <p>
            {d.organization} {d.workDates && " / " + d.workDates}
          </p>
          <p>{d.workDescription}</p>
        </>
      )}
      {d.degree && (
        <>
          <h4>EDUCATION</h4>
          <strong>{d.degree}</strong>
          <p>
            {d.school} {d.educationDates && " / " + d.educationDates}
          </p>
        </>
      )}
      {d.skills && (
        <>
          <h4>SKILLS</h4>
          <p>{d.skills}</p>
        </>
      )}
    </div>
  );
}
