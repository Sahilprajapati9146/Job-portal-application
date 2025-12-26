import Job from "../models/Job.js";

export const createSampleJobs = async (req, res) => {
  await Job.insertMany([
    { title: "Backend Developer", company: "Google", description: "Node.js role" },
    { title: "Frontend Developer", company: "Meta", description: "React role" },
  ]);
  res.json({ message: "Sample jobs added" });
};

export const getJobs = async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
};
