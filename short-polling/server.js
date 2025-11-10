const express = require('express');

const app = express();
const PORT = 8000;
const jobs = {};

/*
 * Starting a job - returns a job @id (handle) to the client
 */
app.get('/start-job', (req, res) => {
  const job_id = `job-${Date.now()}`;
  jobs[job_id] = { status: 'in-progress' };

  update_job(job_id, 0);
  res.end(job_id);
});

/*
 * Checking job status - client provides job @id, server returns job status
 */
app.get('/check-job/:id', (req, res) => {
  res.end(`Job: ${JSON.stringify(jobs[req.params.id])}`);
});

/*
 * Simulate job progress updates
 */
function update_job(id, progress) {
  if (progress >= 100) {
    jobs[id].status = 'completed';
    return;
  }

  setTimeout(() => update_job(id, progress + 10), 2000);
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
