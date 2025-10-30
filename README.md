# Entregable - eCommerce Full Stack (Frontend + Backend)

Resumen rápido
- Backend: Node.js + Express + Mongoose (MongoDB). Endpoints: `/api/auth/*`, `/api/items/*`.
- Frontend: React (Vite). Modal de login/registro integrado en el navbar.

Cómo levantarlo (Windows / PowerShell)

1) Backend
```powershell
cd "c:\Users\gerez\Desktop\eCommerce Full Stack\Back End"
npm install
# Asegurate de que MongoDB esté corriendo (mongod)
npm run dev
```

2) Frontend
```powershell
cd "c:\Users\gerez\Desktop\eCommerce Full Stack\Front End"
npm install
npm run dev
```

Endpoints principales (ejemplos curl / PowerShell)
- Register:
```powershell
curl -X POST "http://localhost:4000/api/auth/register" -H "Content-Type: application/json" -d '{"username":"usuario","email":"u@correo","password":"123456"}'
```
- Login:
```powershell
curl -X POST "http://localhost:4000/api/auth/login" -H "Content-Type: application/json" -d '{"email":"u@correo","password":"123456"}'
```
- List items (público):
```powershell
curl -X GET "http://localhost:4000/api/items"
```
- Crear item (protegido):
```powershell
curl -X POST "http://localhost:4000/api/items" -H "Content-Type: application/json" -H "Authorization: Bearer <TOKEN>" -d '{"name":"Remera","description":"Algodón","price":1290,"stock":10}'
```

Notas
- El token JWT se guarda en `localStorage` por simplicidad y también hay un `AuthContext` para acceder a user/token desde React.
- Si querés que el token se mande automáticamente en todas las peticiones fetch del frontend, puedo agregar un wrapper/utility que añade el header Authorization.