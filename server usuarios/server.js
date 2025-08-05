const express = require("express");

const server = express();

const PORT = 8081;

server.listen(
    PORT, ()=>{
        console.log(`Servidor De Usuarios: ${PORT}`);
    }
);