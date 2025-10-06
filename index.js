// Wrapper to ensure we run the compiled code in dist
try {
	require('./dist/index.js');
} catch (err) {
	console.error('No se pudo cargar dist/index.js. Asegúrate de compilar con `npm run build` o `npx tsc`.');
	console.error(err);
	process.exit(1);
}
