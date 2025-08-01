function createTable(db){
//create table
sql = `CREATE TABLE IF NOT EXISTS items(id, theme TEXT, label TEXT, comment TEXT, term TEXT )`;
db.run(sql)
 
}

async function addData(datas,db){
//insert into table
    let req="";
    let reqFinal="";

   for (const data of datas) {
        const key=Object.keys(data);
        let arrayProperties = data[key];
        
        for (let i=0;i<arrayProperties.length;i++){
            id++;
            req += "("+ id+","+"'"+key[0]+"'"+","+ "'"+data[key][i]['label']+"'"+","+ "'"+data[key][i]['comment']+"'"+","+ "'"+data[key][i]['term']+"'"+"),";
        }
        reqFinal +=req;
        }

        reqFinal = reqFinal.substring(0,reqFinal.length-1);
        console.log(reqFinal);
        sql = `INSERT INTO items( id,theme, label , comment , term) VALUES ${reqFinal}`;
        db.run(sql,
               (err) => {      
                   if (err) return console.error(err.message);
               }    
            )
    }
        

async function getData(db){
//query the data
 sql = `SELECT * from items`;
 db.all(sql,[], (err,rows) => {
         if (err) return console.error(err.message);
         rows.forEach((row)=>{
         });
            
         });
}

function dropTable(){
//db=connectDb()
db.run("DROP TABLE items")    
db.close()
;
} ;   


module.exports = {createTable,addData,getData,dropTable};




// async function template_tblInit(datas,db){
// db.serialize(() => {
//   db.run('CREATE TABLE IF NOT EXISTS tbl_templates (theme TEXT, label TEXT, comment TEXT, term TEXT)')
//   const stmt = db.prepare('INSERT INTO tbl_templates VALUES (?,?,?,?)')

//   for (const data of datas) {
//     for(let i=0;datas[0].length;i++){
//     stmt.run(`${datas[0]}`,` ${datas[0][i]['label']}`,`${datas[0][i]['comment']}`,`${datas[0][i]['term']}`)
//     }
// }

//   stmt.finalize()

//   db.each('SELECT rowid AS id FROM tbl_templates', (err, row) => {
//     console.log(`${row.id}: ${row.label}`)
//   })
// })
// }

// async function getDb(db){
//     db.serialize(() => {
//         db.run('SELECT * from tbl_templates (theme TEXT, label TEXT, comment TEXT, term TEXT)')
//         db.run('CREATE VIEW db_templates AS SELECT theme, label, comment, term  from tbl_templates')
//     })
// }

// module.exports = {template_tblInit};
// module.exports = {getDb};