export function parseRoutePath(path) {
    const routeParametersRegex = /:([a-zA-Z]+)/g;

    const params = path.replaceAll(routeParametersRegex, (_, key) => {
        return `(?<${key}>[a-z0-9-_]+)`;

    });

    const pathRegex = new RegExp(`^${params}(?:\\?(?<query>.*))?$`);

    return pathRegex;
}    
