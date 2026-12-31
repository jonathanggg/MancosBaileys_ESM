# 🌱 MancosBaileys_ESM

<p align="center">
   Baileys v7 mejorado con correcciones para la subida de multimedia a canales (newsletter), además de soporte para mensajes interactivos, álbumes y tipos de mensaje adicionales.
   <br><br>
   <a href="https://nodejs.org">
      <img src="https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&labelColor=green&logoColor=white&style=for-the-badge"/>
   </a>
   <a href="#">
      <img src="https://img.shields.io/badge/ESM-only?logo=javascript&labelColor=yellow&logoColor=black&style=for-the-badge"/>
   </a>
   <a href="LICENSE">
      <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge"/>
   </a>
</p>

### ✨ Aspectos destacados

Este fork está diseñado para uso en producción, con enfoque en la claridad y la seguridad:

- 🚫 Sin ofuscación. Fácil de leer y auditar.
- 🚫 Sin comportamiento de auto-seguir canales (newsletter).

> [!IMPORTANT]
> **Atribución:** MancosBaileys_ESM es un fork basado en [`@itsliaaa/baileys`](https://github.com/itsliaaa/baileys) de Lia Wynn, que a su vez es un fork de [Baileys](https://github.com/WhiskeySockets/Baileys).
>
> **NO** somos los mantenedores originales de Baileys. Todo el crédito y respeto pertenece a:
>
> https://github.com/WhiskeySockets/Baileys
>
> **Hacer forks es totalmente aceptable. Eliminar la atribución, los créditos de los colaboradores o el historial de modificaciones no lo es.** Consulta la sección de [Créditos](#-créditos).

> [!NOTE]
> 📄 Este proyecto se mantiene con un alcance limitado y no pretende reemplazar a Baileys original.

### 📋 Tabla de contenidos
- [📋 Tabla de contenidos](#-tabla-de-contenidos)
- [✨ Aspectos destacados](#-aspectos-destacados)
- [🛠️ Ajustes internos](#%EF%B8%8F-ajustes-internos)
- [📨 Manejo de mensajes y compatibilidad](#-manejo-de-mensajes-y-compatibilidad)
- [🧩 Opciones adicionales de mensajes](#-opciones-adicionales-de-mensajes)
- [📥 Instalación](#-instalación)
   - [🧩 Importación (ESM y CJS)](#-importación-esm-y-cjs)
- [🌐 Conectarse a WhatsApp (paso rápido)](#-conectarse-a-whatsapp-paso-rápido)
   - [🔐 Estado de autenticación](#-estado-de-autenticación)
- [🗄️ Implementar un almacén de datos](#%EF%B8%8F-implementar-un-almacén-de-datos)
- [🪪 Explicación de los ID de WhatsApp](#-explicación-de-los-id-de-whatsapp)
- [✉️ Enviar mensajes](#%EF%B8%8F-enviar-mensajes)
   - [🔠 Texto](#-texto)
   - [🔔 Mención](#-mención)
   - [😁 Reacción](#-reacción)
   - [📌 Fijar mensaje](#-fijar-mensaje)
   - [🔖 Conservar chat](#-conservar-chat)
   - [➡️ Reenviar mensaje](#%EF%B8%8F-reenviar-mensaje)
   - [👤 Contacto](#-contacto)
   - [📍 Ubicación](#-ubicación)
   - [🗓️ Evento](#%EF%B8%8F-evento)
   - [👥 Invitación a grupo](#-invitación-a-grupo)
   - [🛍️ Producto](#%EF%B8%8F-producto)
   - [📊 Encuesta](#-encuesta)
   - [💭 Respuesta de botón](#-respuesta-de-botón)
   - [✨ Respuesta enriquecida](#-respuesta-enriquecida)
   - [🧾 Mensaje con bloque de código](#-mensaje-con-bloque-de-código)
   - [🌏 Mensaje con entidades en línea](#-mensaje-con-entidades-en-línea)
   - [📋 Mensaje con tabla](#-mensaje-con-tabla)
   - [🎞️ Mención en estado](#%EF%B8%8F-mención-en-estado)
- [📁 Enviar mensajes multimedia](#-enviar-mensajes-multimedia)
   - [🖼️ Imagen](#%EF%B8%8F-imagen)
   - [🎥 Video](#-video)
   - [📃 Sticker](#-sticker)
   - [💽 Audio](#-audio)
   - [🗂️ Documento](#%EF%B8%8F-documento)
   - [🖼️ Álbum (imagen y video)](#%EF%B8%8F-álbum-imagen-y-video)
   - [📦 Paquete de stickers](#-paquete-de-stickers)
- [👉🏻 Enviar mensajes interactivos](#-enviar-mensajes-interactivos)
   - [🔘 Botones](#-botones)
   - [📋 Lista](#-lista)
   - [🗄️ Interactivo](#%EF%B8%8F-interactivo)
   - [🫙 Plantilla hidratada](#-plantilla-hidratada)
- [💳 Enviar mensajes de pago](#-enviar-mensajes-de-pago)
   - [➕ Invitación de pago](#-invitación-de-pago)
   - [🧾 Factura](#-factura)
   - [🛍️ Pedido](#%EF%B8%8F-pedido)
   - [💳 Solicitud de pago](#-solicitud-de-pago)
- [👁️ Otras opciones de mensajes](#%EF%B8%8F-otras-opciones-de-mensajes)
   - [🤖 Icono de IA](#-icono-de-ia)
   - [🕒 Efímero](#-efímero)
   - [📰 Respuesta de anuncio externo](#-respuesta-de-anuncio-externo)
   - [🧑‍🧑‍🧒 Estado de grupo](#%E2%80%8D%E2%80%8D-estado-de-grupo)
   - [🐱 Sticker Lottie](#-sticker-lottie)
   - [🧩 Raw](#-raw)
   - [🏷️ Etiqueta de servicio meta seguro](#%EF%B8%8F-etiqueta-de-servicio-meta-seguro)
   - [📑 Spoiler](#-spoiler)
   - [👁️ Ver una vez](#%EF%B8%8F-ver-una-vez)
   - [👁️ Ver una vez V2](#%EF%B8%8F-ver-una-vez-v2)
   - [👁️ Extensión de ver una vez V2](#%EF%B8%8F-extensión-de-ver-una-vez-v2)
- [♻️ Modificar mensajes](#%EF%B8%8F-modificar-mensajes)
   - [🗑️ Eliminar mensajes](#%EF%B8%8F-eliminar-mensajes)
   - [✏️ Editar mensajes](#%EF%B8%8F-editar-mensajes)
- [🧰 Contenido adicional](#-contenido-adicional)
   - [🏷️ Buscar ID de usuario (JID|PN/LID)](#%EF%B8%8F-buscar-id-de-usuario-jidpnlid)
   - [🔑 Solicitar código de vinculación personalizado](#-solicitar-código-de-vinculación-personalizado)
   - [🖼️ Procesamiento de imágenes](#%EF%B8%8F-procesamiento-de-imágenes)
   - [📣 Gestión de canales (newsletter)](#-gestión-de-canales-newsletter)
   - [👥 Gestión de grupos](#-gestión-de-grupos)
   - [👥 Gestión de comunidades](#-gestión-de-comunidades)
   - [👤 Gestión de perfil](#-gestión-de-perfil)
   - [🛒 Gestión de negocio](#-gestión-de-negocio)
   - [🔐 Gestión de privacidad](#-gestión-de-privacidad)
   - [📡 Eventos](#-eventos)
- [📦 Base del fork](#-base-del-fork)
- [📣 Créditos](#-créditos)

### 🛠️ Ajustes internos
- 🖼️ Se corrigió un problema que impedía enviar multimedia a canales (newsletter) debido a un fallo del repositorio original.
- 📁 Se reintrodujo [`makeInMemoryStore`](#%EF%B8%8F-implementar-un-almacén-de-datos) con una adaptación mínima a ESM y pequeños ajustes para Baileys v7.
- 📦 Se cambió la ejecución de FFmpeg de `exec` a `spawn` para un manejo de procesos más seguro.
- 🗃️ Se agregó [`@napi-rs/image`](https://www.npmjs.com/package/@napi-rs/image) como backend de procesamiento de imágenes compatible en [`getImageProcessingLibrary()`](#%EF%B8%8F-procesamiento-de-imágenes), ofreciendo un equilibrio entre rendimiento y compatibilidad.

### 📨 Manejo de mensajes y compatibilidad
- 📩 Soporte ampliado para mensajes de tipo:
   - 🖼️ [Mensaje de álbum](#%EF%B8%8F-álbum-imagen-y-video)
   - 👤 [Mensaje de estado de grupo](#%E2%80%8D%E2%80%8D-estado-de-grupo)
   - 👉🏻 [Mensaje interactivo](#-enviar-mensajes-interactivos) (botones, listas, native flows, plantillas, carruseles).
   - 🎞️ [Mensaje de mención en estado](#%EF%B8%8F-mención-en-estado)
   - 📦 [Mensaje de paquete de stickers](#-paquete-de-stickers)
   - ✨ [Mensaje de respuesta enriquecida](#-respuesta-enriquecida) **[NUEVO]**
   - 🧾 [Mensaje con bloques de código](#-mensaje-con-bloque-de-código) **[NUEVO]**
   - [🌏 Mensaje con entidades en línea](#-mensaje-con-entidades-en-línea) **[NUEVO]**
   - 📋 [Mensaje con tabla](#-mensaje-con-tabla) **[NUEVO]**
   - 💳 [Mensajes relacionados con pagos](#-enviar-mensajes-de-pago) (solicitudes de pago, invitaciones, pedidos, facturas).
- 📰 Se simplificó el envío de mensajes con miniatura de anuncio mediante [`externalAdReply`](#-respuesta-de-anuncio-externo), sin necesidad de armar `contextInfo` manualmente.
- 💭 Se agregó soporte para citar mensajes dentro de canales (newsletter). **[NUEVO]**
- 🎀 Se agregó soporte para [iconos personalizados en botones](#%EF%B8%8F-interactivo). **[NUEVO]**

### 🧩 Opciones adicionales de mensajes
- 👁️ Se agregaron banderas booleanas opcionales para el manejo de mensajes:  
   - 🤖 [`ai`](#-icono-de-ia) - Icono de IA en el mensaje
   - 📣 [`mentionAll`](#-mención) - Menciona a todos los participantes del grupo sin necesidad de sus JID en `mentions` o `mentionedJid` **[NUEVO]**
   - 🔧 [`ephemeral`](#-efímero), [`groupStatus`](#%E2%80%8D%E2%80%8D-estado-de-grupo), [`isLottie`](#-sticker-lottie), [`spoiler`](#-spoiler), [`viewOnce`](#%EF%B8%8F-ver-una-vez), [`viewOnceV2`](#%EF%B8%8F-ver-una-vez-v2), [`viewOnceV2Extension`](#%EF%B8%8F-extensión-de-ver-una-vez-v2), [`interactiveAsTemplate`](#%EF%B8%8F-interactivo) - Envoltorios de mensaje
   - 🔒 [`secureMetaServiceLabel`](#%EF%B8%8F-etiqueta-de-servicio-meta-seguro) - Etiqueta de servicio meta seguro en el mensaje **[NUEVO]**
   - 📄 [`raw`](#-raw) - Arma tu mensaje manualmente **(NO USAR PARA EXPLOTACIÓN)**

### 📥 Instalación

- 📄 Mediante `package.json`

```json
# GitHub
"dependencies": {
   "MancosBaileys_ESM": "github:jonathanggg/MancosBaileys_ESM"
}
```

- ⌨️ Mediante terminal

```bash
# GitHub
npm i github:jonathanggg/MancosBaileys_ESM
```

#### 🧩 Importación (ESM y CJS)

```javascript
// --- ESM
import { makeWASocket } from 'MancosBaileys_ESM'

// --- CJS
const { makeWASocket } = require('MancosBaileys_ESM')
```

### 🌐 Conectarse a WhatsApp (paso rápido)

```javascript
import { makeWASocket, delay, DisconnectReason, useMultiFileAuthState } from 'MancosBaileys_ESM'
import { Boom } from '@hapi/boom'
import pino from 'pino'

// --- Conectar con código de vinculación
const myPhoneNumber = '6288888888888'

const logger = pino({ level: 'silent' })

const connectToWhatsApp = async () => {
   const { state, saveCreds } = await useMultiFileAuthState('session')
    
   const sock = makeWASocket({
      logger,
      auth: state
   })

   sock.ev.on('creds.update', saveCreds)

   sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect } = update
      if (connection === 'connecting' && !sock.authState.creds.registered) {
         await delay(1500)
         const code = await sock.requestPairingCode(myPhoneNumber)
         console.log('🔗 Código de vinculación', ':', code)
      }
      else if (connection === 'close') {
         const shouldReconnect = new Boom(lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut
         console.log('⚠️ Conexión cerrada por', lastDisconnect.error, ', reconectando ', shouldReconnect)
         if (shouldReconnect) {
            connectToWhatsApp()
         }
      }
      else if (connection === 'open') {
         console.log('✅ Conectado correctamente a WhatsApp')
      }
   })

   sock.ev.on('messages.upsert', async ({ messages }) => {
      for (const message of messages) {
         if (!message.message) continue

         console.log('🔔 Nuevo mensaje recibido', ':', message)
         await sock.sendMessage(message.key.remoteJid, {
            text: '👋🏻 Hola mundo'
         })
      }
   })
}

connectToWhatsApp()
```

#### 🔐 Estado de autenticación

> [!NOTE]
> Puedes usar los experimentales `useSingleFileAuthState` y `useSqliteAuthState` como alternativa a `useMultiFileAuthState`. Sin embargo, `useSingleFileAuthState` ya incluye un mecanismo interno de caché, por lo que no es necesario envolver `state.keys` con `makeCacheableSignalKeyStore`.

### 🗄️ Implementar un almacén de datos

> [!CAUTION]
> Recomiendo ampliamente construir tu propio almacén de datos, ya que mantener todo el historial de chats en memoria puede provocar un consumo excesivo de RAM.

```javascript
import { makeWASocket, makeInMemoryStore, delay, DisconnectReason, useMultiFileAuthState } from 'MancosBaileys_ESM'
import { Boom } from '@hapi/boom'
import pino from 'pino'

const myPhoneNumber = '6288888888888'

// --- Crea la ruta de tu almacén
const storePath = './store.json'

const logger = pino({ level: 'silent' })

const connectToWhatsApp = async () => {
   const { state, saveCreds } = await useMultiFileAuthState('session')
    
   const sock = makeWASocket({
      logger,
      auth: state
   })

   const store = makeInMemoryStore({
      logger,
      socket: sock
   })

   store.bind(sock.ev)

   sock.ev.on('creds.update', saveCreds)

   sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect } = update
      if (connection === 'connecting' && !sock.authState.creds.registered) {
         await delay(1500)
         const code = await sock.requestPairingCode(myPhoneNumber)
         console.log('🔗 Código de vinculación', ':', code)
      }
      else if (connection === 'close') {
         const shouldReconnect = new Boom(lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut
         console.log('⚠️ Conexión cerrada por', lastDisconnect.error, ', reconectando ', shouldReconnect)
         if (shouldReconnect) {
            connectToWhatsApp()
         }
      }
      else if (connection === 'open') {
         console.log('✅ Conectado correctamente a WhatsApp')
      }
   })

   sock.ev.on('chats.upsert', () => {
      console.log('✉️ Chats recibidos', store.chats.all())
   })

   sock.ev.on('contacts.upsert', () => {
      console.log('👥 Contactos recibidos', Object.values(store.contacts))
   })

   // --- Leer el almacén desde el archivo
   store.readFromFile(storePath)

   // --- Guardar el almacén cada 3 minutos
   setInterval(() => {
      store.writeToFile(storePath)
   }, 180000)
}

connectToWhatsApp()
```

### 🪪 Explicación de los ID de WhatsApp

`id` es el ID de WhatsApp, llamado también `jid` y `lid`, de la persona o grupo al que le envías el mensaje.
- Debe tener el formato `[código de país][número de teléfono]@s.whatsapp.net`
   - Ejemplo para personas: `19999999999@s.whatsapp.net` y `12699999999@lid`.
   - Para grupos, debe tener el formato `123456789-123345@g.us`.
- Para Meta AI, es `11111111111@bot`.
- Para listas de difusión, es `[marca de tiempo de creación]@broadcast`.
- Para estados, el ID es `status@broadcast`.

### ✉️ Enviar mensajes

> [!NOTE]
> Puedes obtener el `jid` desde `message.key.remoteJid` en el primer ejemplo.

#### 🔠 Texto

```javascript
// --- Enviar un mensaje de texto normal
sock.sendMessage(jid, {
   text: '👋🏻 Hola'
}, {
   quoted: message
})

// --- Enviar un mensaje de texto con vista previa de enlace
const urlA = 'https://www.npmjs.com/package/MancosBaileys_ESM'

sock.sendMessage(jid, {
   text: urlA + ' 👆🏻 ¡Échale un vistazo!',
   linkPreview: {
      'matched-text': urlA,
      title: '🌱 MancosBaileys_ESM',
      description: 'Fork de Baileys',
      previewType: 0, // --- Usa 1 para reproducción de video en la vista previa del enlace
      jpegThumbnail: fs.readFileSync('./ruta/a/imagen.jpg')
   }
})

// --- Enviar un mensaje de texto con vista previa de enlace grande y favicon
import { prepareWAMessageMedia } from 'MancosBaileys_ESM'

const urlB = 'https://www.npmjs.com/package/MancosBaileys_ESM#readme'

const { imageMessage: image } = await prepareWAMessageMedia({
   image: {
      url: './ruta/a/imagen.jpg'
   }
}, {
   upload: sock.waUploadToServer,
   mediaTypeOverride: 'thumbnail-link'
})

// --- Define el tamaño de visualización de la miniatura
image.height = 720
image.width = 480

sock.sendMessage(jid, {
   text: urlB + ' 👆🏻 ¡Échale un vistazo!',
   linkPreview: {
      'matched-text': urlB,
      title: '🌱 MancosBaileys_ESM',
      description: 'Fork de Baileys',
      previewType: 0,
      jpegThumbnail: fs.readFileSync('./ruta/a/imagen.jpg'),
      highQualityThumbnail: image,
      linkPreviewMetadata: {
         linkMediaDuration: 0, // --- Duración en segundos (para contenido de video/audio)
         socialMediaPostType: 1, // --- Enum: 0 = NONE, 1 = REEL, 2 = LIVE_VIDEO, 3 = LONG_VIDEO, 4 = SINGLE_IMAGE, 5 = CAROUSEL
      } // --- Metadatos adicionales para la vista previa de enlace grande
   },
   favicon: {
      url: './ruta/a/icono-pequeno.ico'
   }
})
```

#### 🔔 Mención

```javascript
// --- Mención normal
sock.sendMessage(jid, {
   text: '👋🏻 Hola @628123456789',
   mentions: ['628123456789@s.whatsapp.net']
}, {
   quoted: message
})

// --- Mencionar a todos
sock.sendMessage(jid, {
   text: '👋🏻 Hola @all',
   mentionAll: true
}, {
   quoted: message
})
```

#### 😁 Reacción

```javascript
sock.sendMessage(jid, {
   react: {
      key: message.key,
      text: '✨'
   }
})
```

#### 📌 Fijar mensaje

```javascript
sock.sendMessage(jid, {
   pin: message.key,
   time: 86400, // --- Define el valor en segundos: 86400 (1d), 604800 (7d) o 2592000 (30d)
   type: 1 // --- O 2 para quitar
})
```

#### 🔖 Conservar chat

> [!NOTE]
> Conservar chat solo se puede usar en chats o grupos con mensajes temporales activados.

```javascript
sock.sendMessage(jid, {
   keep: message.key,
   type: 1 // --- O 2 para quitar
})
```

#### ➡️ Reenviar mensaje

```javascript
sock.sendMessage(jid, {
   forward: message,
   force: true // --- Opcional
})
```

#### 👤 Contacto

```javascript
const vcard = 'BEGIN:VCARD\n'
            + 'VERSION:3.0\n'
            + 'FN:Lia Wynn\n'
            + 'ORG:Mesera;\n'
            + 'TEL;type=CELL;type=VOICE;waid=628123456789:+62 8123 4567 89\n'
            + 'END:VCARD'

sock.sendMessage(jid, {
   contacts: {
      displayName: 'Lia Wynn',
      contacts: [
         { vcard }
      ]
   }
}, {
   quoted: message
})
```

#### 📍 Ubicación

```javascript
sock.sendMessage(jid, {
   location: {
      degreesLatitude: 24.121231,
      degreesLongitude: 55.1121221,
      name: '👋🏻 Estoy aquí'
   }
}, {
   quoted: message
})
```

#### 🗓️ Evento

```javascript
sock.sendMessage(jid, {
   event: {
      name: '🎶 Fiesta de Convivencia',
      description: 'La Fiesta de Convivencia es una reunión divertida e informal para conectar, charlar y crear nuevas relaciones dentro de la comunidad.',
      call: 'audio', // --- O "video", este campo es opcional
      startDate: new Date(Date.now() + 3600000),
      endDate: new Date(Date.now() + 28800000),
      isCancelled: false, // --- Opcional
      isScheduleCall: false, // --- Opcional
      extraGuestsAllowed: false, // --- Opcional
      location: {
         name: 'Yakarta',
         degreesLatitude: -6.2,
         degreesLongitude: 106.8
      }
   }
}, {
   quoted: message
})
```

#### 👥 Invitación a grupo

```javascript
const inviteCode = groupUrl
   .split('chat.whatsapp.com/')[1]
   ?.split('?')[0]

const groupJid = '1201111111111@g.us'
const groupName = 'MancosBaileys_ESM'

sock.sendMessage(jid, {
   groupInvite: {
      inviteCode,
      inviteExpiration: Date.now() + 86400000,
      text: '👋🏻 Hola, te invitamos a unirte a nuestro grupo.',
      jid: groupJid,
      subject: groupName,
   }
}, {
   quoted: message
})
```

#### 🛍️ Producto

```javascript
import { randomUUID } from 'crypto'

sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   body: '👋🏻 ¡Mira mi producto aquí!',
   footer: 'MancosBaileys_ESM',
   product: {
      currencyCode: 'IDR',
      description: '🛍️ ¡Producto interesante!',
      priceAmount1000: 70_000_000,
      productId: randomUUID(),
      productImageCount: 1,
      salePriceAmount1000: 65_000_000,
      signedUrl: 'https://www.npmjs.com/package/MancosBaileys_ESM',
      title: '📦 Starseed (Premium)',
      url: 'https://www.npmjs.com/package/MancosBaileys_ESM'
   },
   businessOwnerJid: '0@s.whatsapp.net'
})
```

#### 📊 Encuesta

```javascript
// --- Mensaje de encuesta normal
sock.sendMessage(jid, {
   poll: {
      name: '🔥 Hora de votar',
      values: ['Sí', 'No'],
      selectableCount: 1,
      toAnnouncementGroup: false,
      endDate: new Date(Date.now() + 28800000), // --- Opcional
      hideVoter: false, // --- Opcional
      canAddOption: false // --- Opcional
   }
}, {
   quoted: message
})

// --- Quiz (solo para canales/newsletter)
sock.sendMessage('1211111111111@newsletter', {
   poll: {
      name: '🔥 Quiz',
      values: ['Sí', 'No'],
      correctAnswer: 'Sí',
      pollType: 1
   }
}, {
   quoted: message
})

// --- Resultado de encuesta
sock.sendMessage(jid, {
   pollResult: {
      name: '📝 Resultado de la encuesta',
      votes: [{
         name: 'Bien',
         voteCount: 10
      }, {
         name: 'Meh',
         voteCount: 2
      }],
      pollType: 0 // O 1 para quiz
   }
}, {
   quoted: message
})

// --- Actualización de encuesta
sock.sendMessage(jid, {
   pollUpdate: {
      metadata: {},
      key: message.key,
      vote: {
         enclv: /* <Buffer> */,
         encPayload: /* <Buffer> */
      }
   }
}, {
   quoted: message
})
```

#### 💭 Respuesta de botón

```javascript
// --- Usando buttonsResponseMessage
sock.sendMessage(jid, {
   type: 'plain',
   buttonReply: {
      id: '#Menu',
      displayText: '✨ Menú interesante'
   }
}, {
   quoted: message
})

// --- Usando interactiveResponseMessage
sock.sendMessage(jid, {
   flowReply: {
      format: 0,
      text: '💭 Respuesta',
      name: 'menu_options',
      paramsJson: JSON.stringify({
         id: '#Menu',
         description: '✨ Menú interesante'
      })
   }
}, {
   quoted: message
})

// --- Usando listResponseMessage
sock.sendMessage(jid, {
   listReply: {
      title: '📄 Ver más',
      description: '✨ Menú interesante',
      id: '#Menu'
   }
}, {
   quoted: message
})

// --- Usando templateButtonReplyMessage
sock.sendMessage(jid, {
   type: 'template',
   buttonReply: {
      id: '#Menu',
      displayText: '✨ Menú interesante',
      index: 1
   }
}, {
   quoted: message
})
```

#### ✨ Respuesta enriquecida

> [!NOTE]
> `richResponse[]` es una representación de [`submessages[]`](https://baileys.wiki/docs/api/namespaces/proto/interfaces/IAIRichResponseSubMessage) dentro de `richResponseMessage`.

> [!TIP]
> Todavía puedes usar directamente el campo original [`submessages[]`](https://baileys.wiki/docs/api/namespaces/proto/interfaces/IAIRichResponseSubMessage).
> El ejemplo de código de abajo es solo una implementación usando un helper, no una estructura obligatoria.

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Ejemplo de estructura RAW de submessages',
   richResponse: [{
      text: 'Ejemplo de uso',
   }, {
      language: 'javascript',
      code: [{
         highlightType: 0,
         codeContent: 'console.log("¡Hola, mundo!")'
      }]
   }, {
      text: 'Bastante simple, ¿verdad?\n'
   }, {
      text: 'Comparación entre Node.js, Bun y Deno',
   }, {
      title: 'Comparación de runtimes',
      table: [{
         isHeading: true,
         items: ['', 'Node.js', 'Bun', 'Deno']
      }, {
         isHeading: false,
         items: ['Motor', 'V8 (C++)', 'JavaScriptCore (C++)', 'V8 (C++)']
      }, {
         isHeading: false,
         items: ['Rendimiento', '4/5', '5/5', '4/5']
      }]
   }, {
      text: '¿Esto ayuda a aclarar las diferencias?'
   }]
})
```

> [!TIP]
> Puedes agregar resaltado de sintaxis fácilmente importando `tokenizeCode` directamente desde Baileys.

```javascript
import { tokenizeCode } from 'MancosBaileys_ESM'

const language = 'javascript'
const code = 'console.log("¡Hola, mundo!")'

sock.sendMessage(jid, {
   disclaimerText: 'Ejemplo de tokenización de bloque de código',
   richResponse: [{
      text: 'Ejemplo de uso',
   }, {
      language,
      code: tokenizeCode(code, language)
   }, {
      text: 'Bastante simple, ¿verdad?'
   }]
})
```

> 💡 Lenguajes soportados: `css`, `html`, `javascript`, `typescript`, `python`, `golang`, `rust`, `c`, `c#`, `c++`, `bash`, `bat`, `powershell`.

> También puedes usar estos bloques en `richResponse[]`, o directamente en `sendMessage`:

```javascript
sock.sendMessage(jid, {
   richResponse: [
      { inlineImage: 'https://.../foto.jpg', imageText: 'Texto de la imagen' },
      { inlineVideo: 'https://.../video.mp4' }, // --- o { url, duration, thumbnail }
      { text: 'La fórmula es:', latex: [{ latexExpression: 'E = mc^2', url: 'https://.../formula.png', width: 100, height: 100 }] },
      { items: [{ reelItem: { title: 'Reel', profileIconUrl: 'https://...', thumbnailUrl: 'https://...', videoUrl: 'https://...' } }] },
      { posts: [{ title: 'Post', username: 'usuario', profile: 'https://...', thumbnail: 'https://...', caption: 'Texto', likes: 10, url: 'https://...' }] },
      { products: [{ title: 'Producto', brand: 'Marca', price: '$4', salePrice: '$2', image: 'https://...', url: 'https://...' }] },
      { suggested: ['Opción 1', 'Opción 2'] }
   ]
})
```

#### 🧾 Mensaje con bloque de código

> [!NOTE]
> Esta función ya incluye un tokenizador integrado con `tokenizeCode`.

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Bloque de código',
   headerText: '## Ejemplo de uso',
   contentText: '---',
   code: 'console.log("¡Hola, mundo!")',
   language: 'javascript',
   footerText: 'Bastante simple, ¿verdad?'
})
```

#### 🌏 Mensaje con entidades en línea

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Entidades en línea',
   headerText: '## ¡Échale un vistazo!',
   contentText: '---',
   links: [{
      text: '1. Google',
      title: 'Motor de búsqueda popular',
      url: 'https://www.google.com/'
   }, {
      text: '2. YouTube',
      title: 'Plataforma de streaming popular',
      url: 'https://www.youtube.com/'
   }, {
      text: '3. Baileys modificado',
      title: 'Fork de Baileys',
      url: 'https://www.npmjs.com/package/MancosBaileys_ESM'
   }],
   footerText: '---'
})
```

#### 📋 Mensaje con tabla

```javascript
sock.sendMessage(jid, {
   disclaimerText: 'Tabla',
   headerText: '## Comparación entre Node.js, Bun y Deno',
   contentText: '---',
   title: 'Comparación de runtimes',
   table: [
      ['', 'Node.js', 'Bun', 'Deno'],
      ['Motor', 'V8 (C++)', 'JavaScriptCore (C++)', 'V8 (C++)'],
      ['Rendimiento', '4/5', '5/5', '4/5']
   ],
   noHeading: false, // --- Opcional
   footerText: '¿Esto ayuda a aclarar las diferencias?'
})
```

#### 🎞️ Mención en estado

```javascript
sock.sendMessage([jidA, jidB, jidC], {
   text: '¡Hola! 👋🏻'
})
```

### 📁 Enviar mensajes multimedia

> [!NOTE]
> Para mensajes multimedia, puedes pasar un `Buffer` directamente, o un objeto con `{ stream: Readable }` o `{ url: string }` (ruta de archivo local o URL HTTP/HTTPS).

#### 🖼️ Imagen

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '🔥 Excelente'
}, {
   quoted: message
})
```

#### 🎥 Video

```javascript
sock.sendMessage(jid, {
   video: {
      url: './ruta/a/video.mp4'
   },
   gifPlayback: false, // --- Pon true si quieres enviar el video como GIF
   ptv: false,  // --- Pon true si quieres enviar el video como PTV
   caption: '🔥 Excelente'
}, {
   quoted: message
})
```

#### 📃 Sticker

```javascript
sock.sendMessage(jid, {
   sticker: {
      url: './ruta/a/sticker.webp'
   }
}, {
   quoted: message
})
```

#### 💽 Audio

```javascript
sock.sendMessage(jid, {
   audio: {
      url: './ruta/a/audio.mp3'
   },
   ptt: false // --- Pon true si quieres enviar el audio como nota de voz
}, {
   quoted: message
})
```

#### 🗂️ Documento

```javascript
sock.sendMessage(jid, {
   document: {
      url: './ruta/a/documento.pdf'
   },
   mimetype: 'application/pdf',
   caption: '✨ ¡Mi trabajo!'
}, {
   quoted: message
})
```

#### 🖼️ Álbum (imagen y video)

```javascript
sock.sendMessage(jid, {
   album: [{
      image: {
         url: './ruta/a/imagen.jpg'
      },
      caption: '1.ª imagen'
   }, {
      video: {
         url: './ruta/a/video.mp4'
      },
      caption: '1.er video'
   }, {
      image: {
         url: './ruta/a/imagen.jpg'
      },
      caption: '2.ª imagen'
   }, {
      video: {
         url: './ruta/a/video.mp4'
      },
      caption: '2.º video'
   }]
}, {
   quoted: message
})
```

#### 📦 Paquete de stickers

> [!IMPORTANT]
> Si `sharp` o `@napi-rs/image` no están instalados, `cover` y `stickers` ya deben estar en formato WebP.

```javascript
sock.sendMessage(jid, {
   cover: {
      url: './ruta/a/imagen.webp'
   },
   stickers: [{
      data: {
         url: './ruta/a/imagen.webp'
      }
   }, {
      data: {
         url: './ruta/a/imagen.webp'
      }
   }, {
      data: {
         url: './ruta/a/imagen.webp'
      }
   }],
   name: '📦 Mi paquete de stickers',
   publisher: '🌟 Lia Wynn',
   description: 'MancosBaileys_ESM'
}, {
   quoted: message
})
```

### 👉🏻 Enviar mensajes interactivos

#### 🔘 Botones

```javascript
// --- Mensaje de botones normal
sock.sendMessage(jid, {
   text: '👆🏻 ¡Botones!',
   footer: 'MancosBaileys_ESM',
   buttons: [{
      text: '👋🏻 Registrarse',
      id: '#SignUp'
   }]
}, {
   quoted: message
})

// --- Botones con multimedia y Native Flow
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👆🏻 ¡Botones y Native Flow!',
   footer: 'MancosBaileys_ESM',
   buttons: [{
      text: '👋🏻 Calificar',
      id: '#Rating'
   }, {
      text: '📋 Seleccionar',
      sections: [{
         title: '✨ Sección 1',
         rows: [{
            header: '',
            title: '💭 Ingrediente secreto',
            description: '',
            id: '#SecretIngredient'
         }]
      }, {
         title: '✨ Sección 2',
         highlight_label: '🔥 Popular',
         rows: [{
            header: '',
            title: '🏷️ Cupón',
            description: '',
            id: '#CouponCode'
         }]
      }]
   }]
}, {
   quoted: message
})
```

#### 📋 Lista

> [!NOTE]
> Solo funciona en chat privado (`@s.whatsapp.net`).

```javascript
sock.sendMessage(jid, {
   text: '📋 ¡Lista!',
   footer: 'MancosBaileys_ESM',
   buttonText: '📋 Seleccionar',
   title: '👋🏻 Hola',
   sections: [{
      title: '🚀 Menú 1',
      rows: [{
         title: '✨ IA',
         description: '',
         rowId: '#AI'
      }]
   }, {
      title: '🌱 Menú 2',
      rows: [{
         title: '🔍 Buscar',
         description: '',
         rowId: '#Search'
      }]
   }]
}, {
   quoted: message
})
```

#### 🗄️ Interactivo

```javascript
// --- Native Flow
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '🗄️️ ¡Interactivo!',
   footer: 'MancosBaileys_ESM',
   optionText: '👉🏻 Seleccionar opciones', // --- Opcional, envuelve todo el native flow en una sola lista
   optionTitle: '📄 Seleccionar opciones', // --- Opcional
   offerText: '🏷️ ¡Cupón más reciente!', // --- Opcional, agrega una oferta al mensaje
   offerCode: 'MancosBaileys_ESM', // --- Opcional
   offerUrl: 'https://www.npmjs.com/package/MancosBaileys_ESM', // --- Opcional
   offerExpiration: Date.now() + 3_600_000, // --- Opcional
   nativeFlow: [{
      text: '👋🏻 Saludo',
      id: '#Greeting',
      icon: 'review' // --- Opcional
   }, {
      text: '📞 Llamar',
      call: '628123456789'
   }, {
      text: '📋 Copiar',
      copy: 'MancosBaileys_ESM'
   }, {
      text: '🌐 Fuente',
      url: 'https://www.npmjs.com/package/MancosBaileys_ESM',
      useWebview: true // --- Opcional
   }, {
      text: '📋 Seleccionar',
      sections: [{
         title: '✨ Sección 1',
         rows: [{
            header: '',
            title: '🏷️ Cupón',
            description: '',
            id: '#CouponCode'
         }]
      }, {
         title: '✨ Sección 2',
         highlight_label: '🔥 Popular',
         rows: [{
            header: '',
            title: '💭 Ingrediente secreto',
            description: '',
            id: '#SecretIngredient'
         }]
      }],
      icon: 'default' // --- Opcional
   }],
   interactiveAsTemplate: false, // --- Opcional, envuelve el mensaje interactivo en una plantilla
}, {
   quoted: message
})

// --- Carrusel y Native Flow
sock.sendMessage(jid, {
   text: '🗂️ ¡Interactivo con carrusel!',
   footer: 'MancosBaileys_ESM',
   cards: [{
      image: {
         url: './ruta/a/imagen.jpg'
      },
      caption: '🖼️ Imagen 1',
      footer: '🏷️️ Pinterest',
      nativeFlow: [{
         text: '🌐 Fuente',
         url: 'https://www.npmjs.com/package/MancosBaileys_ESM',
         useWebview: true
      }]
   }, {
      image: {
         url: './ruta/a/imagen.jpg'
      },
      caption: '🖼️ Imagen 2',
      footer: '🏷️ Pinterest',
      offerText: '🏷️ ¡Nuevo cupón!',
      offerCode: 'MancosBaileys_ESM',
      offerUrl: 'https://www.npmjs.com/package/MancosBaileys_ESM',
      offerExpiration: Date.now() + 3_600_000,
      nativeFlow: [{
         text: '🌐 Fuente',
         url: 'https://www.npmjs.com/package/MancosBaileys_ESM'
      }]
   }, {
      image: {
         url: './ruta/a/imagen.jpg'
      },
      caption: '🖼️ Imagen 3',
      footer: '🏷️ Pinterest',
      optionText: '👉🏻 Seleccionar opciones',
      optionTitle: '👉🏻 Seleccionar opciones',
      offerText: '🏷️ ¡Nuevo cupón!',
      offerCode: 'MancosBaileys_ESM',
      offerUrl: 'https://www.npmjs.com/package/MancosBaileys_ESM',
      offerExpiration: Date.now() + 3_600_000,
      nativeFlow: [{
         text: '🛒 Producto',
         id: '#Product',
         icon: 'default'
      }, {
         text: '🌐 Fuente',
         url: 'https://www.npmjs.com/package/MancosBaileys_ESM'
      }]
   }]
}, {
   quoted: message
})

// --- Native Flow con audio en el pie de página
sock.sendMessage(jid, {
   text: '🔈 ¡Música en el pie de página!',
   audioFooter: {
      url: './ruta/a/audio.mp3'
   }, // --- Como en otros métodos de subida multimedia, se soportan buffers y streams
   nativeFlow: [{
      text: '👍🏻 Bien, siguiente',
      id: '#Next',
      icon: 'review'
   }, {
      text: '👎🏻 Saltar',
      id: '#Skip',
      icon: 'default'
   }]
}, {
   quoted: message
})
```

#### 🫙 Plantilla hidratada

```javascript
sock.sendMessage(jid, {
   title: '👋🏻 Hola',
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '🫙 ¡Plantilla!',
   footer: 'MancosBaileys_ESM',
   templateButtons: [{
      text: '👉🏻 Toca aquí',
      id: '#Order'
   }, {
      text: '🌐 Fuente',
      url: 'https://www.npmjs.com/package/MancosBaileys_ESM'
   }, {
      text: '📞 Llamar',
      call: '628123456789'
   }]
}, {
   quoted: message
})
```

### 💳 Enviar mensajes de pago

#### ➕ Invitación de pago

```javascript
sock.sendMessage(jid, {
   paymentInviteServiceType: 3 // 1, 2 o 3
})
```

#### 🧾 Factura

> [!NOTE]
> Los mensajes de factura aún no están soportados.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   invoiceNote: '🏷️ Factura'
})
```

#### 🛍️ Pedido

```javascript
sock.sendMessage(chat, {
   orderText: '🛍️ Pedido',
   thumbnail: fs.readFileSync('./ruta/a/imagen.jpg') // --- Debe estar en formato buffer
}, {
   quoted: message
})
```

#### 💳 Solicitud de pago

```javascript
sock.sendMessage(jid, {
   text: '💳 Solicitud de pago',
   requestPaymentFrom: '0@s.whatsapp.net'
})
```

### 👁️ Otras opciones de mensajes

#### 🤖 Icono de IA

> [!NOTE]
> Solo funciona en chat privado (`@s.whatsapp.net`).

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '🤖 ¡Con icono de IA!',
   ai: true
}, {
   quoted: message
})
```

#### 🕒 Efímero

> [!NOTE]
> Envuelve el mensaje en `ephemeralMessage`.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👁️ Efímero',
   ephemeral: true
})
```

#### 📰 Respuesta de anuncio externo

> [!NOTE]
> Agrega una miniatura de anuncio a los mensajes (puede no mostrarse en algunas versiones de WhatsApp).

```javascript
sock.sendMessage(jid, {
   text: '📰 Respuesta de anuncio externo',
   externalAdReply: {
      title: '📝 ¿Sabías que...?',
      body: '❓ No lo sé',
      thumbnail: fs.readFileSync('./ruta/a/imagen.jpg'), // --- Debe estar en formato buffer
      largeThumbnail: false, // --- O true para una miniatura más grande
      url: 'https://www.npmjs.com/package/MancosBaileys_ESM' // --- Opcional, usado para el caché interno de miniaturas de WhatsApp y la URL directa
   }
}, {
   quoted: message
})
```

#### 🧑‍🧑‍🧒 Estado de grupo

> [!NOTE]
> Solo funciona en chat de grupo (`@g.us`).

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👥 ¡Estado de grupo!',
   groupStatus: true
})
```

#### 🐱 Sticker Lottie

> [!NOTE]
> Envuelve el mensaje en `lottieStickerMessage`.

```javascript
sock.sendMessage(jid, {
   sticker: {
      url: './ruta/a/sticker.webp'
   },
   isLottie: true
})
```

#### 🧩 Raw

```javascript
sock.sendMessage(jid, {
   extendedTextMessage: {
      text: '📃 Construido manualmente desde cero usando la estructura proto raw de WhatsApp',
      contextInfo: {
         externalAdReply: {
            title: 'MancosBaileys_ESM',
            thumbnail: fs.readFileSync('./ruta/a/imagen.jpg'),
            sourceApp: 'whatsapp',
            showAdAttribution: true,
            mediaType: 1
         }
      }
   },
   raw: true
}, {
   quoted: message
})
```

#### 🏷️ Etiqueta de servicio meta seguro

```javascript
sock.sendMessage(jid, {
   text: '🏷️ ¡Solo una etiqueta!',
   secureMetaServiceLabel: true
})
```

#### 📑 Spoiler

> [!NOTE]
> Envuelve el mensaje en `spoilerMessage`.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '❔ Spoiler',
   spoiler: true
})
```

#### 👁️ Ver una vez

> [!NOTE]
> Envuelve el mensaje en `viewOnceMessage`.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👁️ Ver una vez',
   viewOnce: true
})
```

#### 👁️ Ver una vez V2

> [!NOTE]
> Envuelve el mensaje en `viewOnceMessageV2`.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👁️ Ver una vez V2',
   viewOnceV2: true
})
```

#### 👁️ Extensión de ver una vez V2

> [!NOTE]
> Envuelve el mensaje en `viewOnceMessageV2Extension`.

```javascript
sock.sendMessage(jid, {
   image: {
      url: './ruta/a/imagen.jpg'
   },
   caption: '👁️ Extensión de ver una vez V2',
   viewOnceV2Extension: true
})
```

### ♻️ Modificar mensajes

#### 🗑️ Eliminar mensajes

```javascript
sock.sendMessage(jid, {
   delete: message.key
})
```

#### ✏️ Editar mensajes

```javascript
// --- Editar texto plano
sock.sendMessage(jid, {
   text: '✨ Quise decir, ¡genial!',
   edit: message.key
})

// --- Editar el pie de foto de mensajes multimedia
sock.sendMessage(jid, {
   caption: '✨ Quise decir, ¡aquí está la imagen!',
   edit: message.key
})
```

### 🧰 Contenido adicional

#### 🏷️ Buscar ID de usuario (JID|PN/LID)

> [!NOTE]
> El ID debe contener solo números (sin +, () ni -) y debe incluir el código de país con el formato de ID de WhatsApp.

```javascript
// --- PN (Número de teléfono)
const phoneNumber = '6281111111111@s.whatsapp.net'

const ids = await sock.findUserId(phoneNumber)

console.log('🏷️ ID de usuario obtenido', ':', ids)

// --- LID (Identificador local)
const lid = '43411111111111@lid'

const ids = await sock.findUserId(lid)

console.log('🏷️ ID de usuario obtenido', ':', ids)

// --- Salida
// {
//    phoneNumber: '6281111111111@s.whatsapp.net',
//    lid: '43411111111111@lid'
// }
// --- Salida cuando falla
// {
//    phoneNumber: '6281111111111@s.whatsapp.net',
//    lid: undefined
// }
// --- La salida tiene la misma forma sin importar el tipo de entrada
```

#### 🔑 Solicitar código de vinculación personalizado

> [!NOTE]
> El número de teléfono debe contener solo números (sin +, () ni -) y debe incluir el código de país.

```javascript
const phoneNumber = '6281111111111'
const customPairingCode = 'STARFALL'

await sock.requestPairingCode(phoneNumber, customPairingCode)

console.log('🔗 Código de vinculación', ':', customPairingCode)
```

#### 🖼️ Procesamiento de imágenes

> [!NOTE]
> Usa automáticamente la librería de procesamiento de imágenes disponible: `sharp`, `@napi-rs/image` o `jimp`.

```javascript
import { getImageProcessingLibrary } from 'MancosBaileys_ESM'
import { readFile } from 'fs/promises'

const lib = await getImageProcessingLibrary()

const bufferOrFilePath = './ruta/a/imagen.jpg'
const width = 512

let output

// --- Si sharp está instalado
if (lib.sharp?.default) {
   const img = lib.sharp.default(bufferOrFilePath)

   output = await img.resize(width)
      .jpeg({ quality: 80 })
      .toBuffer()
}

// --- Si @napi-rs/image está instalado
else if (lib.image?.Transformer) {
   // --- Debe estar en formato buffer
   const inputBuffer = Buffer.isBuffer(bufferOrFilePath)
      ? bufferOrFilePath
      : await readFile(bufferOrFilePath)

   const img = new lib.image.Transformer(inputBuffer)

   output = await img.resize(width, undefined, 0)
      .jpeg(50)
}

// --- Si jimp está instalado
else if (lib.jimp?.Jimp) {
   const img = await lib.jimp.Jimp.read(bufferOrFilePath)

   output = await img
      .resize({ w: width, mode: lib.jimp.ResizeStrategy.BILINEAR })
      .getBuffer('image/jpeg', { quality: 50 })
}

// --- Alternativa
else {
   throw new Error('No hay procesamiento de imágenes disponible')
}

console.log('✅ ¡Proceso completado!')
console.dir(output, { depth: null })
```

#### 📣 Gestión de canales (newsletter)

```javascript
// --- Crear uno nuevo
sock.newsletterCreate('MancosBaileys_ESM', '📣 Novedades cada semana')

// --- Obtener información
const metadata = sock.newsletterMetadata('1231111111111@newsletter')
console.dir(metadata, { depth: null })

// --- Obtener cantidad de suscriptores
const subscribers = await sock.newsletterSubscribers('1231111111111@newsletter')
console.dir(subscribers, { depth: null })

// --- Seguir y dejar de seguir
sock.newsletterFollow('1231111111111@newsletter')
sock.newsletterUnfollow('1231111111111@newsletter')

// --- Silenciar y activar sonido
sock.newsletterMute('1231111111111@newsletter')
sock.newsletterUnmute('1231111111111@newsletter')

// --- Quitar admin
sock.newsletterDemote('1231111111111@newsletter', '6281111111111@s.whatsapp.net')

// --- Cambiar propietario
sock.newsletterChangeOwner('1231111111111@newsletter', '6281111111111@s.whatsapp.net')

// --- Actualizar canal
sock.newsletterUpdate('1231111111111@newsletter', { name: 'MancosBaileys_ESM' })

// --- Cambiar nombre
sock.newsletterUpdateName('1231111111111@newsletter', '📦 MancosBaileys_ESM')

// --- Cambiar descripción
sock.newsletterUpdateDescription('1231111111111@newsletter', '📣 Novedades cada semana')

// --- Cambiar foto
sock.newsletterUpdatePicture('1231111111111@newsletter', {
   url: 'ruta/a/imagen.jpg'
})

// --- Quitar foto
sock.newsletterRemovePicture('1231111111111@newsletter')

// --- Reaccionar a un mensaje
sock.newsletterReactMessage('1231111111111@newsletter', '100', '💛')

// --- Obtener cantidad de admins
const count = await sock.newsletterAdminCount('1231111111111@newsletter')

// --- Obtener todos los canales suscritos
const newsletters = await sock.newsletterSubscribed()
console.dir(newsletters, { depth: null })

// --- Obtener mensajes del canal
const messages = sock.newsletterFetchMessages('jid', '1231111111111@newsletter', 50, 0, 0)
console.dir(messages, { depth: null })

// --- Eliminar canal
sock.newsletterDelete('1231111111111@newsletter')
```

#### 👥 Gestión de grupos

```javascript
// --- Crear uno nuevo y agregar participantes usando sus JID
const group = sock.groupCreate('MancosBaileys_ESM', ['628123456789@s.whatsapp.net'])
console.dir(group, { depth: null })

// --- Obtener información
const metadata = await sock.groupMetadata(jid)
console.dir(metadata, { depth: null })

// --- Obtener código de invitación del grupo
const inviteCode = await sock.groupInviteCode(jid)
console.dir(inviteCode, { depth: null })


// --- Revocar enlace de invitación
sock.groupRevokeInvite(jid)

// --- Aceptar invitación a grupo
sock.groupAcceptInvite(inviteCode)

// --- Salir del grupo
sock.groupLeave(jid)

// --- Agregar participantes
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'add')

// --- Eliminar participantes
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'remove')

// --- Promover a admin
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'promote')

// --- Quitar admin
sock.groupParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'demote')

// --- Aceptar solicitudes de ingreso
sock.groupRequestParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'approve')

// --- Cambiar nombre
sock.groupUpdateSubject(jid, '📦 MancosBaileys_ESM')

// --- Cambiar descripción
sock.groupUpdateDescription(jid, 'Descripción actualizada')

// --- Cambiar foto
sock.updateProfilePicture(jid, {
   url: 'ruta/a/imagen.jpg'
})

// --- Quitar foto
sock.removeProfilePicture(jid)

// --- Solo admins pueden escribir en el grupo
sock.groupSettingUpdate(jid, 'announcement')

// --- Todos pueden escribir en el grupo
sock.groupSettingUpdate(jid, 'not_announcement')

// --- Solo admins pueden editar la info del grupo
sock.groupSettingUpdate(jid, 'locked')

// --- Todos los participantes pueden editar la info del grupo
sock.groupSettingUpdate(jid, 'unlocked')

// --- Solo admins pueden agregar participantes
sock.groupMemberAddMode(jid, 'admin_add')

// --- Todos los participantes pueden agregar participantes
sock.groupMemberAddMode(jid, 'all_member_add')

// --- Activar o desactivar mensajes temporales en formato de segundos
sock.groupToggleEphemeral(jid, 86400)

// --- Desactivar mensajes temporales
sock.groupToggleEphemeral(jid, 0)

// --- Activar o desactivar el modo de aprobación de ingreso
sock.groupJoinApprovalMode(jid, 'on')
sock.groupJoinApprovalMode(jid, 'off')

// --- Obtener los metadatos de todos los grupos
const groups = await sock.groupFetchAllParticipating()
console.dir(groups, { depth: null })

// --- Obtener solicitudes de ingreso pendientes
const requests = await sock.groupRequestParticipantsList(jid)
console.dir(requests, { depth: null })

// --- Obtener información del grupo desde un enlace
const group = await sock.groupGetInviteInfo('ABC123456789')
console.log('👥 Información del grupo obtenida desde el código de invitación', ':', group)

// --- Actualizar la etiqueta de miembro del bot
sock.updateMemberLabel(jid, 'MancosBaileys_ESM')
```

#### 👥 Gestión de comunidades

```javascript
// --- Crear una nueva y agregar descripción
const community = await sock.communityCreate('MancosBaileys_ESM', '📣 Novedades cada semana')
console.dir(community, { depth: null })

// --- Crear un subgrupo de la comunidad y agregar participantes usando sus JID
const group = await sock.communityCreateGroup('📢 Anuncios', ['628123456789@s.whatsapp.net'], communityJid)

// --- Vincular un grupo existente
sock.communityLinkGroup(groupJid, communityJid)

// --- Desvincular un grupo existente
sock.communityUnlinkGroup(groupJid, communityJid)

// --- Obtener información
const metadata = await sock.communityMetadata(jid)
console.dir(metadata, { depth: null })

// --- Obtener código de invitación de la comunidad
const inviteCode = await sock.communityInviteCode(jid)
console.dir(inviteCode, { depth: null })

// --- Revocar enlace de invitación
sock.communityRevokeInvite(jid)

// --- Aceptar invitación a comunidad
sock.communityAcceptInvite(inviteCode)

// --- Salir de la comunidad
sock.communityLeave(jid)

// --- Aceptar solicitudes de ingreso
sock.communityRequestParticipantsUpdate(jid, ['628123456789@s.whatsapp.net'], 'approve')

// --- Cambiar nombre
sock.communityUpdateSubject(jid, '📦 MancosBaileys_ESM')

// --- Cambiar descripción
sock.communityUpdateDescription(jid, 'Descripción actualizada')

// --- Solo admins pueden escribir en la comunidad
sock.communitySettingUpdate(jid, 'announcement')

// --- Todos pueden escribir en la comunidad
sock.communitySettingUpdate(jid, 'not_announcement')

// --- Solo admins pueden editar la info de la comunidad
sock.communitySettingUpdate(jid, 'locked')

// --- Todos los participantes pueden editar la info de la comunidad
sock.communitySettingUpdate(jid, 'unlocked')

// --- Solo admins pueden agregar participantes
sock.communityMemberAddMode(jid, 'admin_add')

// --- Todos los participantes pueden agregar participantes
sock.communityMemberAddMode(jid, 'all_member_add')

// --- Activar o desactivar mensajes temporales en formato de segundos
sock.communityToggleEphemeral(jid, 86400)

// --- Desactivar mensajes temporales
sock.communityToggleEphemeral(jid, 0)

// --- Activar o desactivar el modo de aprobación de ingreso
sock.communityJoinApprovalMode(jid, 'on')
sock.communityJoinApprovalMode(jid, 'off')

// --- Obtener los metadatos de todas las comunidades
const communities = await sock.communityFetchAllParticipating()
console.dir(communities, { depth: null })

// --- Obtener todos los grupos vinculados a la comunidad
const linked = await sock.communityFetchLinkedGroups(jid)
console.dir(linked, { depth: null })

// --- Obtener solicitudes de ingreso pendientes
const requests = await sock.communityRequestParticipantsList(jid)
console.dir(requests, { depth: null })

// --- Obtener información de la comunidad desde un enlace
const community = await sock.communityGetInviteInfo('ABC123456789')
console.log('👥 Información de la comunidad obtenida desde el código de invitación', ':', community)
```

#### 👤 Gestión de perfil

```javascript
// --- Obtener la foto de perfil de un usuario
const url = await sock.profilePictureUrl(jid, 'image')
console.log('🖼️ URL de la foto de perfil obtenida', url)

// --- Actualizar foto de perfil
sock.updateProfilePicture(jid, buffer)
sock.updateProfilePicture(jid, { url })

// --- Quitar foto de perfil
sock.removeProfilePicture(jid)

// --- Actualizar nombre de perfil
sock.updateProfileName('Mi nombre')

// --- Actualizar estado de perfil
sock.updateProfileStatus('Disponible')

// --- Presencia
sock.sendPresenceUpdate('available', jid)
sock.presenceSubscribe(jid)

// --- Confirmaciones de lectura
sock.readMessages([message.key])
sock.sendReceipt(jid, participant, [messageId], 'read')

// --- Bloquear usuario
sock.updateBlockStatus(jid, 'block')

// --- Desbloquear usuario
sock.updateBlockStatus(jid, 'unblock')

// --- Obtener lista de bloqueados
const blocked = await sock.fetchBlocklist()
console.dir(blocked, { depth: null })

// --- Modificar chats
sock.chatModify({
   archive: true,
   lastMessageOrig: message,
   lastMessage: message
}, jid)

// --- Destacar mensajes
sock.star(jid, [{ id: messageId, fromMe: true }], true)

// --- Contacto
sock.addOrEditContact(jid, { displayName: 'Starseed' })
sock.removeContact(jid)

// --- Etiquetas
sock.addChatLabel(jid, labelId)
sock.removeChatLabel(jid, labelId)
sock.addMessageLabel(jid, messageId, labelId)

// --- Sincronización del estado de la app
sock.resyncAppState(['regular', 'critical_block'], true)

// --- Obtener perfil de negocio
const profile = await sock.getBusinessProfile(jid)
console.dir(profile, { depth: null })
```

#### 🛒 Gestión de negocio

```javascript
// --- Crear un nuevo producto
const product = await sock.productCreate({
   name: '🧩 Starseed (Premium)',
   description: '¡Obtén la versión completa de Starseed!',
   price: 100000,
   currency: 'IDR',
   originCountryCode: 'ID',
   images: [
      bufferImage,
      {
         url: './ruta/a/imagen.jpg'
      }
   ]
})
console.dir(product, { depth: null })

// --- Actualizar producto
await sock.productUpdate(productId, {
   name: '🧩 Starseed (Premium)',
   description: '¡Obtén la versión completa de Starseed con más funciones!',
   price: 75000,
   currency: 'IDR',
   images: [
      {
         url: './ruta/a/imagen.jpg'
      }
   ]
})

// --- Eliminar producto
sock.productDelete([productId])

// --- Obtener información del catálogo
const { products, nextPageCursor } = await sock.getCatalog({
  jid: '628123456789@s.whatsapp.net',
  limit: 10
})

// --- Obtener colecciones
const collections = await sock.getCollections('628123456789@s.whatsapp.net', 10)
console.dir(collections, { depth: null })

// --- Obtener información de un pedido
const order = await sock.getOrderDetails(orderId, tokenBase64)
console.dir(order, { depth: null })

// --- Actualizar perfil de negocio
await sock.updateBusinessProfile({
   address: 'Yakarta, Indonesia',
   description: '🛒 Tienda oficial de Starseed',
   websites: ['https://www.npmjs.com/package/MancosBaileys_ESM'],
   email: 'more-more@gmail.com',
   hours: {
      timezone: 'Asia/Jakarta',
      days: [{ day: 'mon', mode: 'open_24h' }]
   }
})

// --- Actualizar portada
sock.updateCoverPhoto({
   url: './ruta/a/imagen.jpg'
})

// --- Quitar portada
sock.removeCoverPhoto(coverId)

// --- Actualizar respuestas rápidas
sock.addOrEditQuickReply({
  shortcut: 'hola',
  message: 'Hola desde la cuenta de negocio',
})

// --- Eliminar respuesta rápida
sock.removeQuickReply(timestamp)
```

#### 🔐 Gestión de privacidad

```javascript
// --- Actualizar privacidad de última vez
sock.updateLastSeenPrivacy('all')
sock.updateLastSeenPrivacy('contacts')
sock.updateLastSeenPrivacy('contact_blacklist')
sock.updateLastSeenPrivacy('nobody')

// --- Actualizar privacidad de en línea
sock.updateOnlinePrivacy('all')
sock.updateOnlinePrivacy('match_last_seen')

// --- Actualizar privacidad de foto de perfil
sock.updateProfilePicturePrivacy('contacts')

// --- Actualizar privacidad de estados
sock.updateStatusPrivacy('contacts')

// --- Actualizar privacidad de confirmaciones de lectura
sock.updateReadReceiptsPrivacy('all')
sock.updateReadReceiptsPrivacy('none')

// --- Actualizar privacidad para agregar a grupos
sock.updateGroupsAddPrivacy('all')
sock.updateGroupsAddPrivacy('contacts')

// --- Actualizar privacidad de mensajes
sock.updateMessagesPrivacy('all')
sock.updateMessagesPrivacy('contacts')
sock.updateMessagesPrivacy('nobody')

// --- Actualizar privacidad de llamadas
sock.updateCallPrivacy('everyone')

// --- Actualizar modo de mensajes temporales por defecto
sock.updateDefaultDisappearingMode(86400)

// --- Actualizar privacidad de vistas previas de enlaces
sock.updateDisableLinkPreviewsPrivacy(true)
```

#### 📡 Eventos

```javascript
sock.ev.on('connection.update', (update) => {})
sock.ev.on('creds.update', (update) => {})
sock.ev.on('messaging-history.set', (update) => {})
sock.ev.on('messaging-history.status', (update) => {})
sock.ev.on('chats.upsert', (update) => {})
sock.ev.on('chats.update', (update) => {})
sock.ev.on('chats.delete', (update) => {})
sock.ev.on('chats.lock', (update) => {})
sock.ev.on('lid-mapping.update', (update) => {})
sock.ev.on('presence.update', (update) => {})
sock.ev.on('contacts.upsert', (update) => {})
sock.ev.on('contacts.update', (update) => {})
sock.ev.on('messages.delete', (update) => {})
sock.ev.on('messages.update', (update) => {})
sock.ev.on('messages.media-update', (update) => {})
sock.ev.on('messages.upsert', (update) => {})
sock.ev.on('messages.reaction', (update) => {})
sock.ev.on('message-receipt.update', (update) => {})
sock.ev.on('groups.upsert', (update) => {})
sock.ev.on('groups.update', (update) => {})
sock.ev.on('group-participants.update', (update) => {})
sock.ev.on('group.join-request', (update) => {})
sock.ev.on('group.member-tag.update', (update) => {})
sock.ev.on('blocklist.set', (update) => {})
sock.ev.on('blocklist.update', (update) => {})
sock.ev.on('call', (update) => {})
sock.ev.on('labels.edit', (update) => {})
sock.ev.on('labels.association', (update) => {})
sock.ev.on('newsletter.reaction', (update) => {})
sock.ev.on('newsletter.view', (update) => {})
sock.ev.on('newsletter-participants.update', (update) => {})
sock.ev.on('newsletter-settings.update', (update) => {})
sock.ev.on('settings.update', (update) => {})
```

### 📦 Base del fork

Este fork está basado en [`@itsliaaa/baileys`](https://github.com/itsliaaa/baileys), que a su vez se basa en [Baileys (GitHub)](https://github.com/WhiskeySockets/Baileys).

### 📣 Créditos

Este fork usa las definiciones de Protocol Buffer mantenidas por [WPP Connect](https://github.com/wppconnect-team) mediante [`wa-proto`](https://github.com/wppconnect-team/wa-proto)

Todo el crédito se atribuye a los mantenedores y colaboradores originales de Baileys:
- [purpshell](https://github.com/purpshell)
- [jlucaso1](https://github.com/jlucaso1)
- [adiwajshing](https://github.com/adiwajshing)

Este fork incluye mejoras y modificaciones adicionales de [Lia Wynn](https://github.com/itsliaaa) (`@itsliaaa/baileys`).

Agradecimientos especiales a [itsreimau](https://github.com/itsreimau) por la corrección en la implementación de `updateBlockStatus`.

> [!CAUTION]
> ⚠️ **Queda estrictamente prohibido modificar, eliminar o tergiversar estos créditos. Cualquier redistribución o fork debe conservar esta sección en su forma original, sin excepción.**
