const express = require('express');
const modelProducts = require('./models/products');
const authProd = require('./middlewares/auth-products');

const router = express.Router();

router.get('/', (req,res) =>{
    res.json(modelProducts.getProducts());
});

router.get('/findByName', (req,res) =>{
    const { name } = req.query;

    if (!name || typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'Missing or invalid "name" parameter' });
        }

    const newProducts = modelProducts.getProductByName(name)
    res.status(200).json(newProducts);
});

router.get('/:id', (req,res) =>{
    const { id } = req.params;

    if(!id) return res.status(404).json({message:`Id not found from product`});

    res.status(200).json(modelProducts.getProductById(id));
})

router.post('/' ,authProd ,(req, res) => {
    const {name, description} = req.body;

     if (!name || typeof name !== 'string' || !description || typeof description !== 'string' ) {
            return res.status(400).json({ error: 'Missing or invalid "name" and "description"' });
        }

        const newProduct = { name, description}
        modelProducts.saveProduct(newProduct);
        res.status(201).json(newProduct);
});

router.put('/update/:id' ,authProd ,(req, res) => {
    const {id} = req.params;
    const {name, description} = req.body;

    const products = modelProducts.getProducts();

    if(typeof id !== ''){
      res.status(404).json({message:"Not found Id"})
     }
    const index = products.findIndex(i => i.id == id)

    if(index === -1){
      res.status(404).json({message:"Not found Product"})
     }
     
     if(typeof name === 'string' && typeof description === 'string'){
      products[index].name = name;
      products[index].description = description;
    }

    modelProducts.update(products[index]);
    res.status(204).json(products[index]);
});

router.delete('/delete/:id', authProd, (req,res) => {
    const {id} = req.params;

    const products = modelProducts.getProducts();

    const index = products.findIndex(i => i.id === id)

     if(index === -1){
      res.status(400).json({message:"Not found Product"})
     }

     modelProducts.delete(index);
     res.status(204).end()
})

module.exports = router;