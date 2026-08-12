import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";

const database = new Database();

export function routeHandler(req, res) {
    const route = routes.find((route) => route.method === req.method && route.path === req.url);

    if (route) {
        return route.controller({req, res, database});
    } else {
        return res.writeHead(404).end("Route not found");
    }
}