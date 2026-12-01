'use strict';
const express = require('express');
const cors = require('cors');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const PORT = process.env.PORT || 10000;
const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: true, credentials: false }));

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'chroma-shift-peer', uptime: Math.round(process.uptime()), time: new Date().toISOString() });
});
app.get('/', (req, res) => res.type('text').send('CHROMA-SHIFT PeerJS server OK'));

const server = http.createServer(app);

const peerServer = ExpressPeerServer(server, {
  path: '/',
  proxied: true,
  allow_discovery: false,
  alive_timeout: 60000,
  key: 'peerjs',
  concurrent_limit: 5000
});
app.use('/peerjs', peerServer);

server.listen(PORT, '0.0.0.0', () => console.log('PeerJS server escuchando en puerto ' + PORT));
