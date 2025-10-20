const express = require('express')
const app = express()
app.get('/',(req,res)=>{
    return res.send('I love you')
})
app.listen(8000,()=>console.log('Server is running...')
)