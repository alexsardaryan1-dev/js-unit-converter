const numInput = document.querySelector(".num-input")
const convertBtn = document.querySelector(".convert-btn")
const clearBtn = document.querySelector(".clear-btn")

const lengthResult = document.querySelector(".length-result")
const volumeResult = document.querySelector(".volume-result")
const massResult = document.querySelector(".mass-result")

// conversion units

const metersToFeet = 3.281
const litersToGallons = 0.264
const kilosToPounds = 2.204

// fixedTo

function fixedTo(num) {
    return Number(num).toFixed(2)
}

// input validation

function inputValidation() {
    const value = Number(numInput.value)

    if (numInput.value.trim() === "" || Number.isNaN(value)) {
        return null
    }

    return value
}

// conversion logic

function convert(number) {
    lengthResult.textContent =
        `${number} meters = ${fixedTo(number * metersToFeet)} feet | ` +
        `${number} feet = ${fixedTo(number / metersToFeet)} meters`

    volumeResult.textContent =
        `${number} liters = ${fixedTo(number * litersToGallons)} gallons | ` +
        `${number} gallons = ${fixedTo(number / litersToGallons)} liters`

    massResult.textContent =
        `${number} kilos = ${fixedTo(number * kilosToPounds)} pounds | ` +
        `${number} pounds = ${fixedTo(number / kilosToPounds)} kilos`
}

// convert button

convertBtn.addEventListener("click", () => {
    const number = inputValidation()

    if (number === null) {
        lengthResult.textContent = "Please enter a valid number"
        volumeResult.textContent = ""
        massResult.textContent = ""
        return
    }

    convert(number)
    localStorage.setItem("lastValue", number)
})

// clear button

clearBtn.addEventListener("click", () => {
    numInput.value = ""
    lengthResult.textContent = ""
    volumeResult.textContent = ""
    massResult.textContent = ""
    localStorage.removeItem("lastValue")
})

// load saved value

window.addEventListener("load", () => {
    const saved = localStorage.getItem("lastValue")

    if (saved) {
        numInput.value = saved
        convert(Number(saved))
    }
})