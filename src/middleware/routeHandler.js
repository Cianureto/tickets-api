import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";
import { extractQueryParams } from "../utils/extractQueryParams.js";


const database = new Database();

export function routeHandler(req, res) {
    const route = routes.find((route) => route.method === req.method && route.pathRegex.test(req.url));

    if (route) {
        const routeParams = req.url.match(route.pathRegex);
        const { query } = routeParams.groups || {};

        req.queryParams = query ? extractQueryParams(query) : {};
        
        return route.controller({req, res, database});
    } else {
        return res.writeHead(404).end("Route not found");
    }
}