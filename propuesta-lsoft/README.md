# Propuesta Frontend LSOFT (`propuesta-lsoft`)

Propuesta de sitio corporativo independiente para **LSOFT Servicios Informáticos**, construida en una carpeta aislada (`propuesta-lsoft/`) **sin modificar ningún archivo del proyecto existente**.

## Cómo ejecutar

```powershell
cd propuesta-lsoft
npm install
npm run dev
```

El servidor de desarrollo se levanta en `http://localhost:5175/` para no colisionar con el proyecto base (`5173` / `5174`).

---

## Síntesis de referencias y decisiones de diseño

1. **De `dsac.ai` se tomó y mejoró:**
   - Organización ejecutiva de capacidades tecnológicas (menú estructurado de capacidades, separación clara entre *qué construimos*, *dónde impacta en la operación*, *modalidades de colaboración* y *ecosistema tecnológico*).
   - Gesto visual vivo pero contenido en el Hero, reemplazando ondas abstractas de partículas y el exceso oscuro/publicitario por un **Esquema Interactivo de Arquitectura Operativa LSOFT** legible y pausable.

2. **De `ideatech.cl` se tomó y mejoró:**
   - Claridad, fondos luminosos (`#f6f8fb` y `#ffffff`), lectura rápida sin ruido visual y acceso inmediato a conversación directa y WhatsApp corporativo.
   - Se eliminaron todos los vicios de plantilla genérica, *scroll-effects* repetitivos en cada bloque y textos informales, manteniendo un trato estrictamente ejecutivo (*usted / su organización*).

3. **Identidad cromática 100% LSOFT:**
   - Azul corporativo primario `#0b65c2` (`--brand`) y `#084e96` (`--brand-hover`).
   - Azul institucional profundo `#07182d` (`--brand-deep`) en la banda de cierre/contacto.
   - Cian técnico del isotipo `#00b7d8` y verde-azulado `#138a72` usados con mesura para estados verificados y flujo de integración.

4. **Ingeniería de movimiento (`animate`, `choreograph`, `emil-design-eng`, `mobile-native`):**
   - Coreografía única en la entrada del Hero con retardos no uniformes (`0ms`, `65ms`, `85ms`, `115ms`, `150ms`) sobre `transform` y `opacity`.
   - Selector de capacidades con indicador deslizante `clip-path` en doble capa (`220ms cubic-bezier(0.23, 1, 0.32, 1)`), interrumpible en cualquier instante.
   - Popover del menú anclado a su origen (`transform-origin: top left`, `scale(0.96)` → `1`) con cierre instantáneo (`0ms`) al presionar `Escape`.
   - Feedback táctil `:active` (`scale(0.975)`), `:hover` restringido a `@media (hover: hover) and (pointer: fine)`, `100svh`/`100dvh`, inputs de `16px` sin zoom involuntario en móvil y soporte completo de `prefers-reduced-motion: reduce`.
