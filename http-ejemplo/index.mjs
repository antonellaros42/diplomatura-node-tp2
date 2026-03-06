import http from 'http';

// 1. Crear el servidor HTTP básico
const server = http.createServer((req, res) => {
    // Definir el código de estado (200 = OK) 
    res.statusCode = 200;
    
    // Configurar la cabecera para que el navegador sepa que enviamos texto plano 
    res.setHeader('Content-Type', 'text/plain');
    
    // Enviar el mensaje final y cerrar la conexión 
    res.end('¡Hola, Mundo desde mi servidor Node!');
});

// 2. Configurar el servidor para que escuche en el puerto 3000 
const PORT = 3000;
const HOST = '127.0.0.1';

server.listen(PORT, HOST, () => {
    console.log(`Servidor corriendo en http://${HOST}:${PORT}/`); 
});

/* server.listen(3000, '127.0.0.1', () => {
    console.log(`Servidor corriendo en http://127.0.0.1:3000/`); 
});*/