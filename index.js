import fs from "fs/promises";
import fsn from "fs";
import path from "path";
let note=path.resolve();
const files= await fs.readdir(note);
for (const item of files) {
    let ext=item.split(".")[item.split(".").length-1];
    if(ext!="js"&&ext!="json"&&item.split(".").length>1)
    {   //if folder exits
        if(fsn.existsSync(path.join(note,ext)))
        {  //move file in folder
            fs.rename(path.join(note,item),path.join(note,ext,item))
        }
        else
        {  // make folder and then push files in this folder
            fs.mkdir(ext);
            fs.rename(path.join(note,item),path.join(note,ext,item))
        }
    }
}