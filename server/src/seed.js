const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { getSession, driver } = require('./config/db');

async function seed() {
  const session = getSession();
  try {
    console.log('Seeding database...');
    
    // Parameterized Query لحماية البيانات
    await session.run(`
      MERGE (c:Candidate {id: $candidateId})
      SET c.name = $candidateName, c.location = $location

      MERGE (s1:Skill {id: "S001"}) SET s1.name = "React"
      MERGE (s2:Skill {id: "S002"}) SET s2.name = "JavaScript"
      MERGE (s3:Skill {id: "S003"}) SET s3.name = "Node.js"
      MERGE (s4:Skill {id: "S004"}) SET s4.name = "TypeScript"

      MERGE (c)-[:HAS_SKILL]->(s1)
      MERGE (c)-[:HAS_SKILL]->(s2)
      MERGE (c)-[:HAS_SKILL]->(s3)
      MERGE (c)-[:HAS_SKILL]->(s4)
    `, {
      candidateId: "C001",
      candidateName: "Omnia",
      location: "Egypt"
    });

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();