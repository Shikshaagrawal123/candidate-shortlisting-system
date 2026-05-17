import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import CandidateForm from "./components/CandidateForm";
import CandidateList from "./components/CandidateList";
import JobForm from "./components/JobForm";
import MatchResults from "./components/MatchResults";
import AIResults from "./components/AIResults";

import API from "./services/api";

const App = () => {
  const [candidates, setCandidates] = useState([]);

  const [matches, setMatches] = useState([]);

  const [aiResult, setAiResult] = useState("");

  const fetchCandidates = async () => {
    try {
      const res = await API.get("/candidates");

      setCandidates(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <div className="app">
      <Navbar />

      <div className="container">
        <div className="grid">
          <CandidateForm
            fetchCandidates={fetchCandidates}
          />

          <JobForm
            setMatches={setMatches}
            setAiResult={setAiResult}
          />
        </div>

        <div className="grid">
          <CandidateList candidates={candidates} />

          <MatchResults matches={matches} />
        </div>

        {aiResult && (
          <AIResults aiResult={aiResult} />
        )}
      </div>
    </div>
  );
};

export default App;