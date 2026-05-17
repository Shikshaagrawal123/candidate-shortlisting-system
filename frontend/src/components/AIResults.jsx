const AIResults = ({ aiResult }) => {
  return (
    <div className="card">
      <h2>AI Recommendation</h2>

      <div className="ai-box">
        {aiResult}
      </div>
    </div>
  );
};

export default AIResults;