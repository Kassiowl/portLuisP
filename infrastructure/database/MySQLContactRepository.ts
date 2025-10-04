import mysql from 'mysql2/promise';
import type { IContactRepository } from '../../core/repositories/IContactRepository.js';
import { Contact } from '../../core/entities/Contact.js';
import dotenv from 'dotenv';

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'contatos',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export class MySQLContactRepository implements IContactRepository {
	async create(contact: Contact): Promise<Contact> {
        console.log("In create method with contact:", contact);
		const [result]: any = await pool.execute(
			'INSERT INTO contatos (nome, telefone) VALUES (?, ?)',
			[contact.nome, contact.telefone]
		);
        console.log(result);
		return new Contact(result.insertId, contact.nome, contact.telefone);
	}

	async findAll(): Promise<Contact[]> {
		const [rows]: any = await pool.execute('SELECT * FROM contatos');
		return rows.map((row: any) => new Contact(row.id, row.nome, row.telefone));
	}

	async update(id: number, contact: Contact): Promise<Contact> {
		await pool.execute(
			'UPDATE contatos SET nome = ?, telefone = ? WHERE id = ?',
			[contact.nome, contact.telefone, id]
		);
		return new Contact(id, contact.nome, contact.telefone);
	}

	async delete(id: number): Promise<void> {
		await pool.execute('DELETE FROM contatos WHERE id = ?', [id]);
	}
}
