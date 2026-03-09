import { Before, After } from 'playwright-bdd';

Before(async () => {
  console.log('Inicio escenario');
});

After(async () => {
  console.log('Fin escenario');
});






















/*
Documentación:

Esta clase ejecuta código automáticamente antes y después de cada escenario.
Los hooks permiten ejecutar código en momentos específicos del ciclo de ejecución.

Hook Before:
Before(async () => {
  console.log('Inicio escenario');
});

Esto se ejecuta antes de cada escenario BDD.

Hook After:
After(async () => {
  console.log('Fin escenario');
});

Esto se ejecuta después de cada escenario.

Entonces el flujo sería:

Inicio escenario
Given ...
When ...
Then ...
Fin escenario


Conclusión

La clase global-hooks.ts sirve para:

1. Ejecutar código antes de cada escenario
2. Ejecutar código después de cada escenario
3. Preparar o limpiar el entorno de pruebas
4. Registrar logs o evidencias
5. Centralizar comportamiento global del framework
*/
