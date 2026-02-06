import express from 'express';
import env from 'dotenv';
import hbs from 'hbs';
import jwt from 'jsonwebtoken';


const app= express();
const username="admin";
const password="KyawGyi";
const port = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "secret-key";

//MIDDLEWARE
app.set('views', './View');
app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.listen(port);

app.get('/form', (req, res) => {
     res.render('form');
})
app.post('/form', (req, res) => {
     const {name, password} = req.body;
    if (name===username) {
        const token= jwt.sign({name, password},JWT_SECRET);
        console.log(token);

         return res.send(`<h2>Login Successfully</h2><p><pres>${token}</pres></p>`);

     }
    else {
        return res.send('<h1>Login Failed!</h1>');
     } })







