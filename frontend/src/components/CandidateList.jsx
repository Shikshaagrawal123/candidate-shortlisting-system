const CandidateList = ({ candidates }) => {
  return (
    <div className="card">
      <h2>All Candidates</h2>

      {candidates.map((candidate) => (
        <div
          className="candidate-card"
          key={candidate._id}
        >
          <h3>{candidate.name}</h3>

          <p>{candidate.email}</p>

          <p>
            Experience:
            {" "}
            {candidate.experience}
            {" "}
            years
          </p>

          <div>
            {candidate.skills.map((skill, index) => (
              <span
                className="skill"
                key={index}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CandidateList;