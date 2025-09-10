import app from '../src/app';
import request from 'supertest';

describe('GET /task', () => {
  test('responds with 200 status', async () => {
    const response = await request(app).get('/task').send();
    expect(response.status).toBe(200);
  });

  test('should respond with an array', async () => {
    const response = await request(app).get('/task').send();
    expect(response.body).toBeInstanceOf(Array);
  });
});

describe('POST /task', () => {
  test('responds with 200 status', async () => {
    const response = await request(app).post('/task').send();
    expect(response.status).toBe(200);
  });

  /**
   * toBe
   * Utiliza comparación estricta (===)
    Compara la identidad del objeto (referencia en memoria)
    Ideal para valores primitivos (string, number, boolean, null, undefined)
   * 

    toEqual
    Utiliza comparación profunda (deep equality)
    Compara el contenido/estructura del objeto
    Ideal para objetos, arrays y estructuras complejas
   * */

  //! DEBERIA RESPONDER CON CONTENT-TYPE: application/json
  // test('should respond with json', async () => {
  //   const response = await request(app).post('/task').send();
  //   expect(response.headers['content-type']).toEqual('application/json');
  // });

  test('contiene la palabra json en content-type', async () => {
    const response = await request(app).post('/task').send();
    expect(response.headers['content-type']).toContain('json');
  });

  /*

    expect.stringContaining("cadena")
    
    Matcher asimétrico de Jest
    Debe usarse dentro de otro matcher como toEqual o toMatchObject
    Más flexible para casos complejos

    // Con toContain no puedes hacer esto:
    expect({
      contentType: 'application/json',
      status: 200
    }).toMatchObject({
      contentType: expect.stringContaining('json'), // ✅ Flexible
      status: 200
    });

     Mantener consistencia cuando usas otros matchers asimétricos
    expect(user).toEqual({
      name: expect.any(String),
      email: expect.stringContaining('@'),
      age: expect.any(Number)


    });

    expect.objectContaing
    es un matcher asimétrico de Jest que verifica si un objeto contiene las propiedades especificadas, sin importar si tiene propiedades adicionales.

    const user = {
      id: 1,
      name: 'John',
      email: 'john@example.com',
      age: 25,
      createdAt: '2025-09-09'
    };

    // Solo verifica que tenga name y email (ignora las demás)
    expect(user).toEqual(expect.objectContaining({
      name: 'John',
      email: 'john@example.com'
    })); ✅

    sale aprobado en caso si contiene esas propiedades, aunque tenga más

    //* Verifica que contenga 2 y 4 (ignora orden y elementos extra)
    const numbers = [1, 2, 3, 4, 5];

    expect(numbers).toEqual(expect.arrayContaining([2, 4])); ✅
    expect(numbers).toEqual(expect.arrayContaining([4, 2])); ✅ // Orden no importa
    expect(numbers).toEqual(expect.arrayContaining([2, 6])); ❌ // No tiene 6

    ///! VARRAYS DE OBJETOS 
    const users = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' },
      { id: 3, name: 'Bob' }
    ];

    // Verifica que contenga estos objetos específicos
    expect(users).toEqual(expect.arrayContaining([
      { id: 1, name: 'John' },
      { id: 3, name: 'Bob' }
    ])); ✅


    ///! CONVINACION CON OBJECTCONTAINING
    const tasks = [
      { id: 1, title: 'Task 1', completed: false, createdAt: '2025-01-01' },
      { id: 2, title: 'Task 2', completed: true, createdAt: '2025-01-02' }
    ];

    ///! Verifica que contenga objetos con estas propiedades (ignora propiedades extra)
    expect(tasks).toEqual(expect.arrayContaining([
      expect.objectContaining({
        id: 1,
        title: 'Task 1'
      })
    ])); ✅

    ///! diferencia entre  toEqual y toStrictEqual

      test('diferencia con undefined', () => {
      const obj1 = { name: 'John', age: undefined };
      const obj2 = { name: 'John' };

      expect(obj1).toEqual(obj2); ✅ // Pasa - ignora undefined
      expect(obj1).toStrictEqual(obj2); ❌ // Falla - considera undefined
    });
    
      ///! test  constring
      expect(response.body.title).toMatch(/^Task \d+$/); // Regex
      expect(response.body.description).toHaveLength(50) debe temer exacta,emte 50 caracteres;
      expect(response.body.status).toMatch('pending|completed|in-progress');

      ///! Verificar que todos los IDs son únicos
      const ids = response.body.map(task => task.id);
      expect(new Set(ids)).toHaveLength(ids.length);
    */

  test('deberia contener la propiedad id', async () => {
    const response = await request(app).post('/task').send();
    // expect(response.body).toEqual(
    //   expect.objectContaining({
    //     id: expect.any(Number),
    //   })
    // );
    // expect(response.body.id).toBeDefined(); // ✅ Más simple
    expect(response.body).toHaveProperty('id', 2); // ✅ Más explícito

    // expect(response.body).toHaveReturnedWith(true); //! verifica si el mock retorna true
    // expect(response.body).
  });

  /**
   * toBeDefined vs toHaveProperty
   * toBeDefined verifica el valor
   * Verifica que el valor no sea undefined
      NO verifica si la propiedad existe en el objeto
      Solo checa el valor de algo que ya accediste
// expect(response.body.id).toBeDefined(); // ✅ Más simple accede directo

      toHaveProperty
      Verifica que la propiedad existe en el objeto
      verifica el objeto completo
      tiene un segundo parametro que puedes decirle el valor

      si age:undefined . lanzara ❌
   */

  /**
  * toMatchObject vs expect.objectContaining
  toMatchObject
  Matcher directo de Jest
  Verifica que el objeto contenga al menos las propiedades especificadas
  Más simple y directo
  No necesita otro matcher como toEqual

  expect.objectContaining es asimétrico de Jest
  Verifica que el objeto contenga las propiedades especificadas, sin importar si tiene propiedades adicionales


  expect(algo).not.matccher
  Invierte el resultado de cualquier matcher - hace que pase si el matcher original fallaría.

  expect(response.status).not.toBe(404); ✅ // Pasa si status NO es 404
  expect(response.body).not.toHaveProperty('error'); ✅ // Pasa si NO tiene 'error'
  expect(response.headers['content-type']).not.toContain('text/html'); ✅
  expect(response.body.id).not.toBeUndefined(); ✅ // Equivalente a toBeDefined()


  respuesta http vs promesas rechazadas 

  Los endpoints HTTP siempre devuelven una respuesta con un status code:

  200 = Éxito
  404 = No encontrado
  400 = Error de validación
  500 = Error del servidor

  
  test('endpoints devuelven responses, no rejections', async () => {
    // ✅ Endpoint que devuelve error 404
    const response = await request(app).get('/task/999').send();
    
    expect(response.status).toBe(404); // ✅ Respuesta HTTP normal
    expect(response.body.error).toBe('Task not found');
    
    // La promesa NO se rechaza, solo devuelve status 404
  });

  Las promesas se rechazan por:
  Errores de red (servidor no responde)
  Errores de conexión (timeout)
  Errores en el código (throw new Error)
  test('casos donde SÍ se rechaza la promesa', async () => {
    // ❌ Servidor no existe - RECHAZA la promesa
    try {
      await request(app).get('http://servidor-inexistente.com/task');
    } catch (error) {
      expect(error.message).toContain('ENOTFOUND'); // Error de red
    }
    
    // O usando rejects:
    await expect(request(app).get('http://servidor-inexistente.com/task'))
      .rejects.toThrow();



      //! cuando usar rejects 
      test('cuando usar rejects', async () => {
      // Función que rechaza promesa explícitamente
      const failingFunction = () => {
        return Promise.reject(new Error('Something went wrong'));
      };
      
      await expect(failingFunction()).rejects.toThrow('Something went wrong');
      
      // O funciones async que hacen throw
      const asyncFailing = async () => {
        throw new Error('Async error');
      };
      
      await expect(asyncFailing()).rejects.toThrow('Async error');
    });
   });



   //! con resolve

   //! toBeTruthy vs toBeFalsy
   //  await expect(request(app).get('/task').send())
    .resolves.toMatchObject({
      status: 200,
      body: expect.any(Array)
    });


    expect(response.body.id).toBeTruthy(); // Cualquier número != 0
  expect(response.body.title).toBeTruthy(); // String no vacío
  expect(response.body.tags).toBeTruthy(); // Array (aunque esté vacío)
  expect(response.body.active).toBeTruthy(); // true, 'yes', 1, etc.


  expect(response.body.deleted).toBeFalsy(); // false, null, undefined
  expect(response.body.count).toBeFalsy(); // 0
  expect(response.body.message).toBeFalsy(); // '' (string vacío)






  MOCK/ESPIAS
  Función real que NO queremos ejecutar en tests
  const sendEmail = (email, message) => {
    // Esto enviaría un email real - ¡NO queremos eso en tests!
    console.log(`Enviando email a ${email}: ${message}`);
  };

  // Mock = función "falsa" que simula sendEmail
  const mockSendEmail = jest.fn(); // ← Esto es un mock


  EJEMPLO PRACTICO
  EJEMPLO SIN MOCK

  const processTask = (taskData) => {

  
  // ¡Esto enviaría un email real en el test! 😱
  sendEmail(taskData.userEmail, 'Task completed');
  
    return { success: true };
  };

  test('procesar tarea SIN mock', () => {
    // ❌ Esto enviaría emails reales cada vez que corres el test
    const result = processTask({ userEmail: 'test@example.com' });
    expect(result.success).toBe(true);
    
    // ¿Pero cómo sabemos si sendEmail fue llamado?, CLARO AQUI vemos que si se llamo por que no hay condiciones de por medio, pero imagina un for o algo  o multiples condiciones en la logica
  });


  //! EJEMPLO CON MOCK


    test('procesar tarea CON mock', () => {
    // Crear un "espía" que simula sendEmail
    const mockSendEmail = jest.fn();

    // Función modificada para usar nuestro mock
    const processTask = (taskData, emailFunction = mockSendEmail) => {
      // Lógica de procesamiento...
      
      // Llama al mock en lugar de la función real
      emailFunction(taskData.userEmail, 'Task completed');
      
      return { success: true };
    };

    // Ejecutar la función
    const result = processTask({ userEmail: 'test@example.com' });

    // ✅ Verificar que la función fue llamada
    expect(mockSendEmail).toHaveBeenCalled();

    // ✅ Verificar CON QUÉ argumentos fue llamada
    expect(mockSendEmail).toHaveBeenCalledWith(
      'test@example.com', 
      'Task completed'
    );

    // ✅ Verificar cuántas veces fue llamada
    expect(mockSendEmail).toHaveBeenCalledTimes(1);
    });
    // ...existing code...

      Por qué usar mocks?
      No ejecutar código real (emails, pagos, etc.)
      Verificar interacciones (¿se llamó la función?)
      Tests más rápidos (no esperar respuestas reales)
      Tests aislados (no depender de servicios externos)












  test('múltiples snapshots independientes', async () => {
  // Crear tarea
  const createResponse = await request(app).post('/task').send({
    title: 'New task'
  });
  expect(createResponse.body).toMatchSnapshot('create-task');
  
  // Obtener lista actualizada
  const listResponse = await request(app).get('/task').send();
  expect(listResponse.body).toMatchSnapshot('updated-task-list');
  
  // Cada snapshot es independiente:
  // - 'create-task' compara solo respuestas de POST
  // - 'updated-task-list' compara solo respuestas de GET
});

  */
});

/**
 * //* Ejemplo de uso snpashots
 * 
  * test('ejemplo de comparación de snapshots', async () => {
    const response = await request(app).post('/task').send();
    expect(response.body).toMatchSnapshot('task-snapshot');
  });

  Cronología real:
  🕐 10:00 AM - Primera vez que corres npm test:
  Jest ejecuta el test
  Obtiene: { id: 1, title: "task", completed: false }
  CREA el snapshot y lo guarda
  Test pasa ✅
  🕐 10:05 AM - Corres npm test otra vez:
  Jest ejecuta el test nuevamente
  Obtiene: { id: 1, title: "task", completed: false }
  COMPARA con el snapshot guardado 5 minutos antes
  Como es igual → Test pasa ✅
  🕐 10:10 AM - Cambias tu API y corres npm test:
  Jest ejecuta el test
  Obtiene: { id: 1, title: "task", completed: false, createdAt: "2025-09-09" }
  COMPARA con el snapshot de hace 10 minutos
  Como es diferente → Test falla ❌

  test('timeline real de desarrollo', async () => {
  const response = await request(app).post('/task').send();
  
  // 1ra ejecución (10:00): Crea snapshot
  // 2da ejecución (10:01): Compara con el de 10:00
  // 3ra ejecución (10:02): Compara con el de 10:00 (original)
  // 4ta ejecución (10:03): Compara con el de 10:00 (original)
  
  expect(response.body).toMatchSnapshot();
});

# Primera ejecución - crea snapshot
npm test  # ✅ Crea archivo .snap

# Segunda ejecución - compara
npm test  # ✅ Compara con snapshot existente

# Tercera ejecución - compara
npm test  # ✅ Sigue comparando con el mismo snapshot

# Si cambias tu código y quieres actualizar el snapshot:
npm test -- --updateSnapshot  # Actualiza el snapshot con los nuevos valores
 * 



npm test -- --verbose -> ver mas detalles en los errores
npm test -- --onlyFailures -> ver solo los errores
npm test -- --no-coverage -> ver diferencias de snapshots

Resumen: Jest te dice exactamente:

✅ Qué falló
✅ Dónde falló (línea de código)
✅ Qué esperabas vs qué recibiste
✅ Cómo arreglarlo (especialmente con snapshots)




npx jest --watch
Más inteligente y rápido
Solo ejecuta tests de archivos que cambiaste
Usa Git para detectar qué archivos modificaste
Requiere que tu proyecto esté en un repositorio Git
debe ser con git

✅ Feedback instantáneo - Ves errores inmediatamente 
✅ No olvidas testear - Se ejecuta solo 
✅ Desarrollo más rápido - No cambias de terminal 
✅ Catch errores temprano - Antes de hacer commit

npx jest --watchAll
Simple pero lento
Ejecuta todos los tests de todo el proyecto. 36 test por archivo en cambio de watch solo se ejecuta el archivo test que cambiaste
Más lento si tienes muchos archivos


npx jest --coverage
  Cobertura básica, muestra una tabla de porcentajes de código
  % Stmts (Statements)
  Porcentaje de declaraciones/líneas ejecutadas

  % Branch
  Porcentaje de condicionales (if/else, switch) probadas

  % Funcs (Functions)
  Porcentaje de funciones ejecutadas

  % Lines
  Porcentaje de líneas de código ejecutadas

  Uncovered Line #s
  Líneas específicas que NO fueron ejecutadas

  80.95% Statements: 17 de 21 líneas ejecutadas
  50% Branch: Solo 1 de 2 ramas del if probada
  66.67% Functions: 2 de 3 funciones ejecutadas (falta DELETE)
  Lines 16-18, 23-25: Líneas nunca ejecutadas


  te dice si app.js tiene 100% de código ejecutado. es decir si tus tests cubrieron los casos de uso de ese archivo

  --coverageReporters=html (opcional) genera un reporte HTML con todas las líneas de código ejecutadas
 */
