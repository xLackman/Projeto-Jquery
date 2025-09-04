$(document).ready(function(){
  // Adiciona nova tarefa
$("#form-tarefa").submit(function(event){
    event.preventDefault();

    let tarefa = $("#nome-tarefa").val();

    if(tarefa.trim() !== ""){
    let item = $("<li></li>").text(tarefa);
    let btnRemove = $("<button class='remove'>&times;</button>");

      // Adiciona botão de remover
    item.append(btnRemove);
    $("#lista-tarefas").append(item);

      $("#nome-tarefa").val(""); // limpa campo
    }
});

  // Marca/desmarca tarefa como concluída
$("#lista-tarefas").on("click", "li", function(e){
    if(!$(e.target).hasClass("remove")) { // evita conflito com botão remover
    $(this).toggleClass("concluida");
    }
});

  // Remove tarefa
$("#lista-tarefas").on("click", ".remove", function(){
    $(this).parent().fadeOut(300, function(){
    $(this).remove();
    });
});
});
