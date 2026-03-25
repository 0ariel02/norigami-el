# Norigami - Sitio Web Oficial

🍣 **Sushi & Tortas Ahogadas** - Guadalajara, Jalisco

Sitio web oficial de Norigami, donde la cocina japonesa se fusiona con la tradición tapatía.

## 📁 Estructura del Proyecto

```
norigami-web/
├── index.html          # Página principal
├── css/
│   └── style.css       # Hoja de estilos principal
├── js/
│   └── main.js         # JavaScript para interactividad
└── images/             # Todas las imágenes del sitio
    ├── norigami-logo.png
    ├── el-toro_logo.png
    ├── hero-sushi.jpg
    ├── cat-*.jpg       # Imágenes de categorías
    └── gallery-*.jpg   # Imágenes de galería
```

## 🚀 Despliegue

### GitHub Pages (Recomendado)

1. Ve a **Settings** > **Pages** en el repositorio
2. En **Source**, selecciona `Deploy from a branch`
3. Branch: `main` o `master`
4. Folder: `/ (root)`
5. Click en **Save**

El sitio estará disponible en: `https://0ariel02.github.io/norigami-el/`

### Servidor Local (Desarrollo)

```bash
# Opción 1: Python
cd norigami-web
python3 -m http.server 8000
# Acceder a http://localhost:8000

# Opción 2: Node.js (requiere http-server)
npx http-server -p 8000
```

### Netlify / Vercel

1. **Netlify Drop**: Arrastra la carpeta `norigami-web` a https://app.netlify.com/drop
2. **Vercel**: Conecta el repositorio para despliegue automático

## ✨ Características

- 🎨 **Diseño Responsive** - Funciona en móviles, tablets y desktop
- 🌓 **Tema Claro/Oscuro** - Los usuarios pueden cambiar el tema
- ⚡ **Animaciones Suaves** - Scroll animations y transiciones
- 📱 **Mobile-First** - Optimizado para dispositivos móviles
- 🎯 **SEO Friendly** - Meta tags y estructura semántica
- ♿ **Accesible** - Navegación por teclado y ARIA labels

## 🍱 Secciones del Sitio

1. **Hero** - Portada con imagen principal y logos
2. **Categorías** - Accesos rápidos al menú
3. **Menú** - Sushi, Tortas, Combos, Postres, etc.
4. **Nosotros** - Historia del restaurante
5. **Contacto** - Ubicación, horarios y mapa
6. **Footer** - Redes sociales y copyright

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Rojo | `#dc2626` | Primario, botones |
| Dorado | `#fbbf24` | Acentos, precios |
| Negro | `#000000` | Fondo (modo oscuro) |
| Blanco | `#ffffff` | Texto, fondo (modo claro) |

## 📞 Contacto

- **WhatsApp**: (33) 1211 9064
- **Email**: hola@norigami.mx
- **Ubicación**: Av. México 1234, Col. Americana, Guadalajara, Jalisco

## 🌐 Redes Sociales

- [Facebook](https://www.facebook.com/norigamisushi)
- [Instagram](https://www.instagram.com/norigami.sushi)
- [TikTok](https://www.tiktok.com/@norigamicocinajaponesa)

## 📝 Licencia

© 2024 Norigami. Todos los derechos reservados.

---

**Desarrollado con ❤️ para Norigami**
