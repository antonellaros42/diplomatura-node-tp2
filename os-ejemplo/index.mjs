import os from 'os';

// 1. Obtener la arquitectura del sistema (ej: x64)
console.log('Arquitectura:', os.arch());

// 2. Obtener la plataforma o tipo de SO (ej: win32)
console.log('Plataforma:', os.platform());

// 3. Obtener la memoria total del sistema (en bytes)
console.log('Memoria total:', os.totalmem());

// 4. Obtener la memoria libre actual (en bytes)
console.log('Memoria libre:', os.freemem());

// 5. Obtener información técnica de los procesadores (CPUs)
console.log('Información de la CPU:', os.cpus());