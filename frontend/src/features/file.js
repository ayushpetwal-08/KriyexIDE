import { api } from "../utils/axios.js";

// create root floder api
export const createRootFolder = async ({projectId, projectName}) => {
    try {
        const { data } = await api.post("/api/file/create-root-folder", {projectId, projectName});
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}

// create Folder
export const createFolder = async ({projectId, name, parentId}) => {
    try {
        const { data } = await api.post("/api/file/create-folder", {projectId, name, parentId});
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}

// create file
export const createFile = async ({projectId, name, parentId, content="", language="textfile"}) => {
    try {
        const { data } = await api.post("/api/file/create-file", {projectId, name, parentId, content, language});
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}

// update file
export const updateFile = async ({name, content="", id}) => {
    try {
        const { data } = await api.post(`/api/file/update/${id}`, { name, content});
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}

// get file tree
export const getTree = async (projectId) => {
    try {
        const { data } = await api.get(`/api/file/tree/${projectId}`);
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}


// get id project

export const setFile = async (id) => {
    try {
        const { data } = await api.get(`/api/file/${id}`);
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}


//delete file

export const deleteFile = async (id) => {
    try {
        const { data } = await api.delete(`/api/file/${id}`);
        return data;
    } catch (error) {
        console.log("ERORRRR",error);
        return null;
    }
}