import path from 'path';

// Definir una ruta de archivo de ejemplo
const filePath = './data/example.txt';

// 1. Obtener el directorio base (la carpeta donde está el archivo)
const dirName = path.dirname(filePath);
console.log('Directorio base:', dirName);

// 2. Obtener el nombre del archivo sin la extensión .txt
const baseName = path.basename(filePath, '.txt');
console.log('Nombre del archivo:', baseName);

// 3. Obtener solo la extensión del archivo
const extName = path.extname(filePath);
console.log('Extensión del archivo:', extName);

// 4. Crear una ruta unida (ideal para concatenar carpetas y archivos de forma segura)
const newPath = path.join('/user', 'docs', 'newfile.txt');
console.log('Nueva ruta:', newPath);