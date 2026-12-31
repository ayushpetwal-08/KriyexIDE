import axios from "axios"

export const createFolder = async ({projectId, parentId, name, userId}) => {
    try {
        const data = await axios.post(`${process.env.FILE_SERVICE_URL}/create-folder`, {projectId, parentId, name}, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}

export const createFile = async ({projectId, name, parentId, content="", language="textfile", userId}) => {
    try {
        const data = await axios.post(`${process.env.FILE_SERVICE_URL}/create-file`, {projectId, name, parentId, content, language}, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}

export const updateFile = async ({name, content="", userId, id}) => {
    try {
        const data = await axios.post(`${process.env.FILE_SERVICE_URL}/update/${id}`, {name, content}, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}

export const deleteFile = async ({userId, id}) => {
    try {
        const data = await axios.delete(`${process.env.FILE_SERVICE_URL}/${id}`, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}

export const getTree = async ({userId, projectId}) => {
    try {
        const data = await axios.get(`${process.env.FILE_SERVICE_URL}/tree/${id}`, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}


export const getFile = async ({userId, id}) => {
    try {
        const data = await axios.get(`${process.env.FILE_SERVICE_URL}/${id}`, {headers: {
            "x-user-id": String(userId)
        }});

        return data;
    } catch (error) {
        throw new Error(error);
    }
}
