# LUMÉA · Component Skincare

Un estante de skincare interactivo con doce productos **dibujados por completo en SVG**. Al pulsar uno, sale de la repisa, su etiqueta da una vuelta alrededor del envase y se abre su página de producto.

**[Ver la demo](https://component-skincare.vercel.app)**

![Estante LUMÉA con doce productos en tres repisas](docs/preview-shelf.png)

## Características

- **Sin imágenes:** reflejos, vidrio, líquido, tapas estriadas y sombras son vectores y degradados SVG.
- **Transición continua:** el mismo producto viaja entre la repisa y su página, con un spring sin rebote.
- **Envase completo:** gira con el dedo o el ratón y se detiene de frente o de espaldas. El reverso lleva ingredientes, modo de uso y código de barras.
- **Materiales con vida:** los reflejos siguen al puntero y el líquido se inclina con la velocidad del giro.
- **Paso entre productos:** con botones, las flechas del teclado o deslizando. Al cerrar, cada uno vuelve a su sitio.
- **Bolsa:** el producto vuela hasta ella y se apoya en su propia repisa, con cantidades y subtotal. Es una demo, sin pagos ni servidor.
- **Tamaños:** el envase, la etiqueta y el precio cambian juntos, y solo ruedan las cifras que cambian.
- **Accesible:** todo funciona con teclado, el foco vuelve a su origen y hay alternativas para movimiento reducido.
- **Adaptable:** de 375 px a escritorio.

![Página de producto de LUMÉA](docs/preview-product.png)

## Tecnologías

[Next.js 16](https://nextjs.org) · [React 19](https://react.dev) · TypeScript estricto · [Tailwind CSS 4](https://tailwindcss.com) · [Motion](https://motion.dev) · [Lucide](https://lucide.dev)

`motion` y `lucide-react` tienen la versión fijada para conservar la física y los iconos del diseño.

## Primeros pasos

Requiere Node.js 24 (incluye `.nvmrc`).

```bash
git clone https://github.com/JeremyCoto/component-skincare.git
cd component-skincare
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). No necesita variables de entorno.

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | Revisión con ESLint |
| `npm run typecheck` | Revisión de tipos |
| `npm run format` | Formato con Prettier |

## Uso

```tsx
import { ProductShelf } from "@/components/ui/skincare-product-shelf";

export default function Page() {
  return <ProductShelf currency="$" />;
}
```

| Prop | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `products` | `Product[]` | `DEFAULT_PRODUCTS` | Productos; se muestran hasta 12, en filas de 4 |
| `currency` | `string` | `"$"` | Símbolo que precede al precio |
| `className` | `string` | — | Clases del contenedor |
| `children` | `ReactNode` | — | Contenido adicional sobre el estante |

### Personalización

| Qué cambiar | Archivo |
| --- | --- |
| Marca | `lib/skincare/brand.ts` |
| Productos, textos, precios y colores | `lib/skincare/products.ts` |
| Animaciones, gestos, luz y líquido | `lib/skincare/motion.ts` |
| Forma de los envases | `components/ui/skincare/products/` |
| Icono | `app/icon.svg`, `app/favicon.ico` y `app/apple-icon.png` |

## Estructura

```text
app/                              Página de la demo, estilos, tokens e iconos
components/ui/
├── skincare-product-shelf.tsx    Componente principal y API pública
└── skincare/
    ├── shelf*.tsx                Repisas y filas
    ├── product-item.tsx          Producto en la repisa
    ├── product-art*.tsx          Dibujo SVG, degradados y recorte
    ├── product-print.tsx         Frente de la etiqueta
    ├── product-back-print.tsx    Reverso de la etiqueta
    ├── product-liquid.tsx        Líquido con inercia
    ├── product-detail.tsx        Página de producto
    ├── product-stage.tsx         Producto ampliado
    ├── product-info.tsx          Textos, precio y compra
    ├── product-pager.tsx         Paso entre productos
    ├── rolling-price.tsx         Precio animado
    ├── bag-*.tsx                 Botón, panel, líneas y vuelo a la bolsa
    ├── use-*.ts                  Giro, luz, gestos, navegación y bolsa
    └── products/                 Los nueve tipos de envase
lib/skincare/                     Marca, productos, animación, bolsa, color y precios
types/                            Tipos compartidos
```

## Cómo funciona el giro

No usa 3D. El frente se dibuja dos veces, con el reverso en medio, y todo se desliza en horizontal dentro del contorno del envase. Un degradado oscurece los bordes y crea la sensación de que el estampado rodea un cilindro.

## Créditos y licencia

El diseño y el componente original, [Skincare Product Shelf](https://21st.dev/@aakashmehra/components/skincare-product-shelf), son de **[Aakash Mehra](https://aakashmehra.com)**. Esta versión la adaptó [Jeremy Coto](https://github.com/JeremyCoto), y sus cambios están en [NOTICE](NOTICE).

Publicado con licencia [MIT](LICENSE).
