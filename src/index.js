const http = require("http")
const fs = require("fs")
const port = 8080

const server = http.createServer((req, res) => {
    if(req.url == "/")
    {
        const file = fs.readFileSync("./components/start_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/login")
    {
        const file = fs.readFileSync("./components/login_page.html")
        res.write(file.toString());
        res.end();
    }

    else if(req.url == "/authenticate")
    {

        let data = ""
        req.on("data", chunk => {
            data += chunk.toString()
        });

        req.on("end", () => {
            console.log(data)
            inter_m = data.split("&")

            if(inter_m[0].split("=")[1] == "rafeaaron" && inter_m[1].split("=")[1] == "12345678")
            {
                res.write("Login Successful")
                console.log("Login Successful")
                res.end()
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