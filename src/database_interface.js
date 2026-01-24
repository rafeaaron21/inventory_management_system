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
        return -1;
    }
    finally{
        access.end();
    }

}

async function createInventoryItems(item_name, type, date_added, number_of_items) {
    const access = await connectToDatabase();

    try{
        const [results] = await access.execute("INSERT INTO Inventory VALUES(0, ?, ?, ?, ?, 0)", [item_name, type, date_added, number_of_item]);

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

module.exports = {
    connectToDatabase,
    getUserWithCredentials,
    createUser,
    getInventoryItems
}