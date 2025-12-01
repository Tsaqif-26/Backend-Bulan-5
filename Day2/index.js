import http from 'http'
import { hello } from './hello.js'
import moment from 'moment'

// const server = http.createServer((req, res) => {
//     res.statusCode = 200
//     res.setHeader('Content-Type', 'Application/json')
//     res.write('Hello World')
//     res.end()
// })
// .listen(3000)

const server = http.createServer((req, res) => {
    const url = req.url
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    switch(url) {
        case '/menu1':
            res.end(JSON.stringify({message: "Bakso"}))
            break
        case '/menu2':
            res.end(JSON.stringify({message: "Sate"}))
            break
        case '/menu3':
             res.end(JSON.stringify({message: "Mie Ayam"}))
            break
        case '/menu4':
             res.end(JSON.stringify({message: "Soto"}))
            break
        case '/menu5':
             res.end(JSON.stringify({message: "Nasi Goreng"}))
            break
        case '/menu6':
             res.end(JSON.stringify({message: "Mie Goreng"}))
            break
        case '/menu7':
             res.end(JSON.stringify({message: "Es Teh"}))
            break
        case '/menu8':
             res.end(JSON.stringify({message: "Es Jeruk"}))
            break
        case '/menu9':
             res.end(JSON.stringify({message: "Es Campur"}))
            break
        case '/menu10':
             res.end(JSON.stringify({message: "Es Doger"}))
            break
        default:
            res.end(JSON.stringify({message: "Menu Tidak Tersedia"}))
    }
})

const hostname = '127.0.0.1'
const port = 3000
server.listen(port, hostname, () => {
    console.log(`Server running at ${hostname}: ${port}`)
})

