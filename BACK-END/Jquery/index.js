$("h1").text("Hello World").addClass("body-title margin-50");

$("button").html("<em>click me</em>");

$("a").attr("href","https://www.yahoo.com");
$("h1").click(function(){
    $("h1").css("color","purple");
});
$(document).keypress(function(event){
    $("h1").html(event.key);
});
$("h1").on("mouseover",function(){
    $("h1").css("color","purple");
});
$("h1").on("mouseover",function(){
    $("h1").slideUp().slideDown().animate({opacity:0.5});
});