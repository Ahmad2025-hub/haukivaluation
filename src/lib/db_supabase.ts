import { supabase } from '../db/database';

//Testing connection to the Supabase database by attempting to fetch one row from the 'user' table
async function testHaukibaseConnection() {
	const { data, error } = await supabase.from('user').select('*');

	if (error) {
		console.error('Die Verbindung zur HaukiBase-Datenbank existiert nicht.', error.message);
	} else {
		console.log('Die Verbindung zur HaukiBase-Datenbank existiert.', data);
	}
}

//Inserts multiple test users into the 'testuser' table and then fetches all entries
async function insertAndFetchTestuser() {
	const { data: insertData, error: insertError } = await supabase.from('testuser').insert([
		{ id: 1, name: 'testuser1' },
		{ id: 2, name: 'testuser2' },
		{ id: 3, name: 'testuser2' }
	]);

	if (insertError) {
		console.error('Fehler beim Hinzufügen:', insertError.message);
		return;
	}

	console.log('Elemente erfolgreich hinzugefügt.');

	const { data: testuser, error: selectError } = await supabase.from('testuser').select('*');

	if (selectError) {
		console.error('Fehler beim Abfrage:', selectError.message);
	} else {
		console.log('Abgefragte Elemente:', testuser);
	}
}

testHaukibaseConnection();
insertAndFetchTestuser();
