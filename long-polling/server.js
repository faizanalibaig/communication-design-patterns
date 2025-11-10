const express = require('express');
const app = express();
const port = 5000;
const jobs = {};

app.get('/start-job', (req, res) => {
  const job_id = `job-${Date.now()}`;
  jobs[job_id] = { status: 'in-progress', progress: 0 };

  update_job(job_id, 0);
  res.end(job_id);
});

function update_job(id, progress) {
  if (progress >= 100) {
    jobs[id].status = 'completed';
    jobs[id].progress = progress;
    return;
  }

  setTimeout(() => update_job(id, progress + 10), 1000);
}

app.get('/check-job/:id', async (req, res) => {
  const id = req.params.id;

  if (!jobs[id]) {
    return res.status(404).json({ error: 'Job not found' });
  }

  while ((await wait(id)) === false) {
    console.log(`Job ${id} is still in progress...`);
  }

  res.end(JSON.stringify(jobs[id]));
});

async function wait(id) {
  return new Promise((resolve) => {
    if (jobs[id].progress < 100) {
      setTimeout(() => resolve(false), 1000);
    } else {
      resolve(true);
    }
  });
}

app.listen(port, () => {
  console.log(`Long Polling Server running at http://localhost:${port}`);
});
