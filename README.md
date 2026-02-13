# PhotoPack Manager

**App movil para gestión de packs fotográficos - 100% offline, sincronización en tiempo real, sin backend.**

Aplicacion web progresiva (PWA) desarrollada con React + TypeScript + Capacitor, diseñada para estudios fotográficos que necesitan gestionar packs de fotos de clientes con acceso completo sin conexión a internet.

---

## ✨ Características Principales

### 📦 Gestión de Packs
- Crear, editar y eliminar packs de fotos ilimitados
- Contador automático de fotos (personalizable entre 1-500 fotos por pack)
- Estados visuales: **Pendiente** vs **Realizado**
- Fecha de creación y fecha de finalización automática
- Indicadores visuales de progreso

### 📸 Gestión de Fotos
- Captura y subida de fotos (cámara o galería)
- Asociación automática a cliente
- Notas/descripción por foto
- Estados: pendiente de impresión o realizado
- Tap para ver info, botón de 3 puntitos para editar/eliminar
- Interfaz optimizada para tacto móvil

### 👥 Clientes
- Registro ilimitado de clientes
- Color distintivo por cliente
- Teléfono de contacto
- Visualización rápida en cada foto

### ⚙️ Configuración
- Nombre personalizado del estudio (en sidebar)
- Máximo de fotos por pack ajustable
- Tema oscuro/claro (persistente)
- Exportar/importar datos completos en JSON

### 🔌 Offline-First
- **100% funcional sin internet**: todos los datos se sincronizan en `localStorage`
- Estilos CSS generados localmente con Tailwind
- Cero dependencias de CDN
- App nativa Android (APK instalable)

---

## 🚀 Instalación Rápida

### Requisitos
- Node.js 18+
- Android SDK (solo si quieres compilar APK)
- Cable USB (para instalar en teléfono)

### Desarrollo Web (Desktop)

```bash
# Clonar repo
git clone https://github.com/chongo00/PhotoPack-Manager.git
cd PhotoPack-Manager

# Instalar dependencias
npm install

# Iniciar servidor dev (http://localhost:5173)
npm run dev

# Build de producción
npm run build
npm run preview
```

### Instalación en Teléfono Android

```bash
# Requiere:
# - C:\Android SDK configurado
# - Teléfono conectado por USB
# - Depuración USB activada

# Ejecutar script automático (Windows PowerShell)
.\build-android.ps1

# El script hará:
# 1. Build web
# 2. Compilar APK
# 3. Instalar en teléfono y abrir app
```

Para versiones futuras, simplemente ejecuta el script nuevamente.

---

## 📁 Estructura del Proyecto

```
PhotoPack-Manager/
├── src/
│   ├── components/      # Componentes reutilizables (Sidebar, etc)
│   ├── views/          # Pantallas principales (Dashboard, PackDetail, etc)
│   ├── App.tsx         # Componente raíz
│   ├── index.tsx       # Punto de entrada
│   ├── logger.ts       # Sistema de logging para móvil
│   └── types.ts        # Tipos TypeScript
├── android/            # Proyecto Capacitor Android
├── dist/              # Build de producción
├── index.html         # Template HTML
├── tailwind.config.cjs # Configuración Tailwind
├── vite.config.ts     # Configuración Vite
├── tsconfig.json      # Configuración TypeScript
├── capacitor.config.ts # Configuración Capacitor
└── README.md          # Este archivo
```

---

## 📱 Uso en Móvil

### Dashboard
- Ver todos los packs creados
- Crear nuevo pack con botón flotante
- Ver progreso de fotos y estado

### Detail Pack
- Ver fotos pendientes e impresas separadas
- Agregar fotos (cámara o galería)
- **Tap imagen** → muestra info (cliente, teléfono, descripción) + botón listo + 3 puntitos
- **3 puntitos** → editar nota o eliminar foto
- **Botón verde** → marcar como listo/recuperar pendiente

### Clientes
- Añadir clientes con nombre, teléfono y color distintivo
- Eliminar clientes
- Ver todos asignados a fotos

### Ajustes
- Cambiar máximo de fotos por pack
- Cambiar tema (claro/oscuro)
- Exportar datos completos a JSON
- Importar desde backup JSON
- Restablecer app (borra todo)

---

## 🛠️ Stack Técnico

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS (offline)
- **Build**: Vite 6
- **Mobile**: Capacitor + Android
- **Icons**: Lucide React
- **Storage**: localStorage (JSON serializado)
- **Persistencia**: Auto-save en cada cambio

---

## 💾 Datos y Privacidad

✅ **Todos los datos se guardan en el dispositivo**
- Sin servidor backend
- Sin conexión a internet requerida
- Sin rastreo ni cookies
- Acceso a fotos: Data URL (base64 en localStorage)

**Respaldo**: Exporta tu JSON regularmente para backup externo.

---

## 🔧 Desarrollo

### Scripts Disponibles

```bash
npm run dev      # Servidor dev con HMR
npm run build    # Build producción
npm run preview  # Preview local del build
```

### Debugging Móvil

Si necesitas ver errores en móvil (sin acceso a DevTools):
- El logger está integrado pero oculto
- Puedes mostrarlo buscando `logger.ts` y cambiar `display: 'none'` a `'flex'`

### Compilar Android Manualmente

```bash
# Build web
npm run build

# Copiar dist a assets
$assetsDir = "android\app\src\main\assets\public"
Copy-Item -Path "dist\*" -Destination $assetsDir -Recurse -Force

# Compilar APK
cd android
.\gradlew.bat assembleDebug --no-daemon

# Instalar
adb install -r "app\build\outputs\apk\debug\app-debug.apk"
adb shell am start -n com.photopack.manager/.MainActivity
```

---

## 📦 Distribución

El APK está optimizado para distribución:
- Tamaño: ~15-20 MB
- Versión mínima Android: 6.0 (API 24)
- Target: Android 15+ (API 36)

Para producción:
- Cambiar modo en `build.gradle` a `release`
- Firmar APK con certificado
- Distribuir directamente o por store

---

## 🐛 Reporte de Errores

Si encuentras problemas:
1. Exporta tus datos desde Ajustes (para backup)
2. Abre un issue con:
   - Descripción del problema
   - Pasos para reproducir
   - Versión Android
   - Navegador (si es web)

---

## 📄 Licencia

MIT © 2024-2026 PhotoPack Manager

---

## 🚀 Roadmap

- [ ] Sincronización en nube opcional (Google Drive, OneDrive)
- [ ] Galería de vista previa mejorada
- [ ] Exportación a PDF con datos
- [ ] Búsqueda y filtrado avanzado
- [ ] Sincronización entre dispositivos via QR

---

## 📞 Soporte

Para preguntas o sugerencias, abre un issue en GitHub.

**¡Gracias por usar PhotoPack Manager! 📸**

