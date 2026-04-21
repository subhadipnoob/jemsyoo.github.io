function copyCode(id) {
    let code = document.getElementById(id).innerText;

    navigator.clipboard.writeText(code);

    let btn = document.querySelector(`button[onclick="copyCode('${id}')"]`);
    btn.innerText = "Copied!";
    
    setTimeout(() => {
        btn.innerText = "Copy Code";
    }, 1500);
}