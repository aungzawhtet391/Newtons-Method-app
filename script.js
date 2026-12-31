const checkTag = document.querySelector(".check");
const pTag = document.querySelector(".ptag");
const formTag = document.querySelector("form");
const inputTag = document.querySelector("#a");
const btnTag = document.querySelector(".btntag");
const labelTag = document.querySelector(".text-alert");
const subBtnTag = document.querySelector(".sub-btn");
const resultDiv = document.querySelector(".resultDiv");
const xnotDiv = document.querySelector(".xnotdiv");
const resultTag = document.querySelector(".result");

const MAX_DEGREE = 5;
const MAX_EXPONENT = 20;
const MAX_ITERATIONS = 100;
const TOLERANCE = 1e-10;

let degree = null;

const formatNumber = (value) => {
    if (Object.is(value, -0)) {
        return "0";
    }
    return String(Number(value.toPrecision(10)));
};

const removeOldInputs = () => {
    resultDiv.querySelectorAll(".term-row").forEach((row) => row.remove());
    xnotDiv.querySelectorAll(".xnot-field").forEach((element) => element.remove());
};

const buildInputs = () => {
    const rawDegree = inputTag.value.trim();
    const parsedDegree = Number(rawDegree);

    if (
        rawDegree.length === 0 ||
        !Number.isInteger(parsedDegree) ||
        parsedDegree < 1 ||
        parsedDegree > MAX_DEGREE
    ) {
        alert(`Please enter a whole number from 1 to ${MAX_DEGREE}.`);
        return;
    }

    degree = parsedDegree;
    removeOldInputs();

    for (let i = 0; i <= degree; i++) {
        const row = document.createElement("div");
        row.classList.add("mb-3", "term-row");

        const label = document.createElement("label");
        label.setAttribute("for", `coeff-${i}`);
        label.textContent = `Term ${i + 1}: coefficient and exponent`;

        const wrapper = document.createElement("div");

        const coeffInput = document.createElement("input");
        coeffInput.setAttribute("type", "text");
        coeffInput.setAttribute("id", `coeff-${i}`);
        coeffInput.setAttribute("placeholder", "coefficient");
        coeffInput.setAttribute("autocomplete", "off");
        coeffInput.classList.add("form-control", "coefficient");

        const expInput = document.createElement("input");
        expInput.setAttribute("type", "text");
        expInput.setAttribute("id", `exp-${i}`);
        expInput.setAttribute("placeholder", "exponent");
        expInput.setAttribute("autocomplete", "off");
        expInput.classList.add("form-control", "mx-3", "exponent");

        wrapper.append(coeffInput, expInput);
        row.append(label, wrapper);
        resultDiv.append(row);
    }

    const xnotLabel = document.createElement("label");
    xnotLabel.setAttribute("for", "xnotTag");
    xnotLabel.textContent = "Start value x0";
    xnotLabel.classList.add("xnot-field");

    const xnotInput = document.createElement("input");
    xnotInput.setAttribute("type", "text");
    xnotInput.setAttribute("id", "xnotTag");
    xnotInput.setAttribute("placeholder", "e.g. 1");
    xnotInput.setAttribute("autocomplete", "off");
    xnotInput.classList.add("form-control", "xnot-field");

    xnotDiv.prepend(xnotInput);
    xnotDiv.prepend(xnotLabel);

    labelTag.remove();
    inputTag.remove();
    btnTag.remove();
    subBtnTag.style.display = "block";
};

const solve = () => {
    resultTag.innerHTML = "";

    const rows = Array.from(document.querySelectorAll(".term-row"));
    const terms = [];

    for (const row of rows) {
        const coeffRaw = row.querySelector(".coefficient").value.trim();
        const expRaw = row.querySelector(".exponent").value.trim();
        const coeff = Number(coeffRaw);
        const exp = Number(expRaw);

        if (
            coeffRaw.length === 0 ||
            expRaw.length === 0 ||
            !Number.isFinite(coeff) ||
            !Number.isFinite(exp)
        ) {
            alert("Please enter a number for every coefficient and exponent.");
            return;
        }

        if (!Number.isInteger(exp) || exp < 0 || exp > MAX_EXPONENT) {
            alert(`Each exponent must be a whole number from 0 to ${MAX_EXPONENT}.`);
            return;
        }

        terms.push({ coeff, exp });
    }

    const xnotInput = document.getElementById("xnotTag");
    if (!xnotInput) {
        alert("Please enter the highest exponent and press OK first.");
        return;
    }

    const xnotRaw = xnotInput.value.trim();
    const x0 = Number(xnotRaw);

    if (xnotRaw.length === 0 || !Number.isFinite(x0)) {
        alert("Please enter a number for the start value x0.");
        return;
    }

    if (terms.every((term) => term.coeff === 0)) {
        alert("All coefficients are zero. Enter at least one non-zero coefficient.");
        return;
    }

    const evaluate = (x) => {
        let value = 0;
        let derivative = 0;

        for (const { coeff, exp } of terms) {
            value += coeff * Math.pow(x, exp);
            if (exp !== 0) {
                derivative += coeff * exp * Math.pow(x, exp - 1);
            }
        }

        return { value, derivative };
    };

    const lines = [`x<sub>0</sub> = ${formatNumber(x0)}`];
    let x = x0;
    let converged = false;

    for (let step = 1; step <= MAX_ITERATIONS; step++) {
        const { value, derivative } = evaluate(x);

        if (!Number.isFinite(value) || !Number.isFinite(derivative)) {
            resultTag.innerHTML = lines.join("<br>");
            alert("The calculation stopped because the numbers became too large.");
            return;
        }

        if (Math.abs(derivative) < 1e-12) {
            resultTag.innerHTML = lines.join("<br>");
            alert("The calculation stopped because the derivative is zero. Try a different start value.");
            return;
        }

        const next = x - value / derivative;

        if (!Number.isFinite(next)) {
            resultTag.innerHTML = lines.join("<br>");
            alert("The calculation stopped because the numbers became too large.");
            return;
        }

        lines.push(`x<sub>${step}</sub> = ${formatNumber(next)}`);

        if (Math.abs(next - x) < TOLERANCE) {
            converged = true;
            break;
        }

        x = next;
    }

    resultTag.innerHTML = lines.join("<br>");

    if (!converged) {
        alert(`The method did not converge in ${MAX_ITERATIONS} steps. Try a different start value.`);
    }
};

checkTag.addEventListener("click", () => {
    pTag.innerHTML =
        "Example: x<sup>3</sup> - 2x + 1 = 0. Enter degree 3, then term pairs (coefficient, exponent): 1, 3 / -2, 1 / 1, 0 / 0, 0. Start value x0 = 1.";
});

formTag.addEventListener("submit", (event) => {
    event.preventDefault();

    if (degree === null) {
        buildInputs();
        return;
    }

    solve();
});
