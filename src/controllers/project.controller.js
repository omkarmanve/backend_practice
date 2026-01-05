// src/controllers/project.controller.js
// Project CRUD. Only owner can update/delete their project.

const Project = require("../models/Project");

async function createProject(req, res, next) {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Project name is required" });
    }

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
    });

    res.status(201).json({ success: true, project });
  } catch (err) {
    next(err);
  }
}

async function getMyProjects(req, res, next) {
  try {
    const projects = await Project.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, projects });
  } catch (err) {
    next(err);
  }
}

async function updateProject(req, res, next) {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    // Only owner can update
    if (String(project.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not allowed" });
    }

    project.name = req.body.name ?? project.name;
    project.description = req.body.description ?? project.description;

    await project.save();

    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
}

async function deleteProject(req, res, next) {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    // Only owner can delete
    if (String(project.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not allowed" });
    }

    await project.deleteOne();

    res.json({ success: true, message: "Project deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = { createProject, getMyProjects, updateProject, deleteProject };
