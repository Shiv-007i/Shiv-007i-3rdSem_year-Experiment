const fs = require('fs');

// Each step runs inside the previous callback, so they happen in order

//Create
fs.writeFile('sample.txt' , 'Welcome to full stack development' , (err) => {
    if(err){
        return console.error('Error creating file:' , err);
    }
    console.log('File created successfully');

    //Read
    fs.readFile('sample.txt' , 'utf8' , (err,data) => {
        if(err){
            return console.error('Error reading file:' , err);
        }
        console.log('File read successfully:\n' + data);

        //Append
        fs.appendFile('sample.txt' , '\nSemester: 3' , (err) => {
            if(err){
                return console.error('Error updating file:' , err);
            }
            console.log('File updated successfully');

            //Read the updated file
            fs.readFile('sample.txt' , 'utf8' , (err,data) => {
                if(err){
                    return console.error('Error reading updated file:' , err);
                }
                console.log('Updated file read successfully:\n' + data);
            });
        });
    });
});

//Delete (a separate file, created first so there is something to delete)
fs.writeFile('example.txt' , 'temporary' , (err) => {
    if(err){
        return console.error('Error creating example file:' , err);
    }
    fs.unlink('example.txt' , (err) => {
        if(err){
            return console.error('Error deleting file:' , err);
        }
        console.log('File deleted successfully');
    });
});
