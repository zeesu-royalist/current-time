const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h3> See the time here </h3>
        <h4 id="time"></h4>
        
        <script>
        function updatedDate() {
            const now = new Date();
            document.getElementById("time").innerText = now.toLocaleTimeString();
        }

        setInterval(updatedDate, 1000);
        updatedDate();
        </script>
        `)
})

module.exports = app