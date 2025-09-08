import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const server = express();
const PORT = 4000;

server.use(cors());
server.use(bodyParser.json());

server.post('/api/completion', (req, res) => {
  const { input, params } = req.body;
  console.log('Contenido entrante:', input);
  console.log('Parametros de configuración:', params);

  const responseServer = `Respuesta generada por el servidor de prueba. Configuración procesada: ${JSON.stringify(params, null, 2)}`;

  res.json({ message: responseServer });
});

server.listen(PORT, () => {
  console.log(`Servidor activo en: http://localhost:${PORT}`);
  console.log('Listo para recibir solicitudes desde tu aplicación cliente.');
});
