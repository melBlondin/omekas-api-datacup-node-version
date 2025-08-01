const { connectDb } = require('../core/DbConnect');

function items_tblInit(){
const db=connectDb()
db.serialize(() => {
  db.run('CREATE TABLE IF NOT EXISTS tbl_items (id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT, creator TEXT, abstract TEXT)')
  const stmt = db.prepare('INSERT INTO lorem VALUES (?,?,?,?)')

  for (let i = 0; i < 10; i++) {
    stmt.run(`Ipsum ${i}`)
  }

  stmt.finalize()

  db.each('SELECT rowid AS id FROM tbl_items', (err, row) => {
    console.log(`${row.id}: ${row.info}`)
  })
})
}

module.exports = { items_tblInit};