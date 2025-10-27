const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

// RUTAS
app.use('/api/auth', require('./routes/auth'));
app.use('/api/empleados', require('./routes/empleados'));
// Agregar las demás rutas:
app.use('/api/cargos', require('./routes/cargos'));
app.use('/api/clientes', require('./routes/clientes'));
app.use('/api/proveedores', require('./routes/proveedores'));
app.use('/api/productos', require('./routes/productos'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/ventas', require('./routes/ventas'));
app.use('/api/compras', require('./routes/compras'));

app.listen(3000, () => console.log('Servidor backend corriendo en http://localhost:3000'));
