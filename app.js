const express = require('express');
const hbs = require('hbs');
const path = require('path');
const app = express();


app.use(express.static('public'));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));


hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

hbs.registerHelper('priorityClass', function(priority) {
    if (priority === 'alta') return 'priority-high';
    if (priority === 'media') return 'priority-medium';
    return 'priority-low';
});

app.get('/perfil', (req, res) => {
    res.render('perfil', { nombre: 'Señor Bolainas', profesion: 'Desarrolladora Web' });
});

// Dashboard
app.get('/dashboard', (req, res) => {
    const data = {
        user: { name: 'Carlos', isAdmin: true },
        projects: [
            {
                name: 'API Gateway',
                isCompleted: false,
                tasks: [
                    { description: 'Diseñar endpoints', priority: 'alta' },
                    { description: 'Implementar JWT', priority: 'alta' },
                    { description: 'Crear documentación', priority: 'media' }
                ]
            },
            {
                name: 'Refactor del Frontend',
                isCompleted: true,
                tasks: [
                    { description: 'Migrar a React 18', priority: 'baja' }
                ]
            },
            {
                name: 'Base de Datos',
                isCompleted: false,
                tasks: [] 
            }
        ]
    };
    res.render('dashboard', data);
});

// SERVER
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}/dashboard`);
});