
import db from "../../DB/db_connection";

// CREATE
export function createUser(
    name: string,
    email: string,
    password: string
) {
    const query = db.prepare(`
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `);

    return query.run(name, email, password);
}

// READ
export function getUsers() {
    const query = db.prepare(`
        SELECT id, name, email
        FROM users
    `);

    return query.all();
}

// UPDATE
export function updateUser(
    id: number,
    name: string,
    email: string
) {
    const query = db.prepare(`
        UPDATE users
        SET name = ?, email = ?
        WHERE id = ?
    `);

    return query.run(name, email, id);
}

// DELETE
export function deleteUser(id: number) {
    const query = db.prepare(`
        DELETE FROM users
        WHERE id = ?
    `);

    return query.run(id);
}
