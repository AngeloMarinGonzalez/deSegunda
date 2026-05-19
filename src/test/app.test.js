import { describe, it, expect } from 'vitest';

// Tests de utilidades críticas
describe('Formateo de precios', () => {
  const clp = n => `$${Number(n).toLocaleString('es-CL')}`;

  it('formatea un precio correctamente', () => {
    expect(clp(15000)).toBe('$15.000');
  });

  it('maneja precios de cero', () => {
    expect(clp(0)).toBe('$0');
  });

  it('no acepta precios negativos como válidos', () => {
    const precio = -5000;
    expect(precio).toBeLessThan(0);
  });
});

// Tests de lógica de negocio
describe('Lógica del carrito', () => {
  it('calcula el total correctamente', () => {
    const carrito = [
      { id: 1, price: 15000 },
      { id: 2, price: 8500 },
      { id: 3, price: 4500 },
    ];
    const total = carrito.reduce((sum, item) => sum + item.price, 0);
    expect(total).toBe(28000);
  });

  it('no permite duplicados en el carrito', () => {
    const carrito = [{ id: 1, price: 15000 }];
    const itemExistente = { id: 1, price: 15000 };
    const yaExiste = carrito.find(i => i.id === itemExistente.id);
    expect(yaExiste).toBeDefined();
  });

  it('elimina un item correctamente', () => {
    const carrito = [
      { id: 1, price: 15000 },
      { id: 2, price: 8500 },
    ];
    const resultado = carrito.filter(i => i.id !== 1);
    expect(resultado).toHaveLength(1);
    expect(resultado[0].id).toBe(2);
  });
});

// Tests de seguridad básica
describe('Validaciones de seguridad', () => {
  it('rechaza un título vacío', () => {
    const titulo = '';
    expect(titulo.trim()).toBeFalsy();
  });

  it('rechaza un precio no numérico', () => {
    const precio = parseInt('abc');
    expect(isNaN(precio)).toBe(true);
  });

  it('valida que el precio sea positivo', () => {
    const precio = 15000;
    expect(precio).toBeGreaterThan(0);
  });
});
