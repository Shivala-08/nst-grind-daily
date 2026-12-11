db.inventory.find({
    quantity:{$lt:10}
});
db.inventory.updateMany({
    {quantity: {$lt:10}},
    {$set: {update:"restock"}}
})