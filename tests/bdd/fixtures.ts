import { test as base } from 'playwright-bdd';

export const test = base;
export const expect = test.expect;

















/*
Documentación:
Esta clase crea un punto central para exportar test y expect adaptados para playwright-bdd.
En otras palabras:
Es un wrapper de Playwright Test adaptado a BDD.
Permite que todos los tests usen la misma configuración y fixtures.
*/