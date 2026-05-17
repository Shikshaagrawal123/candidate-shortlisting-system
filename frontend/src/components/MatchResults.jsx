const MatchResults = ({ matches }) => {
  return (
    <div className="card">
      <h2>Shortlisted Candidates</h2>

      {matches.map((candidate) => (
        <div
          className="candidate-card"
          key={candidate._id}
        >
          <h3>{candidate.name}</h3>

          <div>
            {candidate.matchedSkills.map(
              (skill, index) => (
                <span
                  className="skill"
                  key={index}
                >
                  {skill}
                </span>
              )
            )}
          </div>

          <div className="score">
            Match Score:
            {" "}
            {candidate.matchScore.toFixed(1)}
            %
          </div>
        </div>
      ))}
    </div>
  );
};

export default MatchResults;