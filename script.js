function readButton(button){
    let output = document.querySelector(".output");

    if (button == 'x'){
        output.textContent += ' * ';
    } else if(button == ' % '){
        output.textContent += ' % von ';
    } else{
        output.textContent += button;
    }
}

function clearOutput(){
    console.log("clearOutput Methode wurde aufgerufen"); /* zum debuggen prüfen */
    let output = document.querySelector(".output");
    output.textContent = '';
}

function compute(){
    let input = document.querySelector(".output");
    let ausdruck = input.textContent;
    console.log("im output fenster steht folgendes: " + ausdruck);

    if(!ausdruck.includes("+") && !ausdruck.includes("*") && !ausdruck.includes("-") && !ausdruck.includes("/") && !ausdruck.includes("mod") && !ausdruck.includes("%")){
        input.textContent = ausdruck;
    }

    if(ausdruck.includes("+")){
        let teile = ausdruck.split("+"); /* teilt den ausdruck an der stelle "+" */
        console.log(teile);
        
        let sum = Number(teile[0]) + Number(teile[1]); /* ersten beiden Zahlen addieren und dann in die schleife rein */

        for(let i = 2; i < teile.length; i++){
            sum += Number(teile[i]);
        }
        console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
        input.textContent = sum;
    }

    if(ausdruck.includes("-")){
        if(!ausdruck.includes("+")){
            let teile = ausdruck.split("-"); /* teilt den ausdruck an der stelle "-" */
            console.log(teile);
            
            let sum = Number(teile[0]) - Number(teile[1]); /* ersten beiden Zahlen addieren und dann in die schleife rein */

            for(let i = 2; i < teile.length; i++){
                sum -= Number(teile[i]);
            }
            console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
            input.textContent = sum;
        }
    }

     if(ausdruck.includes("*")){
        let teile = ausdruck.split("*"); /* teilt den ausdruck an der stelle "*" */
        console.log(teile);
        
        let sum = Number(teile[0]) * Number(teile[1]); /* ersten beiden Zahlen addieren und dann in die schleife rein */

        for(let i = 2; i < teile.length; i++){
            sum *= Number(teile[i]);
        }
        console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
        input.textContent = sum;
    }

     if(ausdruck.includes("/")){
        let teile = ausdruck.split("/"); /* teilt den ausdruck an der stelle "/" */
        console.log(teile);
        
        let sum = Number(teile[0]) / Number(teile[1]); /* ersten beiden Zahlen addieren und dann in die schleife rein */

        for(let i = 2; i < teile.length; i++){
            sum /= Number(teile[i]);
        }
        console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
        input.textContent = sum;
    }

     if(ausdruck.includes("mod")){
        let teile = ausdruck.split("mod"); /* teilt den ausdruck an der stelle "mod" */
        console.log(teile);
        
        let sum = Number(teile[0]) % Number(teile[1]); /* ersten beiden Zahlen addieren und dann in die schleife rein */

        for(let i = 2; i < teile.length; i++){
            sum %= Number(teile[i]);
        }
        console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
        input.textContent = sum;
    }

     if(ausdruck.includes("% von")){
        let teile = ausdruck.split("% von"); /* teilt den ausdruck an der stelle "% von" */
        console.log(teile);
        
        let sum = Number(teile[1]) * (Number(teile[0]) / 100);/* ersten beiden Zahlen addieren und dann in die schleife rein */

        for(let i = 2; i < teile.length; i++){
            sum = Number(teile[i]) * (sum / 100);
        }
        console.log("Das Ergebnis sollte sein: " + ausdruck + " = " + sum);
        input.textContent = sum;
    }
}

function vorzeichen(){
    let output = document.querySelector(".output");
    let ausdruck = output.textContent;
    
    // Finde die letzte Zahl im Ausdruck mit einem regulären Ausdruck
    // Dieser Regex findet Zahlen mit optionalem Vorzeichen und Dezimalpunkt
    let regex = /-?\d+\.?\d*$/;
    let match = ausdruck.match(regex);
    
    if (match) {
        let letzteZahl = parseFloat(match[0]);
        let neueZahl = letzteZahl * -1;
        
        // Ersetze die letzte Zahl mit der negierten Zahl
        ausdruck = ausdruck.replace(regex, neueZahl);
        output.textContent = ausdruck;
    }
}

function delLatest(){
    let output = document.querySelector(".output");
    let ausdruck = output.textContent;

    console.log("Vor clearOutput: " + ausdruck);
    clearOutput();
    console.log("Nach clearOutput: " + ausdruck);

    let i = 0;
    while (i < ausdruck.length-1){
        output.textContent += ausdruck[i];
        i++;
    }

    
}
