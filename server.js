/* Exemplo de servidor Node/Express para upload de avatar e servir arquivos.
   - Requer: npm init -y
             npm i express multer sharp helmet cors
   - Rodar: node server.js
*/
const express = require('express');
const path = require('path');
const multer = require('multer');
const sharp = require('sharp');
const fs = require('fs');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.static(path.join(__dirname,'public')));

const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if(!file.mimetype.startsWith('image/')) return cb(new Error('Tipo inválido'), false);
    cb(null, true);
  }
});

app.post('/api/upload-avatar', upload.single('avatar'), async (req, res) => {
  try {
    if(!req.file) return res.status(400).json({error:'Nenhum arquivo'});
    // processa com sharp (resize + webp)
    const outDir = path.join(__dirname,'public','uploads');
    if(!fs.existsSync(outDir)) fs.mkdirSync(outDir, {recursive:true});
    const filename = `avatar-${Date.now()}.webp`;
    const outPath = path.join(outDir, filename);
    await sharp(req.file.buffer).resize(256,256,{fit:'cover'}).webp({quality:80}).toFile(outPath);
    return res.json({url:'/uploads/' + filename});
  } catch(err){
    console.error(err);
    return res.status(500).json({error:'process-error'});
  }
});

app.post('/api/track', express.json(), (req,res)=> {
  console.log('evento track', req.body);
  res.sendStatus(204);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
