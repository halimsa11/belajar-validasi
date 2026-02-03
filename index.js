import {serve} from '@hono/node-server'
import {Hono} from 'hono'

const app = new Hono()
app.get('/', (c) => {
    return c.text('Hello Hono!')
})

const port = 3000
console.log(`berjalan di port: ${port}`)

serve({
    fetch: app.fetch,
    port
})

app.post('/daftar-basic', async (c) => {
    const body = await c.req.json()
    const nama = body.nama
    const email = body.email

    if (!nama) {
        return c.json({error: 'Nama harus diisi'}, 400)
    }

    if (!email) {
        return c.json({error: 'Email harus diisi'}, 400)
    }

    return c.json({masage: "pendaftaran berhasil", data: body})
})


function isNameValid(nama) {
    if (!nama || nama.trim() === '') return false;

    if (!nama.legth < 3) return false;
    return true;
}

function isEmailValid(email){
    if(!email) return false;
    if(!email.includes('@')) return false;
    return true;
}
app.post('/daftar-rapi', async (c) => {
    const body = await c.req.json()

    if (isNameValid(body.nama)){
        return c.json({error: 'Nama harus diisi minimal 3 huruf'}, 400)
    }

    if (isEmailValid(body.email)){
        return c.json({error: 'email harus diisi harus ada @.'}, 400)
    } 

    return c.json(
        {masage: "pendaftaran berasil", data: body}
    )
})

