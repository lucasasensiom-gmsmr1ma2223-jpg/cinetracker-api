CineTracker - Backend

Este es el backend del proyecto. Lo he hecho para practicar cómo hacer una API con Node y conectarla a una base de datos.

Básicamente permite registrarse y hacer login. Los usuarios se guardan en MongoDB Atlas y se usa un token para mantener la sesión iniciada.

Para arrancarlo en local:

1. npm install
2. Crear un archivo .env con:
   PORT=4000
   MONGO_URI=tu_uri_de_mongo
   JWT_SECRET=una_clave
3. npm run dev

Si todo va bien, se puede abrir en el navegador en:
http://localhost:4000

He ido probando poco a poco hasta que consiguió conectarse bien a Mongo y que el login funcionara.
