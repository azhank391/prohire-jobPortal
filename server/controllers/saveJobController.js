const express = require('express');
const {SavedJob,Job} = require('../models')
const savedJobs = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;

    const [savedJob, created] = await SavedJob.findOrCreate({
      where: { userId, jobId }
    });

    if (created) {
      res.json({ message: 'Job saved successfully', saved: true });
    } else {
      res.json({ message: 'Job already saved', saved: true });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = {
  savedJobs
};