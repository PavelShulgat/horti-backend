const swaggerJsDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Horti db API',
            version: '1.0.0',
            description: 'API for accessing crops, pests, diseases and predators',
        },
        servers: [
            {
                url: 'http://localhost:3000',
            },
        ],
    },
    apis: ['./routes/*.js'], // Path to the API docs
}

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;