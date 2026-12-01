import app from './app.js'

app.set('port', process.env.PORT || 8000)

// Start Express op, gebruik daarbij het zojuist ingestelde poortnummer op
app.listen(app.get('port'), function () {
    console.log(`Project draait via http://localhost:${app.get('port')}`)
})