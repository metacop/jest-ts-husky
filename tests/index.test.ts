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
  */
});
