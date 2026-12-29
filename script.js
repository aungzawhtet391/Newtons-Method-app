const checkTag = document.querySelector(".check");
const pTag = document.querySelector(".ptag");
const formTag = document.querySelector("form");
const inputTag = document.querySelector("#a");
const btnTag = document.querySelector(".btntag");
const expInputTag = document.querySelector(".expinput");
const labelTag = document.querySelector(".text-alert");
const subBtnTag = document.querySelector(".sub-btn");


let count;
let iteration = 0;
let iptwoIteration = 5;

const inputs =
{
    isinput: true,
    eleName: "input",
    attrName: ["type"],
    attrValue: ["text"],
    parent: document.querySelector(".resultDiv"),
}

const labels = [

    {
        labelName: "Enter a and its component"
    },
    {
        labelName: "Enter b and its component"
    },
    {
        labelName: "Enter C and its component",
    },
    {
        labelName: "Enter D and its component",
    },
    {
        labelName: "Enter E and its component"
    }
]

let xnotLabel = {
    labelName: "Enter xnot's component"
}
const createInputElement = ({
    isinput,
    eleName,
    attrName,
    attrValue,
    parent
}) => {

    if (isinput) {

        for (let i = 0; i < attrName.length; i++) {

            let CreatedElement = document.createElement("div");
            CreatedElement.classList.add("mb-3");
            CreatedElement.style.display = "flex";
            let inputEle = document.createElement(eleName);
            inputEle.classList.add("form-control", "inputTag");
            inputEle.setAttribute("id", iteration)
            labelEle = document.createElement("label");
            let SecInputEle = document.createElement("input");
            SecInputEle.setAttribute("type", "text");
            SecInputEle.setAttribute("id", iptwoIteration)
            SecInputEle.classList.add("form-control", "mx-3",)
            inputEle.setAttribute(attrName[i], attrValue[i]);;
            CreatedElement.append(inputEle, SecInputEle);
            parent.append(labelEle, CreatedElement);
            iteration++;
            iptwoIteration++;

        }

    }
}


inputTag.addEventListener("keyup", (e) => {
    inputVal = e.target.value;
    finalVal = parseInt(inputVal);

    if (finalVal > 5 || finalVal <= 0) {
        inputTag.value = ""
        alert("you can't allowed");
    } else {
        btnTag.addEventListener("click", () => {
            for (let i = 0; i < finalVal + 1; i++) {
                if (i == 0) {

                    let xnotEle = document.createElement("input");
                    xnotEle.setAttribute("input", "text");
                    xnotEle.setAttribute("id", "xnotTag");
                    xnotEle.classList.add("form-control", "ms-5");
                    document.querySelector(".xnotdiv").append(xnotEle)

                }
                createInputElement(inputs);

                for (let j = 0; j <= i; j++) {
                    const element = labels[j];
                    labelEle.textContent = element.labelName;

                }

            }

            var allInputTag = document.querySelectorAll("input");

            allInputTag.forEach(inputElement => {
                if (inputElement.id == 0) {
                    firstVal = document.getElementById("0");
                } else if (inputElement.id == 1) {
                    secVal = document.getElementById("1")
                } else if (inputElement.id == 2) {
                    thirdVal = document.getElementById("2")
                } else if (inputElement.id == 3) {
                    fourthVal = document.getElementById("3")
                } else if (inputElement.id == 4) {
                    fifthVal = document.getElementById("4")
                } else if (inputElement.id == 5) {
                    firstValExpo = document.getElementById("5")
                } else if (inputElement.id == 6) {
                    secValExpo = document.getElementById("6")
                } else if (inputElement.id == 7) {
                    thirdValExpo = document.getElementById("7")
                } else if (inputElement.id == 8) {
                    fourthValExpo = document.getElementById("8")
                } else if (inputElement.id == 9) {
                    fifthValExpo = document.getElementById("9")
                }
            })
            expInputTag.remove();
            labelTag.remove();
            btnTag.remove();
            subBtnTag.style.display = "block";
        })
    }


})

checkTag.addEventListener("click", () => {
    pTag.innerHTML = `eg. ax<sup>4</sup>+ bx <sup>3</sup> + cx <sup>2</sup> + dx + e = 0`;

});

formTag.addEventListener("submit", (e) => {
    e.preventDefault();
    let xnotTag = document.getElementById("xnotTag").value;

    // CaculationFun(firstVal.value,firstValExpo.value,secVal.value,secValExpo.value,thirdVal.value,thirdValExpo.value,
    //     fourthVal.value,fourthValExpo.value,fifthVal.value,fifthValExpo.value,xnotTag.value)

    let resultTag = document.querySelector(".result")

    //  fifthVal = document.getElementById("4").value;
    //  fifthValEponent = document.getElementById("9").value;

    if (finalVal == 3) {
        a = document.getElementById("0").value;
        aEponent = document.getElementById("5").value;
        b = document.getElementById("1").value;
        bEponent = document.getElementById("6").value;
        c = document.getElementById("2").value;
        cEponent = document.getElementById("7").value;
        d = document.getElementById("3").value;
        dEponent = document.getElementById("8").value;
        console.log(xnotTag);

        console.log(a, b, c, d, aEponent, bEponent, cEponent, dEponent,);
        let fofX = a * xnotTag ** aEponent + b * xnotTag ** bEponent + c * xnotTag ** cEponent + d * xnotTag ** dEponent;
        let fPrimeOfX = (aEponent * a * xnotTag ** (aEponent - 1)) + (bEponent * b * xnotTag ** (bEponent - 1) + (c * cEponent * xnotTag ** (cEponent - 1)));
        let Caculate = xnotTag - (fofX / fPrimeOfX);
        xOne = Caculate.toFixed(6);
        // console.log(xOne);

        let countForWhileloop = 0;

        while (xnotTag != xOne) {

            fofX = a * xOne ** aEponent + b * xOne ** bEponent + c * xOne ** cEponent + d * dEponent;
            fPrimeOfX = (aEponent * a * xOne ** (aEponent - 1)) + (bEponent * b * xOne ** (bEponent - 1)) + (c * cEponent * xOne ** (cEponent - 1));
            Caculate = xOne - (fofX / fPrimeOfX);
            xnotTag = xOne;
            resultTag.innerHTML += ` x<sub>${countForWhileloop + 1}</sub> = ${xOne}<br>`;
            xOne = Caculate.toFixed(6);
            countForWhileloop++;
            if (xOne == xnotTag) {
                resultTag.innerHTML += ` x<sub>${countForWhileloop + 1}</sub> = ${xOne}<br>`
                return;
            }
            console.log(xOne);





        }


    }

})


