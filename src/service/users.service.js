import { readData, writeData } from "../repository/readData.js";

export const getAllUsers = async () => {
  try {
    const data = await readData();
    return data.users;
  }
  catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
}

export const getUserById = async (userId) => {
  try {
    const data = await readData();

    const user = data.users.find(user => user.id === parseInt(userId));
    return user || null;
  }
  catch (error) {
    console.error(`Error fetching user with ID ${userId}:`, error);
    throw error;
  }
}

export const createUser = async (userData) => {
  try {
    const data = await readData();
    const newId = data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1;
    
    const newUser = {
      id: newId,
      name: userData.name,
      email: userData.email,
      age: parseInt(userData.age) || null
    };
    
    data.users.push(newUser);
    await writeData(data);
    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

export const updateUser = async (userId, updateData) => {
  try {
    const data = await readData();
    const userIndex = data.users.findIndex(u => u.id === parseInt(userId));
    
    if (userIndex === -1) {
      return null;
    }
    
    data.users[userIndex] = {
      ...data.users[userIndex],
      ...updateData,
      id: data.users[userIndex].id
    };
    
    await writeData(data);
    return data.users[userIndex];
  } catch (error) {
    console.error(`Error updating user with ID ${userId}:`, error);
    throw error;
  }
}

export const deleteUser = async (userId) => {
  try {
    const data = await readData();
    const userIndex = data.users.findIndex(u => u.id === parseInt(userId));
    
    if (userIndex === -1) {
      return false;
    }
    
    data.users.splice(userIndex, 1);
    await writeData(data);
    return true;
  } catch (error) {
    console.error(`Error deleting user with ID ${userId}:`, error);
    throw error;
  }
}