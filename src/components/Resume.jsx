import "./Resume.css";

function Resume({ userInfo }) {
  const LABELS = [
    { key: "name", label: "Name" },
    { key: "email", label: "email" },
    { key: "dob", label: "Date of Birth" },
  ];
  return (
    <div className="resume">
      <div className="resume-header">
        {" "}
        {LABELS.map((label) => {
          return (
            <p>
              {label.label}: {userInfo[label.key]}
            </p>
          );
        })}
      </div>
      <div className="education">
        <div className="education-header">
          <p>School</p>
          <p>Start Date - End Date</p>
        </div>
        {userInfo.education.map((educ) => {
          return (
            <>
              <div className="school">
                <p>{educ.school}</p>
                <div className="dates">
                  <p>
                    {educ.startDate} - {educ.endDate}
                  </p>
                </div>
                {educ.educationHighlights.map((highlight) => (
                  <p className="highlight">{highlight}</p>
                ))}
              </div>
            </>
          );
        })}
      </div>
    </div>
  );
}

export default Resume;
