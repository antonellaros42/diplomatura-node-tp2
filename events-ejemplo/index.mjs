import EventEmitter from 'events';

// 1. Crear una instancia del emisor de eventos 
const emisor = new EventEmitter();

// 2. Definir un evento personalizado llamado 'saludo' 
// Usamos una Arrow Function para definir qué hacer cuando ocurra 
emisor.on('saludo', (nombre) => {
    console.log(`¡Hola, ${nombre}!`); 
});

// 3. Emitir el evento 'saludo' y pasarle un dato ('Mundo')
emisor.emit('saludo', 'Mundo');