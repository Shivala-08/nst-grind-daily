db.inventory.find({
    quantity:{quantity:$10}
});
db.inventory.updateMany({
    quantity: {$set{}}
})