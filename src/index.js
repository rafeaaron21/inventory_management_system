const http = require("http")
const fs = require("fs")
const {getUserWithCredentials, createUser, getInventoryItems} = require("./database_interface")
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
            console.log(data)
            inter_m = data.split("&")

            let id = await createUser(inter_m[0].split("=")[1], inter_m[2].split("=")[1], inter_m[3].split("=")[1], inter_m[1].split("=")[1])
            console.log("User ID: " + id)
            if(id > 0)
            {
                res.write("User Successful")
                console.log("User Created Successful")
                res.end()
            }
            else if(id == -1){
                res.write("User Creation Failed due to duplicate entry")
                console.log("User Creation Failed")
                res.end()
            }
            else{
                res.write("User Creation Failed")
                console.log("User Creation Failed")
                res.end()
            }
        })
    }

    else if(url.pathname == "/home"){

        const file = fs.readFileSync("./components/main_page.html")
        res.write(file.toString());
        res.end();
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
            console.log(user[0]["user_name"])
            if(user.length == 1)

            {
                res
                res.writeHead(302, {
                    'Location': `http://localhost:8080/home?user=${user[0]["user_name"]}`,
                });
                res.end();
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