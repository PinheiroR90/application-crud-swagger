const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger');

const router = require('./router');

const app = express();
app.use(express.json());

var options = {
  explorer: true
};
app.use('/v1/products', router);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument,options));

app.listen(3000,()=> console.log(`Servidor rodando http://localhost:3000`));