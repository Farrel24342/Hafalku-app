const express = require("express")
const router = express.Router()
const basoController = require('../Controller/BasoCont.js')

// router.get(`/api`, (req, res) => {
//     res.send(`Selamat datang di API SMK Telkom Makassar`)
// })

// router.get('/data/:id', (req, res) => {
//     const { id } = req.params

//     res.send(`anda sedang melihat data ${id}`)
// }) 


// router.get('/', (req, res) => {
//     return res.status(200).json({
//         message:    "Iye berhasil nak"
//     })
// })

// router.post("/", (req, res) => {
//     const {informasi} = req.body
//     return res.status(201).json({
//         message: "Berhasil Post data",
//         data: informasi
//     })
// })

// router.put("/:id", (req, res) => {
//     const { informasi } = req.body
//     const { id } = req.params
//     return res.status(200).json({
//         message : `Berhasil dapat update dengan id: ${id}`,
//         data: informasi
//     })
// })


// router.delete('/:id',  (req, res) => {
//     const {id} = req.params
//     return res.status(200).json({
//         message: `berhasil delete data dengan id: ${id}`
//     })
// })

// 4. Implementasi Get
router.get ('/', basoController.tampilData)

// 5. Implementasi Post
router.post('/', basoController.createData)

// 6. Implementasi Put
router.put('/:id', basoController.updateData)

// 7. Implementasi Delete
router.delete('/:id', basoController.deleteData)

// 8. Implementasi get by ID
router.get('/:id', basoController.getById)




module.exports = router;