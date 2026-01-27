const mysql = require("mysql2/promise")

async function connectToDatabase(){

        const database_connection = await mysql.createConnection({
        "host": "localhost",
        "password": "Stuart@2025",
        "user": "root",
        "database": "Inventory_Management_System"
    });

    return database_connection;
}

async function getUserWithCredentials(username, password){

    const access = await connectToDatabase();

    console.log(username)
    console.log(password)

    try{
        const [rows, fields] = await access.execute("SELECT * FROM Users WHERE user_name = ? AND password = ?", [username, password]);
        console.log(rows)
        return rows
    }
    catch(err){
        console.log(err)
    }
    finally{
        access.end();
    }

}

async function createUser(username, password, role, email){

    const access = await connectToDatabase();

    try{
        const [results] = await access.execute("INSERT INTO Users VALUES(0, ?, ?, ?, ?)", [username, password, email, role]);

        console.log(results.insertId)

        return results.insertId;
    }
    catch(err){
        console.log(err)
        return -(err.errno);
    }
    finally{
        access.end();
    }

}

async function createProject(project_name, project_head, start_date, completion_date) {
    const access = await connectToDatabase();

    try{
        const [results] = await access.execute("INSERT INTO Projects VALUES(0, ?, ?, ?, ?, 'N/A')", [project_name, project_head, start_date, "pending"]);
        console.log(results.insertId)
        return results.insertId;
    }
    catch(err){
        console.log(err)
        return -(err.errno);
    }
    finally{
        access.end();
    }
}

async function deleteUser(id) {
    const access = await connectToDatabase();

    try{
        const [results] = await access.execute("DELETE FROM Users WHERE id = ?", [id]);
        return results.affectedRows;
    }
    catch(err){
        console.log(err)
        return -(err.errno);
    }
    finally{
        access.end();
    }
}

async function deleteInventoryItem(id) {
    const access = await connectToDatabase();

    try{
        const [results] = await access.execute("DELETE FROM Inventory WHERE item_id = ?", [id]);
        return results.affectedRows;
    }
    catch(err){
        console.log(err)
        return -(err.errno);
    }
    finally{
        access.end();
    }
}

async function createInventoryItem(item_name, type, number_of_items) {
    const access = await connectToDatabase();

    try{
        const timeStamp = Date.now();
        const date = new Date(timeStamp)
        
        let day = date.getDate().toString().padStart(2, '0');
        let month = (date.getMonth() + 1).toString().padStart(2, '0');
        let year = date.getFullYear();

        const formattedDate = `${day}/${month}/${year}`;

        const [results] = await access.execute("INSERT INTO Inventory VALUES(0, ?, ?, ?, ?, 0)", [item_name, type, formattedDate, number_of_items]);

        console.log(results.insertId)

        return results.insertId;
    }
    catch(err){
        console.log(err)
        return -1;
    }
    finally{
        access.end();
    }
}

async function getInventoryItems(){

    const access = await connectToDatabase();

    try{
        const [rows, fields] = await access.execute("SELECT * FROM Inventory");
        console.log(rows)
        return rows
    }
    catch(err){
        console.log(err)
    }
    finally{
        access.end();
    }

}

async function getUsers(){

    const access = await connectToDatabase();

    try{
        const [rows, fields] = await access.execute("SELECT * FROM Users");
        console.log(rows)
        return rows
    }
    catch(err){
        console.log(err)
    }
    finally{
        access.end();
    }

}

async function getProjects(){

    const access = await connectToDatabase();

    try{
        const [rows, fields] = await access.execute("SELECT * FROM Projects");
        console.log(rows)
        return rows
    }
    catch(err){
        console.log(err)
    }
    finally{
        access.end();
    }

}

module.exports = {
    connectToDatabase,
    getUserWithCredentials,
    createUser,
    getInventoryItems,
    createInventoryItem,
    getUsers,
    getProjects,
    createProject,
    deleteInventoryItem,
    deleteUser
}