
let display = document.getElementById("btn");
let expression = "";
let clear = function()
{
    expression = "";
    display.innerText = "0";
}
let del = function()
{
expression = expression.slice(0, -1);
display.innerText = expression || "0";
}
let addValue = function(value)
{
expression = expression + value;
display.innerText = expression;
}
let calculate = function()
{
try
{
if(expression === "")
{
display.innerText = "0";
return;
}
let result = eval(expression);

        if(!Number.isFinite(result))
        {
            throw new Error("Invalid calculation");
        }

        display.innerText = result;
        expression = result.toString();
    }
    catch(error)
    {
        display.innerText = "Error";
        expression = "";
    }
}

let buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function(button)
{
    button.addEventListener("click", function()
    {
        let value = button.innerText;

        if(value === "C")
        {
            clear();
        }
        else if(value === "DEL")
        {
            del();
        }
        else if(value === "=")
        {
            calculate();
        }
        else
        {
            addValue(value);
        }
    });
});
