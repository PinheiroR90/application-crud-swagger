const crypto = require('crypto');
const products = [
    {id:'3', name:"PlayStation 5" ,description:"Console high tecnology for all age."},
    {id:'5', name:"X-Box One" ,description:"Console full tecnolegy for family."},
    {id:'8', name:"test4" ,description:"lorem lorem moreods."}
];
const modelProducts = {
    getProducts: () =>{
        return products;
    },
    getProductByName: (name) =>{
        return products.filter((i) => i.name.includes(name));
    },
    getProductById: (id) =>{
        return products.find((i) => i.id === id);
    },
    saveProduct: (product) => {
        const neww = {
            id: crypto.randomUUID(),
            name: product.name,
            description: product.description
        }
        return products.push(neww);
    },

    update: (product) => {
        let productUpdate = products.find(i => i.id === product.id);

        productUpdate = { ...product}
        
        return productUpdate;
    },
    delete: (id) => {

      products.splice(id, 1);
    }
}

module.exports = modelProducts;