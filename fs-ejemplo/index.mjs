import fs from 'fs';

// 1. Leer un archivo de manera asíncrona
fs.readFile('./data/example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('Contenido del archivo leído:', data);

    // 2. Escribir en un nuevo archivo
    fs.writeFile('./data/newfile.txt', 'Contenido nuevo generado por Node.js', (err) => {
        if (err) throw err;
        console.log('Archivo creado y escrito correctamente');

        // 3. Renombrar el archivo (Corregido: ./data/...)
        fs.rename('./data/newfile.txt', './data/renamedfile.txt', (err) => {
            if (err) throw err;
            console.log('Archivo renombrado a renamedfile.txt');
        });
    });
});