const http = require("http")
const fs = require("fs")
const {connectToDatabase, getUserWithCredentials, createUser} = require("./database_interface")
const port = 8080

const server = http.createServer( async (req, res) => {
    if(req.url == "/")
    {
        const file = fs.readFileSync("./components/start_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/inputStyles"){
        const file = fs.readFileSync("./assets/styles/input.css")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/login")
    {
        const file = fs.readFileSync("./components/login_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/signup"){
        const file = fs.readFileSync("./components/sign_up_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/createUser"){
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

    else if(req.url == "/home"){

        const file = fs.readFileSync("./components/main_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/authenticate")
    {

        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", async () => {
            console.log(data)
            inter_m = data.split("&")

            let user = await getUserWithCredentials(inter_m[0].split("=")[1], inter_m[1].split("=")[1])
            console.log(user)
            if(user.length == 1)
            {
                res.writeHead(302, {
                    'Location': `http://localhost:8080/home?user_id=${user[0].id}` // Specify the new URL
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