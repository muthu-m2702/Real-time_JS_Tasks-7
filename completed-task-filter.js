fetch("https://jsonplaceholder.typicode.com/todos/")
.then(function(response){
    return response.json();
})
.then(function(data){

    const completedTasks = data.filter(function(todo){
        return todo.completed === true;
    });

    completedTasks.forEach(function(task){
        console.log(task.title);
    });

});