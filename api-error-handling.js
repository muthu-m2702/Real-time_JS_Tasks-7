fetch("https://jsonplaceholder.typicode.com/todos/")
.then(function(response){
    return response.json();
})
.then(function(data){
    console.log("Data received");
})
.catch(function(error){
    console.log("Server Error");
})
.finally(function(){
    console.log("Process Completed");
});