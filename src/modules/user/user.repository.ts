import { eq } from "drizzle-orm";
import { db } from "../../db/index";
import { usersTable } from "../../db/schema/users";


export const findAll = () => {
	return db.select().from(usersTable)
}

export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	return user
}