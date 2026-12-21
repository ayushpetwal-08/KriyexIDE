import Project from "../models/project.model.js";
import redis from "../../../shared/redis/redis.js";

//create project:-
export const createProject = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if(!userId){
            return res.status(401).json({message: "Not Authorise!"});
        }
        const { name, description } = req.body;
        const project = await Project.create({
            owner: userId,
            name,
            description
        });

        const key = `projects-${userId}`;

        await redis.del(key);

        return res.status(201).json(project)
    } catch (error) {
        return res.status(500).json(`Error occur in create project ${error}`);
    }
}

// getAll project:-

export const getProjects = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if(!userId){
            return res.status(401).json({message: "Not Authorized!"});
        }

        const key = `projects-${userId}`;

        let result = await redis.get(key);
        if(result){
            return res.status(200).json(JSON.parse(result));
        }

        const projects = await Project.find({
           owner:userId
        }).sort({updateAt: -1});

        if(!projects){
            return res.status(200).json({message: "Projects Empty!"});
        }
        await redis.set(key, JSON.stringify(projects));
        return res.status(200).json(projects)
    } catch (error) {
        return res.status(500).json(`Error occur in get all Projects ${error}`);
    }
}

// get project using id:-

export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await Project.findById(id);
        if(!project){
            return res.status(404).json({message: "Project Not Found"});
        }
        project.lastOpenAt = new Date();
        await project.save();
        return res.status(200).json(project);

    } catch (error) {
        return res.status(500).json(`Error occur in create project ${error}`);
    }
}

// get Stared projects:-
export const getStarredProjects = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if(!userId){
            return res.status(401).json({message: "Not Authorise!"});
        }

        if(result){
            return res.status(200).json(JSON.parse(result));
        }

        const projects = await Project.find({
           owner:userId,
           starred: true
        }).sort({updateAt: -1});

        if(!projects){
            return res.status(200).json({message: "Projects not found"});
        }

        return res.status(200).json(projects);
    } catch (error) {
        return res.status(500).json(`Error occur in get starred Projects ${error}`);
    }
}

// toggle starred :-

export const toggleStar = async (req, res) => {
    try {
        const {id} = req.params;

        const project = await Project.findById(id);

        if(!project){
            return res.status(200).json({message: "Project not found"});
        }

        project.starred = !project.starred;
        await project.save();

    } catch (error) {
        return res.status(500).json(`Error occur in toggle starred Project ${error}`);
    }
}

// delete project:-
export const deleteProject = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];
        if(!userId){
            return res.status(401).json({message: "Not Authorise!"});
        }

        const {id} = req.params;
        const project = await Project.findByIdAndDelete(id);

        if(!project){
            return res.status(200).json({message: "Project not found"});
        }
        const key = `projects-${userId}`;

        await redis.del(key);
        return res.status(200).json({message: "Project delete successfully"});

    } catch (error) {
        return res.status(500).json(`Error occur in deleting  project ${error}`);
    }
}