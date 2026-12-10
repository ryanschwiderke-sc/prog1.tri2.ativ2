function timestamp() {
    return Response.json({ time: Date.now() });
}

const server = Bun.serve({
    port: 3000,
    routes: {
        "/api-debugger": Bun.file("public/api-debugger.html"),
        "/test": {
            GET: timestamp,
            PUT: timestamp,
            POST: timestamp,
            DELETE: timestamp,
        },
    },
    fetch() {
        return new Response("not found", { status: 404 });
    },
});

console.log(`Servidor disponível em http://localhost:${server.port}`);
