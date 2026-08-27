const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const express = require('express');
const cors = require('cors');
const { getSession } = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint للـ Job Recommendations باستخدام Parameterized Query (شرط مهم في الـ assignment)
app.get('/api/recommendations/:candidateId', async (req, res) => {
  const { candidateId } = req.params;
  const session = getSession();

  try {
    const result = await session.run(
      `
      MATCH (c:Candidate {id: $candidateId})-[h:HAS_SKILL]->(s:Skill)<-[r:REQUIRES]-(j:Job)
      WITH c, j, count(s) AS matchedSkillsCount, collect(s.name) AS matchedSkillsList
      MATCH (j)-[:REQUIRES]->(totalSkills:Skill)
      WITH c, j, matchedSkillsCount, matchedSkillsList, count(totalSkills) AS totalRequiredSkills
      RETURN 
        j.id AS id,
        j.title AS title,
        j.level AS level,
        j.location AS location,
        j.remote AS remote,
        toInteger(matchedSkillsCount) AS matchedSkillsCount,
        toInteger(totalRequiredSkills) AS totalRequiredSkills,
        round((toInteger(matchedSkillsCount) * 100.0 / totalRequiredSkills)) AS matchPercentage,
        matchedSkillsList
      ORDER BY matchPercentage DESC
      `,
      { candidateId } // No string concatenation!
    );

  const jobs = result.records.map(record => ({
  id: record.get('id'),
  title: record.get('title'),
  level: record.get('level'),
  location: record.get('location'),
  remote: record.get('remote'),
  matchedSkillsCount: record.get('matchedSkillsCount').toNumber ? record.get('matchedSkillsCount').toNumber() : record.get('matchedSkillsCount'),
  totalRequiredSkills: record.get('totalRequiredSkills').toNumber ? record.get('totalRequiredSkills').toNumber() : record.get('totalRequiredSkills'),
  matchPercentage: record.get('matchPercentage'),
  matchedSkillsList: record.get('matchedSkillsList')
}));

    res.json({ success: true, data: jobs });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});