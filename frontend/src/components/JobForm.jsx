import { useState } from "react";
import API from "../services/api";

const JobForm = ({
  setMatches,
  setAiResult,
}) => {
  const [jobData, setJobData] = useState({
    requiredSkills: "",
    minExperience: "",
  });

  const handleChange = (e) => {
    setJobData({
      ...jobData,

      [e.target.name]: e.target.value,
    });
  };

  const handleMatch = async () => {
    try {
      const payload = {
        requiredSkills: jobData.requiredSkills
          .split(",")
          .map((skill) => skill.trim()),

        minExperience: Number(jobData.minExperience),
      };

      const matchRes = await API.post(
        "/match",
        payload
      );

      setMatches(matchRes.data);

      const aiRes = await API.post(
        "/ai/shortlist",
        payload
      );

      setAiResult(
        aiRes.data.choices[0].message.content
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h2>Job Requirements</h2>

      <input
        type="text"
        placeholder="Required Skills"
        name="requiredSkills"
        value={jobData.requiredSkills}
        onChange={handleChange}
      />

      <input
        type="number"
        placeholder="Minimum Experience"
        name="minExperience"
        value={jobData.minExperience}
        onChange={handleChange}
      />

      <button onClick={handleMatch}>
        Shortlist Candidates
      </button>
    </div>
  );
};

export default JobForm;