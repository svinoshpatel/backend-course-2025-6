import { program } from 'commander';
import fs from 'fs';
import express from 'express';

program
	.requiredOption('-h, --host <address>', 'host address')
	.requiredOption('-p, --port <number>', 'server port')
	.requiredOption('-c, --cache <path>', 'path to cache directory')

program.parse();
const options = program.opts();

const dir = `./${options.cache}`;
if (!fs.existsSync(dir))
	fs.mkdirSync(dir);

const origin = `http://${options.host}:${options.port}`;

const app = express();

app.post('/register', (req, res) => {

});

app.listen(options.port, options.host, () => {
	console.log(`Server running at ${origin}/`);
});
