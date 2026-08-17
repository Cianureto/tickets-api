// create = criar / index - listar / select - selecionar / update - atualizar / delete - deletar
export function index({req, res, database}) {
    const { status } = req.queryParams;
    const filters = status ? { status } : null;
    const tickets = database.select("tickets", filters);
    return res.writeHead(200).end(JSON.stringify(tickets));
}