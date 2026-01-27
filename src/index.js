const http = require("http")
const fs = require("fs")
const {getUserWithCredentials, createUser, getInventoryItems, getUsers, getProjects, createProject, createInventoryItem, deleteInventoryItem, deleteUser} = require("./database_interface")
const port = 8080

const server = http.createServer( async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);

    if(url.pathname == "/")
    {
        const file = fs.readFileSync("./components/start_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/inputStyles"){
        const file = fs.readFileSync("./assets/styles/input.css")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/sideBarStyleSheet"){
        const file = fs.readFileSync("./assets/styles/side_bar.css")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/sideBarStyleSheet"){
        const file = fs.readFileSync("./assets/styles/side_bar.css")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/mainPageStyleSheet"){
        const file = fs.readFileSync("./assets/styles/main_page.css")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/login")
    {
        const file = fs.readFileSync("./components/login_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/add_project_page")
    {
        const file = fs.readFileSync("./components/add_project_page.html")
        res.write(file.toString());
        res.end();
    }
    
    else if(url.pathname == "/add_inventory_page")
    {
        const file = fs.readFileSync("./components/add_inventory_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/create_user_page")
    {
        console.log(url)
        const file = fs.readFileSync("./components/add_user_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/signup"){
        const file = fs.readFileSync("./components/sign_up_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/createUser"){
        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            const user = JSON.parse(data)

            let id = await createUser(user["user_name"], user["password"], user["role"], user["email"])
            console.log("User ID: " + id)
            if(id > 0)
            {
                res.write(JSON.stringify({"user_id": id}))
                console.log("User Created Successful")
                res.end()
            }
            else{
                res.write(JSON.stringify({"result": id}))
                console.log("User Creation Failed. Error code: " + id)
                res.end()
            }
        })
    }

    else if(url.pathname == "/add_inventory_item"){
        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            console.log(data)

            const inventory_information = JSON.parse(data);

            const result_id = createInventoryItem(inventory_information["item_name"],inventory_information["item_type"], inventory_information["number_of_items"])

            if(result_id <= 0){
                res.write(JSON.stringify({"result_id": result_id}));
                res.end();
            }else{
                res.write(JSON.stringify({"result_id": -1}));
                res.end();
            }

        })
    }

    else if(url.pathname == "/add_project"){
        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            console.log(data)

            if(data.length == 0){
                res.write("Data not recieved")
                res.end()
            }

            const project_information = JSON.parse(data);

            const result_id = createProject(project_information["project_name"], project_information["project_head"], project_information["start_date"], project_information["completion_date"])

            if(result_id <= 0){
                res.write(JSON.stringify({"result_id": result_id}));
                res.end();
            }else{
                res.write(JSON.stringify({"result_id": -1}));
                res.end();
            }

        })
    }

    else if(url.pathname == "/home"){

        const file = fs.readFileSync("./components/main_page_user.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/admin"){

        const file = fs.readFileSync("./components/main_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/manager"){

        const file = fs.readFileSync("./components/main_page_manager.html")
        res.write(file.toString());
        res.end();
    }

    else if(url.pathname == "/deleteInventoryItem")
    {

        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            inter_m = JSON.parse(data)


            let result = await deleteInventoryItem(inter_m["delete_id"])
            console.log(result)
            
            if(result < 0){
                res.write("Delete Operation Failed: " + result)
                res.end()
            }else{
                res.write("Delete Operation Successful")
                res.end()
            }
        })
    }

    else if(url.pathname == "/deleteUser")
    {

        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            inter_m = JSON.parse(data)


            let result = await deleteUser(inter_m["delete_id"])
            console.log(result)
            
            if(result < 0){
                res.write("Delete Operation Failed: " + result)
                res.end()
            }else{
                res.write("Delete Operation Successful")
                res.end()
            }
        })
    }

    else if(url.pathname == "/authenticate")
    {

        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            console.log(data)
            inter_m = data.split("&")

            let user = await getUserWithCredentials(inter_m[0].split("=")[1], inter_m[1].split("=")[1])
            console.log(user[0])
            if(user.length == 1)
            {
                if(user[0]["role"] === "User"){
                    res.writeHead(302, {
                    'Location': `http://localhost:8080/home?user=${user[0]["user_name"]}`,
                    });
                    res.end();
                }else if(user[0]["role"] === "Manager"){

                res.writeHead(302, {
                    'Location': `http://localhost:8080/manager?user=${user[0]["user_name"]}`,
                });
                res.end();
                }else{
                    res.writeHead(302, {
                    'Location': `http://localhost:8080/admin?user=${user[0]["user_name"]}`,
                });
                res.end();
                }
            }
            else{
                res.write("Login Failed")
                console.log("Login Failed")
                res.end()
            }
        })
    }

    else if(url.pathname == "/getinventory"){
        const inventoryItems = await getInventoryItems();

        console.log(inventoryItems)

        if(inventoryItems.length > 0){
            res.write(JSON.stringify({"data": inventoryItems}));
            console.log(JSON.stringify({"data": inventoryItems}))
            res.end()
        }else{
            res.write(JSON.stringify({"data": []}))
            res.end()
        }
    }

    else if(url.pathname == "/getprojects"){
        const projects = await getProjects();

        console.log(projects)

        if(projects.length > 0){
            res.write(JSON.stringify({"data": projects}));
            console.log(JSON.stringify({"data": projects}))
            res.end()
        }else{
            res.write(JSON.stringify({"data": []}))
            res.end()
        }
    }

    else if(url.pathname == "/getusers"){
        const users = await getUsers();

        console.log(users)

        if(users.length > 0){
            res.write(JSON.stringify({"data": users}));
            console.log(JSON.stringify({"data": users}))
            res.end()
        }else{
            res.write(JSON.stringify({"data": []}))
            res.end()
        }
    }

    else{
        const file = fs.readFileSync("./components/404_page.html")
        res.write(file.toString());
        res.end();
    }
}).listen(port, (err) => {
    if(err){
        console.log("Failed to start server")
    }
    else{
        console.log(`Server started at ${port}`)
    }
})