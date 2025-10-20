const http = require('http')
const url = require('url')
const express = require("express")
const app = express()
app.get('/', (req, res) => {
    return res.send('hello from home')
})
app.get('/about', (req, res) => {
    return res.send('hello ffrom about')
})

const myServer = http.createServer((req, res) => {
    const myUrl = url.parse(req.url, true)


    // console.log('req',req);
    switch (myUrl.pathname) {
        case '/':
            res.end('Dashboard')
            break;
        case '/home':
            const qp = myUrl.query.search + myUrl.query.name
            console.log('qp', qp);

            res.end(`Hi you are requesting for ${qp}`)
            break;
        default:
            res.end('404 not found')
    }
})
myServer.listen(8000, () => console.log('server started!'))