import Project from "../models/project.model.js";
import redis from "../../../shared/redis/redis.js";

const clearUserProjectCache = async (userId) => {
    await redis.del(`projects-${userId}`, `starred-projects-${userId}`);
};

// 1. Create Project
export const createProject = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const { name, description } = req.body;
        if (!name || !name.trim()) {
            return res.status(400).json({ message: "Project name is required!" });
        }

        const project = await Project.create({
            owner: userId,
            name: name.trim(),
            description
        });

        await clearUserProjectCache(userId);

        return res.status(201).json(project);
    } catch (error) {
        return res.status(500).json({ message: `Error in createProject: ${error.message}` });
    }
};

// 2. Get All Projects
export const getProjects = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const key = `projects-${userId}`;
        const cachedData = await redis.get(key);
        if (cachedData) {
            return res.status(200).json(JSON.parse(cachedData));
        }

        const projects = await Project.find({ owner: userId }).sort({ updatedAt: -1 });

        await redis.set(key, JSON.stringify(projects), "EX", 3600);

        return res.status(200).json(projects);
    } catch (error) {
        return res.status(500).json({ message: `Error in getProjects: ${error.message}` });
    }
};

// 3. Get Project By ID
export const getProjectById = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const { id } = req.params;
        // findOneAndUpdate se ek hi DB query mein fetch aur lastOpenAt update ho jayega
        const project = await Project.findOneAndUpdate(
            { _id: id, owner: userId },
            { lastOpenAt: new Date() },
            { returnDocument: "after" }
        );

        if (!project) {
            return res.status(404).json({ message: "Project Not Found" });
        }

        return res.status(200).json(project);
    } catch (error) {
        return res.status(500).json({ message: `Error in getProjectById: ${error.message}` });
    }
};

// 4. Get Starred Projects
export const getStarredProjects = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const key = `starred-projects-${userId}`;
        const cachedData = await redis.get(key);
        if (cachedData) {
            return res.status(200).json(JSON.parse(cachedData));
        }

        const projects = await Project.find({
            owner: userId,
            starred: true
        }).sort({ updatedAt: -1 });

        await redis.set(key, JSON.stringify(projects), "EX", 3600);

        return res.status(200).json(projects);
    } catch (error) {
        return res.status(500).json({ message: `Error in getStarredProjects: ${error.message}` });
    }
};

// 5. Toggle Starred
export const toggleStar = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const { id } = req.params;
        const project = await Project.findOne({ _id: id, owner: userId });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        project.starred = !project.starred;
        await project.save();

        await clearUserProjectCache(userId);

        return res.status(200).json({
            message: "Star toggled successfully",
            project
        });
    } catch (error) {
        return res.status(500).json({ message: `Error in toggleStar: ${error.message}` });
    }
};

// 6. Delete Project
export const deleteProject = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if (!userId) {
            return res.status(401).json({ message: "Not Authorized!" });
        }

        const { id } = req.params;
        const project = await Project.findOneAndDelete({ _id: id, owner: userId });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        await clearUserProjectCache(userId);

        return res.status(200).json({ message: "Project deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Error in deleteProject: ${error.message}` });
    }
};
