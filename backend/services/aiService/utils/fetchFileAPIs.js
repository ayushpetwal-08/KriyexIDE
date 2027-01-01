import axios from "axios"

export const createFolder = async ({projectId, parentId, name, userId}) => {
    try {
        const response = await axios.post(`${process.env.FILE_SERVICE_URL}/create-folder`, {projectId, parentId, name}, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}

export const createFile = async ({projectId, name, parentId, content="", language="textfile", userId}) => {
    try {
        const response = await axios.post(`${process.env.FILE_SERVICE_URL}/create-file`, {projectId, name, parentId, content, language}, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}

export const updateFile = async ({name, content="", userId, id}) => {
    try {
        const response = await axios.post(`${process.env.FILE_SERVICE_URL}/update/${id}`, {name, content}, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}

export const deleteFile = async ({userId, id}) => {
    try {
        const response = await axios.delete(`${process.env.FILE_SERVICE_URL}/${id}`, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}

export const getTree = async ({userId, projectId}) => {
    try {
        const response = await axios.get(`${process.env.FILE_SERVICE_URL}/tree/${projectId}`, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}


export const getFile = async ({userId, id}) => {
    try {
        const response = await axios.get(`${process.env.FILE_SERVICE_URL}/${id}`, {headers: {
            "x-user-id": String(userId)
        }});

        return response.data;
    } catch (error) {
        throw new Error(error);
    }
}
