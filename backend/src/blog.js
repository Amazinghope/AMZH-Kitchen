import express from 'express'
import dotenv from 'dotenv'
import morgan from 'morgan'

const app = express();
dotenv.config();

const PORT = process.env.PORT || 4001;
if (process.env.ENV === 'development'){
    app.use(morgan('dev'))
}
app.get('/', (req, res) =>{
    res.send('Welcome To Itskills Blog')
});

app.listen(PORT, () =>{
    console.log(`server running at port: ${PORT}`)
})