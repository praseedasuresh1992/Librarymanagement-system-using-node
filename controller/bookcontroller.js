 let books=[
    {id:1, name:"book1",author:"author1"},
    {id:2, name:"book2",author:"author2"},
    {id:3, name:"book3",author:"author3"},
    {id:4, name:"book4",author:"author4"}
 ]

exports.getbooks=(req,res)=>{
    res.status(200).json(books)
}
exports.getbooksbyId=(req,res)=>{
    const{id}=req.params
   
    const findbook=books.find((b)=>{return b.id==parseInt(id)})
    
    if(!findbook)
       return res.status(404).json({message:"Not found"})
    res.status(200).json(findbook)
}
exports.addbook=(req,res)=>{
    const newbook={
        id:books.length+1,
        name:req.body.name,
        author:req.body.author}
    console.log(newbook)
    books.push(newbook)
    res.status(201).send(books)
}
exports.putbook=(req,res)=>{
    const {id}=req.params
    const findbook=books.find(b=>b.id===parseInt(id))
    if(!findbook)
        return res.status(404).json({message:"Book Not found"})
    findbook.name=req.body.name
    findbook.author=req.body.author
    res.status(200).json(books)
}

exports.patchbook=(req,res)=>{
    const {id}=req.params
    const findbook=books.find(b=>b.id===parseInt(id))
    if(!findbook)
        return res.status(404).json({message:"Book Not found"})
    if(req.body.name!=undefined)
       findbook.name=req.body.name
    if(req.body.author!=undefined)
    findbook.author=req.body.author
    res.status(200).json(books)
}


exports.deletebook=(req,res)=>{
    const {id}=req.params
    const index=books.findIndex(b=>b.id===parseInt(id))
    const deletedbook=books.splice(index,1)
    if(!index)
        return res.status(404).json({message:"Notfound"})
    res.status(200).json(books)
}