import Application from "../models/Application.js";

export const applyJob = async (req, res) => {
  const application = await Application.create({
    user: req.userId,
    job: req.body.jobId,
    resume: req.file.path,
  });

  res.json({ message: "Applied successfully", application });
};

export const myApplications = async (req, res) => {
  const applications = await Application.find({ user: req.userId }).populate("job");
  res.json(applications);
};
